const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const PRODUCTS = require('./data/products');

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_DIR = path.join(__dirname, '..');
const DB_FILE = path.join(__dirname, 'data', 'store.json');

app.use(cors());
app.use(express.json());

// ==================== FIREBASE ADMIN INITIALIZATION (OPTIONAL) ====================
let adminDb = null;
try {
  const admin = require('firebase-admin');
  const serviceKeyPath = path.join(__dirname, 'serviceAccountKey.json');

  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
    adminDb = admin.firestore();
    console.log('Connected to Firebase Cloud Firestore via environment credentials.');
  } else if (fs.existsSync(serviceKeyPath)) {
    const serviceAccount = require(serviceKeyPath);
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
    adminDb = admin.firestore();
    console.log('Connected to Firebase Cloud Firestore via serviceAccountKey.json.');
  }
} catch (err) {
  console.log('Running Express.js with local JSON persistence (add serviceAccountKey.json for server-side Firestore).');
}

// ==================== LOCAL JSON STORE FALLBACK ====================
function readStore() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initial = { users: {}, orders: [], reviews: [], inquiries: [] };
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch (err) {
    return { users: {}, orders: [], reviews: [], inquiries: [] };
  }
}

function writeStore(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write store.json:', err.message);
  }
}

// ==================== REST API ROUTES ====================

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    backend: 'Node.js + Express.js',
    firestoreAdmin: Boolean(adminDb),
    timestamp: new Date().toISOString()
  });
});

// 2. Get All 50 Products (with optional category & search query filters)
app.get('/api/products', (req, res) => {
  const { category, subCategory, q } = req.query;
  let list = PRODUCTS.map((p) => ({
    ...p,
    discount: Math.max(5, Math.round(((p.mrp - p.price) / p.mrp) * 100))
  }));

  if (category && category !== 'All') {
    list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (subCategory && subCategory !== 'All') {
    list = list.filter((p) => p.subCategory.toLowerCase() === subCategory.toLowerCase());
  }
  if (q) {
    const term = q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.subCategory.toLowerCase().includes(term)
    );
  }

  res.json({ count: list.length, products: list });
});

// 2.5 Send Real 6-Digit OTP to Gmail via Nodemailer SMTP (when SMTP_USER & SMTP_PASS are set in .env)
app.post('/api/auth/send-email-otp', async (req, res) => {
  const { email, name, otp } = req.body || {};
  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required.' });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return res.json({ sent: false, reason: 'SMTP credentials not configured in backend/.env' });
  }

  try {
    const nodemailer = require('nodemailer');
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: `"VastuStore Verification" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `${otp} is your VastuStore Verification OTP`,
      text: `Hello ${name || 'Customer'}, your 6-digit VastuStore verification OTP is ${otp}. Please enter it on the website to activate your account.`
    });

    res.json({ sent: true });
  } catch (err) {
    res.status(500).json({ sent: false, error: err.message });
  }
});

// 3. Update / Sync Customer Profile
app.put('/api/users/:uid', async (req, res) => {
  const { uid } = req.params;
  const { name, email, countryCode, phone, fullPhone, city, address } = req.body || {};
  const cleanDigits = (phone || '').replace(/\D/g, '').slice(0, 10);
  const code = (countryCode || '+91').trim();

  const profileData = {
    uid,
    name: (name || '').trim(),
    email: (email || '').trim().toLowerCase(),
    countryCode: code,
    phone: cleanDigits,
    fullPhone: fullPhone || (cleanDigits ? `${code} ${cleanDigits}` : ''),
    city: (city || '').trim(),
    address: (address || '').trim(),
    updatedAt: new Date().toISOString()
  };

  if (adminDb) {
    try {
      await adminDb.collection('users').doc(uid).set(profileData, { merge: true });
    } catch (err) {}
  }

  const store = readStore();
  store.users[uid] = { ...(store.users[uid] || {}), ...profileData };
  writeStore(store);

  res.json({ user: store.users[uid] });
});

// 4. Get Customer Orders
app.get('/api/orders/:userId', async (req, res) => {
  const { userId } = req.params;

  if (adminDb) {
    try {
      const snap = await adminDb.collection('orders').where('userId', '==', userId).get();
      const orders = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      return res.json({ orders });
    } catch (err) {}
  }

  const store = readStore();
  const orders = store.orders.filter((o) => String(o.userId) === String(userId));
  res.json({ orders });
});

// 5. Create New Order
app.post('/api/orders', async (req, res) => {
  const order = req.body || {};
  if (!order.userId || !Array.isArray(order.items) || order.items.length === 0) {
    return res.status(400).json({ error: 'Valid userId and cart items are required.' });
  }

  const orderCode = order.id || order.orderCode || `VS${Date.now().toString().slice(-6)}`;
  const savedOrder = {
    ...order,
    id: orderCode,
    orderCode,
    status: order.status || 'Confirmed',
    createdAtText: order.createdAtText || new Date().toLocaleString('en-IN')
  };

  if (adminDb) {
    try {
      await adminDb.collection('orders').doc(orderCode).set(savedOrder);
    } catch (err) {}
  }

  const store = readStore();
  store.orders.unshift(savedOrder);
  writeStore(store);

  res.status(201).json({ order: savedOrder });
});

// 6. Update Order Status (Confirm Delivery or Cancel Order)
app.patch('/api/orders/:orderCode/status', async (req, res) => {
  const { orderCode } = req.params;
  const { status } = req.body || {};

  if (!['Confirmed', 'Delivered', 'Cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Invalid order status.' });
  }

  if (adminDb) {
    try {
      await adminDb.collection('orders').doc(orderCode).set({ status }, { merge: true });
    } catch (err) {}
  }

  const store = readStore();
  const idx = store.orders.findIndex((o) => o.id === orderCode || o.orderCode === orderCode);
  if (idx !== -1) {
    store.orders[idx].status = status;
    store.orders[idx].updatedAtText = new Date().toLocaleString('en-IN');
    writeStore(store);
    return res.json({ order: store.orders[idx] });
  }

  res.json({ order: { id: orderCode, status } });
});

// 7. Get Product Reviews
app.get('/api/reviews/:productId', async (req, res) => {
  const { productId } = req.params;

  if (adminDb) {
    try {
      const snap = await adminDb.collection('reviews').where('productId', '==', productId).get();
      const reviews = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      return res.json({ reviews });
    } catch (err) {}
  }

  const store = readStore();
  const reviews = store.reviews.filter((r) => r.productId === productId);
  res.json({ reviews });
});

// 8. Submit Verified Review
app.post('/api/reviews', async (req, res) => {
  const review = req.body || {};
  if (!review.productId || !review.userId || !review.title || !review.comment) {
    return res.status(400).json({ error: 'Product ID, user ID, title, and comment are required.' });
  }

  const savedReview = {
    id: `REV${Date.now()}`,
    productId: review.productId,
    userId: review.userId,
    author: review.author || 'Verified Buyer',
    rating: Math.max(1, Math.min(5, Number(review.rating) || 5)),
    title: review.title.trim(),
    comment: review.comment.trim(),
    date: review.date || 'Just now'
  };

  if (adminDb) {
    try {
      await adminDb.collection('reviews').add(savedReview);
    } catch (err) {}
  }

  const store = readStore();
  store.reviews.unshift(savedReview);
  writeStore(store);

  res.status(201).json({ review: savedReview });
});

// 9. Submit Contact Inquiry
app.post('/api/inquiries', async (req, res) => {
  const inquiry = req.body || {};
  if (!inquiry.name || !inquiry.email || !inquiry.message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const saved = {
    id: `INQ${Date.now()}`,
    name: inquiry.name.trim(),
    email: inquiry.email.trim(),
    subject: (inquiry.subject || '').trim(),
    message: inquiry.message.trim(),
    createdAtText: new Date().toLocaleString('en-IN')
  };

  if (adminDb) {
    try {
      await adminDb.collection('inquiries').add(saved);
    } catch (err) {}
  }

  const store = readStore();
  store.inquiries.unshift(saved);
  writeStore(store);

  res.status(201).json({ message: 'Inquiry saved', inquiry: saved });
});

// ==================== SERVE FRONTEND STATIC FILES ====================
app.use(express.static(FRONTEND_DIR));

app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`VastuStore Express.js server running at http://localhost:${PORT}`);
});
