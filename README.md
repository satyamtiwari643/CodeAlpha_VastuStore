# VastuStore (`CodeAlpha_VastuStore`)

A full-stack e-commerce web application built for the **CodeAlpha Full Stack Development Internship**, combining a responsive **HTML5, CSS3, and Vanilla JavaScript** frontend with a **Node.js + Express.js** backend and **Firebase (Authentication & Cloud Firestore)**.

## Project Architecture
```text
CodeAlpha_VastuStore/
├── index.html            # Main storefront (ready for GitHub Pages root hosting)
├── style.css             # Responsive UI & dark/light theme styling
├── firebase-config.js    # Firebase Auth & Cloud Firestore configuration
├── app.js                # Catalog, Cart, Wishlist, Profile, Orders & API logic
├── backend/
│   ├── package.json      # Node.js & Express.js dependencies
│   ├── server.js         # Express.js REST API server + static frontend host
│   ├── data/
│   │   └── products.js   # 50 curated products across 5 categories
│   └── .env.example      # Server environment template
└── README.md
```

## Features
- **Firebase Authentication & Account Security:** User registration (`Create Account`), `Login`, `Logout`, and `Forgot Password` (sends password reset email via Firebase Auth).
- **Cloud Firestore Online Database:** Real-time persistence for customer profiles (`users`), placed/cancelled/delivered orders (`orders`), verified reviews (`reviews`), and contact messages (`inquiries`).
- **Node.js & Express.js REST Backend:** Express server (`backend/server.js`) exposing REST endpoints (`/api/health`, `/api/products`, `/api/users/:uid`, `/api/orders`, `/api/orders/:orderCode/status`, `/api/reviews`, `/api/inquiries`) with optional `firebase-admin` integration.
- **Complete Shopping Experience:** 50 products across 5 categories and 13 sub-categories, MRP price cuts (`% OFF`), single-photo product detail page, verified-delivery review unlock, cart/wishlist management, and order cancellation.

## 1. Live Deployment on GitHub Pages + Firebase
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com), enable **Authentication (Email/Password)** and **Cloud Firestore Database**, and paste your config keys into `firebase-config.js`.
2. Push this repository (`CodeAlpha_VastuStore`) to GitHub.
3. Open **Settings → Pages**, select `main` branch and `/ (root)` folder, and click **Save** to publish your live GitHub Pages URL.
4. Add your GitHub Pages domain (e.g. `satyamtiwari643.github.io`) under **Firebase Console → Authentication → Settings → Authorized domains**.

## 2. Running the Node.js / Express.js Backend Locally
```bash
cd backend
npm install
npm start
```
Open `http://localhost:5000` in your browser to run the site through the Express.js server.
