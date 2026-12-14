// ==================== CATALOG DATA (50 ACCURATE E-COMMERCE PRODUCTS) ====================
const RAW_PRODUCTS = [
  // ELECTRONICS — MOBILES (5)
  { id: 'e1', name: 'Galaxy S24 5G (128GB)', category: 'Electronics', subCategory: 'Mobiles', price: 62999, mrp: 79999, rating: 4.8, featured: true, img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=700&q=80', desc: 'Dynamic AMOLED 120Hz display, triple camera setup, and all-day battery life.', highlights: ['6.2-inch FHD+ Dynamic AMOLED 2X 120Hz display', '50MP OIS Triple Rear Camera with Nightography', '8GB RAM + 128GB UFS 4.0 Storage', '4000mAh battery with fast wireless & wired charging'] },
  { id: 'e2', name: 'Redmi Note 13 Pro 5G', category: 'Electronics', subCategory: 'Mobiles', price: 24999, mrp: 30999, rating: 4.5, img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80', desc: '200MP OIS camera with 67W turbo charging and curved AMOLED screen.', highlights: ['200MP Main Camera with Optical Image Stabilization', '1.5K 120Hz Curved AMOLED Display with Gorilla Glass Victus', 'Snapdragon 7s Gen 2 5G Processor', '5100mAh Battery with 67W Turbo Charger in box'] },
  { id: 'e3', name: 'OnePlus Nord CE 4', category: 'Electronics', subCategory: 'Mobiles', price: 22999, mrp: 26999, rating: 4.6, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80', desc: 'Snapdragon 7 Gen 3 processor with 100W SUPERVOOC fast charger.', highlights: ['Qualcomm Snapdragon 7 Gen 3 Octa-Core Chipset', '5500mAh Battery with 100W SUPERVOOC Charging', '6.7-inch 120Hz Fluid AMOLED Display', '50MP Sony LYT-600 Primary Sensor with OIS'] },
  { id: 'e4', name: 'iPhone 15 (128GB)', category: 'Electronics', subCategory: 'Mobiles', price: 69999, mrp: 79900, rating: 4.9, featured: true, img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=80', desc: 'Dynamic Island, 48MP main camera, and USB-C connectivity.', highlights: ['6.1-inch Super Retina XDR Display with Dynamic Island', '48MP Main Camera with 2x Telephoto optical zoom', 'A16 Bionic Chip with 5-core GPU', 'Durable color-infused glass and aerospace-grade aluminum'] },
  { id: 'e5', name: 'Realme Narzo 70 5G', category: 'Electronics', subCategory: 'Mobiles', price: 15999, mrp: 19999, rating: 4.3, img: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=700&q=80', desc: 'Smooth 120Hz display and 5000mAh battery for everyday multitasking.', highlights: ['120Hz Ultra-Smooth AMOLED Display', 'Dimensity 7050 5G Processor with Vapor Chamber Cooling', '45W SUPERVOOC Charge + 5000mAh Battery', 'Dual Stereo Speakers with IP54 Dust & Water Resistance'] },

  // ELECTRONICS — LAPTOPS (5)
  { id: 'e6', name: 'HP Pavilion 14 (i5 13th Gen)', category: 'Electronics', subCategory: 'Laptops', price: 58990, mrp: 72490, rating: 4.7, featured: true, img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80', desc: '16GB RAM, 512GB SSD, lightweight metal body for coding and work.', highlights: ['13th Gen Intel Core i5-1335U Processor', '16GB DDR4 RAM & 512GB PCIe NVMe SSD', '14-inch FHD IPS Micro-Edge Anti-Glare Display', 'Backlit Keyboard, B&O Dual Speakers & 1.41 kg weight'] },
  { id: 'e7', name: 'Dell Inspiron 15 Thin & Light', category: 'Electronics', subCategory: 'Laptops', price: 47990, mrp: 59990, rating: 4.4, img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=80', desc: '15.6-inch FHD anti-glare display with comfortable full-size keyboard.', highlights: ['15.6-inch Full HD 120Hz Narrow Border Display', '8GB RAM + 512GB Solid State Drive', 'Full-size ergonomic keyboard with numeric keypad', 'ExpressCharge battery up to 80% in 60 minutes'] },
  { id: 'e8', name: 'Lenovo IdeaPad Slim 5', category: 'Electronics', subCategory: 'Laptops', price: 54490, mrp: 68990, rating: 4.6, img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=700&q=80', desc: 'Ryzen 5 processor, backlit keyboard, and rapid charge support.', highlights: ['AMD Ryzen 5 7530U 6-Core Processor', '16GB RAM + 512GB SSD Storage', 'FHD 1080p Webcam with Privacy Shutter', 'Military-grade durability in sleek metal finish'] },
  { id: 'e9', name: 'MacBook Air M2 (13.6")', category: 'Electronics', subCategory: 'Laptops', price: 89990, mrp: 99900, rating: 4.9, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80', desc: 'Silent fanless design with Liquid Retina display and 18-hour battery.', highlights: ['Apple M2 Chip with 8-core CPU and 8-core GPU', '13.6-inch Liquid Retina Display with 500 nits brightness', 'Up to 18 hours of battery life in 1.24 kg aluminum body', 'MagSafe 3 charging, two Thunderbolt ports & 1080p FaceTime camera'] },
  { id: 'e10', name: 'Asus Vivobook 16 Creator', category: 'Electronics', subCategory: 'Laptops', price: 51990, mrp: 64990, rating: 4.5, img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=80', desc: '16-inch WUXGA screen built for students, designers, and developers.', highlights: ['16-inch WUXGA (1920 x 1200) 16:10 Aspect Ratio Screen', '180-degree lay-flat hinge for easy collaboration', '16GB RAM & 512GB Gen 4 SSD', 'ASUS ErgoSense Backlit Keyboard'] },

  // ELECTRONICS — ACCESSORIES (5)
  { id: 'e11', name: 'Sony WH-1000XM4 Headphones', category: 'Electronics', subCategory: 'Accessories', price: 19990, mrp: 29990, rating: 4.8, featured: true, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80', desc: 'Active noise cancellation with 30-hour battery and multipoint pairing.', highlights: ['Dual Noise Sensor Technology for deep ANC', 'Up to 30 hours battery life with quick charge', 'Multipoint connection pairs two Bluetooth devices simultaneously', 'Touch sensor controls & Speak-to-Chat auto pause'] },
  { id: 'e12', name: 'Boat Airdopes 141 TWS', category: 'Electronics', subCategory: 'Accessories', price: 1299, mrp: 4490, rating: 4.2, img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80', desc: '42 hours total playback with ENx clear calling and fast charge.', highlights: ['42 Hours Total Playback with Type-C Charging Case', 'ENx Environmental Noise Cancellation for clear calls', 'BEAST Mode low latency for smooth video & gaming', 'IPX4 Sweat & Water Resistance'] },
  { id: 'e13', name: 'Logitech Silent Wireless Mouse', category: 'Electronics', subCategory: 'Accessories', price: 1195, mrp: 1695, rating: 4.6, img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=80', desc: 'Ergonomic grip with quiet clicks and 18-month battery life.', highlights: ['Over 90% click noise reduction for quiet workspaces', 'Contoured shape with soft rubber side grips', '2.4GHz reliable wireless USB nano receiver', 'Up to 18 months battery life on single AA battery'] },
  { id: 'e14', name: 'Mechanical RGB Coding Keyboard', category: 'Electronics', subCategory: 'Accessories', price: 2899, mrp: 4299, rating: 4.7, img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80', desc: 'Tactile switches with compact 75% layout and braided USB-C cable.', highlights: ['Hot-swappable tactile mechanical switches', 'Compact 84-key layout saves desk space', '18 customizable RGB backlight effects', 'Detachable braided USB Type-C cable'] },
  { id: 'e15', name: '20000mAh 22.5W Power Bank', category: 'Electronics', subCategory: 'Accessories', price: 1699, mrp: 2499, rating: 4.4, img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80', desc: 'Triple output ports with two-way fast charging for phones and tablets.', highlights: ['20000mAh High-Density Lithium Polymer Battery', '22.5W PD & QC 3.0 Two-Way Fast Charging', '2 USB-A + 1 USB-C multi-device output', '12-layer smart circuit protection'] },

  // FASHION — MEN (4)
  { id: 'f1', name: 'Mandarin Collar Cotton Casual Shirt', category: 'Fashion', subCategory: 'Men', price: 899, mrp: 1599, rating: 4.4, img: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=700&q=80', desc: 'Breathable pure cotton casual shirt tailored for festive and daily wear.', highlights: ['100% Breathable Handloom Cotton Fabric', 'Mandarin band collar with button placket', 'Tailored regular comfortable fit', 'Pre-washed to prevent shrinkage'] },
  { id: 'f2', name: 'Slim Fit Indigo Denim Jeans', category: 'Fashion', subCategory: 'Men', price: 1499, mrp: 2499, rating: 4.5, img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80', desc: 'Stretchable mid-rise denim built for all-day comfort.', highlights: ['98% Cotton, 2% Elastane stretch denim', 'Classic 5-pocket styling with metal rivets', 'Fade-resistant deep indigo wash', 'Machine washable everyday durability'] },
  { id: 'f3', name: 'Crisp Formal White Shirt', category: 'Fashion', subCategory: 'Men', price: 1199, mrp: 1999, rating: 4.6, featured: true, img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80', desc: 'Wrinkle-resistant cotton blend shirt ideal for interviews and office.', highlights: ['Fine Oxford cotton-rich weave', 'Structured spread collar & buttoned cuffs', 'Easy-iron wrinkle-resistant finish', 'Tailored regular fit for formal trousers'] },
  { id: 'f4', name: 'Olive Quilted Bomber Jacket', category: 'Fashion', subCategory: 'Men', price: 2199, mrp: 3499, rating: 4.5, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80', desc: 'Warm quilted lining with zip pockets and ribbed cuffs.', highlights: ['Wind-resistant matte polyester outer shell', 'Soft thermal quilted inner lining', 'Two side zipper pockets + inner utility pocket', 'Ribbed hem and cuffs for snug warmth'] },

  // FASHION — WOMEN (4)
  { id: 'f5', name: 'Floral Printed Festive Kurti', category: 'Fashion', subCategory: 'Women', price: 1299, mrp: 2199, rating: 4.6, img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=700&q=80', desc: 'Soft rayon fabric with graceful flare and vibrant festive print.', highlights: ['Soft Liva-certified breathable rayon fabric', '3/4th sleeves with embroidered neckline', 'Calf-length flared silhouette', 'Colorfast botanical print'] },
  { id: 'f6', name: 'Banarasi Silk Blend Saree', category: 'Fashion', subCategory: 'Women', price: 2799, mrp: 4999, rating: 4.8, img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80', desc: 'Traditional woven zari border with matching unstitched blouse piece.', highlights: ['5.5m Saree + 0.8m matching blouse piece', 'Intricate golden zari woven pallu and border', 'Lightweight drape suitable for weddings & festivals', 'Dry clean recommended'] },
  { id: 'f7', name: 'Classic Blue Denim Jacket', category: 'Fashion', subCategory: 'Women', price: 1699, mrp: 2699, rating: 4.4, img: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=700&q=80', desc: 'Light-wash everyday layering jacket with dual chest pockets.', highlights: ['100% Cotton enzyme-washed denim', 'Button-down front with twin flap pockets', 'Versatile layering piece for tops & dresses', 'Durable double-stitched seams'] },
  { id: 'f8', name: 'Cotton Pleated Midi Dress', category: 'Fashion', subCategory: 'Women', price: 1549, mrp: 2499, rating: 4.5, img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=80', desc: 'Breezy cotton-linen midi dress tailored for summer comfort.', highlights: ['Soft breathable cotton-linen blend fabric', 'Flattering pleated waist & side pockets', 'Comfortable all-day office and casual wear', 'Easy home machine wash'] },

  // FASHION — FOOTWEAR (4)
  { id: 'f9', name: 'Mesh Running Sports Shoes', category: 'Fashion', subCategory: 'Footwear', price: 1899, mrp: 2999, rating: 4.6, featured: true, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80', desc: 'Lightweight EVA sole with breathable knit upper for morning runs.', highlights: ['Air-mesh upper keeps feet cool during workouts', 'High-rebound cushioned EVA midsole', 'Anti-slip grooved outsole for wet & dry grip', 'Ultra-light 230g per shoe construction'] },
  { id: 'f10', name: 'Tan Leather Formal Loafers', category: 'Fashion', subCategory: 'Footwear', price: 2299, mrp: 3499, rating: 4.5, img: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=700&q=80', desc: 'Slip-on formal shoes with cushioned insole for long office hours.', highlights: ['Supple full-grain finish upper in classic tan', 'Memory-foam padded footbed for all-day comfort', 'Flexible TPR dress sole', 'Effortless slip-on design'] },
  { id: 'f11', name: 'White Everyday Canvas Sneakers', category: 'Fashion', subCategory: 'Footwear', price: 1299, mrp: 1999, rating: 4.4, img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80', desc: 'Clean minimalist sneakers that pair easily with jeans or chinos.', highlights: ['Crisp white breathable canvas & synthetic trim', 'Vulcanized rubber sole with toe cap protection', 'Soft padded ankle collar', 'Versatile everyday streetwear look'] },
  { id: 'f12', name: 'Cushioned Daily Walking Sandals', category: 'Fashion', subCategory: 'Footwear', price: 949, mrp: 1499, rating: 4.3, img: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80', desc: 'Anti-skid rubber sole with adjustable straps for daily comfort.', highlights: ['Adjustable comfort straps for secure fit', 'Water-friendly quick-dry upper', 'Shock-absorbing contoured footbed', 'High-traction outdoor rubber sole'] },

  // HOME & VASTU — VASTU & IDOLS (4)
  { id: 'h1', name: 'Antique Brass Ganesha Idol', category: 'Home & Vastu', subCategory: 'Vastu & Idols', price: 1499, mrp: 2299, rating: 4.9, featured: true, img: 'https://images.unsplash.com/photo-1567591370504-80142b28f1c1?auto=format&fit=crop&w=700&q=80', desc: 'Solid handcrafted brass Ganesha murti for home entrance and puja room.', highlights: ['100% Solid Virgin Brass with antique gold polish', 'Hand-carved detailing by skilled Moradabad artisans', 'Ideal for North-East puja corner or main entrance console', 'Easy to clean with dry soft cotton cloth'] },
  { id: 'h2', name: 'Brass Meditation Buddha Idol', category: 'Home & Vastu', subCategory: 'Vastu & Idols', price: 1299, mrp: 1999, rating: 4.7, img: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=700&q=80', desc: 'Serene seated Dhyana Buddha figurine for living room and study peace.', highlights: ['Fine cast brass with antique matte finish', 'Brings calm and focus to study or meditation corners', 'Felt-padded base protects wooden surfaces', 'Height: 7.5 inches'] },
  { id: 'h3', name: 'Traditional Brass Puja Diya Lamp', category: 'Home & Vastu', subCategory: 'Vastu & Idols', price: 699, mrp: 1199, rating: 4.6, img: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=700&q=80', desc: 'Heavy-base engraved brass oil lamp for daily evening prayers.', highlights: ['Pure heavy-gauge solid brass construction', 'Deep oil reservoir for long uninterrupted flame', 'Traditional floral engraving around base', 'Easy to wash and polish'] },
  { id: 'h4', name: 'Seven Running Horses Wall Frame', category: 'Home & Vastu', subCategory: 'Vastu & Idols', price: 1249, mrp: 1999, rating: 4.7, img: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=700&q=80', desc: 'Vastu-compliant running horses wall art for living room or office.', highlights: ['HD archival print on textured matte canvas board', 'Durable engineered wood frame with wall hook', 'Symbolizes momentum, clarity, and career progress', 'Dimensions: 18 x 12 inches'] },

  // HOME & VASTU — LIGHTING & DECOR (4)
  { id: 'h5', name: 'Minimalist Warm Table Lamp', category: 'Home & Vastu', subCategory: 'Lighting & Decor', price: 1099, mrp: 1799, rating: 4.6, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80', desc: 'Modern ambient bedside lamp with warm glow for calm bedrooms.', highlights: ['Soft glare-free linen fabric shade', 'Sturdy metal & wood base with inline switch', 'Creates cozy warm lighting for evenings', 'Standard E27 holder with warm LED bulb included'] },
  { id: 'h6', name: 'Handcrafted Ceramic Vase Trio', category: 'Home & Vastu', subCategory: 'Lighting & Decor', price: 1399, mrp: 2199, rating: 4.5, img: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=700&q=80', desc: 'Matte ribbed ceramic flower vases for center table and console decor.', highlights: ['Set of 3 matte-glazed ceramic vases', 'Watertight interior suitable for fresh or dried stems', 'Neutral earthy tones blend with any room palette', 'Protective anti-scratch bottom pads'] },
  { id: 'h7', name: 'Botanical Framed Wall Art Set', category: 'Home & Vastu', subCategory: 'Lighting & Decor', price: 849, mrp: 1399, rating: 4.4, img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80', desc: 'Minimalist framed prints to brighten study walls and hallways.', highlights: ['300 GSM archival art paper with matte lamination', 'Shatterproof acrylic front with sleek frame', 'Pre-installed wall hanging hardware', 'Easy to wipe clean'] },
  { id: 'h8', name: 'Adjustable Architect Desk Lamp', category: 'Home & Vastu', subCategory: 'Lighting & Decor', price: 999, mrp: 1599, rating: 4.6, img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=700&q=80', desc: 'Focused swing-arm study lamp for late-night reading and coding.', highlights: ['Adjustable metal swing arm directs light accurately', 'Weighted non-tip desk base', 'Eye-comfort warm white LED bulb included', 'Durable powder-coated metal finish'] },

  // HOME & VASTU — PLANTS & AROMA (3)
  { id: 'h9', name: 'Indoor Lucky Bamboo in Planter', category: 'Home & Vastu', subCategory: 'Plants & Aroma', price: 399, mrp: 699, rating: 4.5, img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80', desc: 'Low-maintenance indoor green plant in a minimal desktop pot.', highlights: ['Live healthy indoor foliage plant', 'Includes minimalist matte planter pot', 'Thrives indoors with indirect light', 'Great Vastu gift for home or office desk'] },
  { id: 'h10', name: 'Pure Essential Aroma Oil Set', category: 'Home & Vastu', subCategory: 'Plants & Aroma', price: 599, mrp: 999, rating: 4.6, img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80', desc: 'Steam-distilled sandalwood & lemongrass aroma oils for diffusers.', highlights: ['100% pure therapeutic-grade essential oil blend', 'Amber UV-protected glass dropper bottle', 'Refreshes home & workspace air naturally', 'Compatible with all ceramic & ultrasonic diffusers'] },
  { id: 'h11', name: 'Jade Prosperity Plant in Ceramic Pot', category: 'Home & Vastu', subCategory: 'Plants & Aroma', price: 499, mrp: 849, rating: 4.7, img: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=700&q=80', desc: 'Healthy indoor jade succulent in a clean white ceramic planter.', highlights: ['Live Crassula Ovata (Jade) succulent plant', 'Potted in nutrient-rich well-draining soil mix', 'Matte white ceramic pot with drainage tray', 'Requires watering only twice a week'] },

  // BOOKS & STUDY — PROGRAMMING (3)
  { id: 'b1', name: 'Core Java Complete Guide', category: 'Books & Study', subCategory: 'Programming', price: 649, mrp: 899, rating: 4.8, img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=80', desc: 'OOPs, Collections, Multithreading, and interview prep examples.', highlights: ['Covers Java 17+ syntax, OOPs & Exception Handling', 'Deep dive into Collections Framework & Streams API', '200+ solved coding problems & viva Q&A', 'Clear diagrams and memory-model explanations'] },
  { id: 'b2', name: 'Python Practical Handbook', category: 'Books & Study', subCategory: 'Programming', price: 599, mrp: 850, rating: 4.7, img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80', desc: 'Hands-on exercises covering Python basics, scripting, and web apps.', highlights: ['Step-by-step projects from basics to Flask APIs', 'File handling, automation scripts & SQLite integration', 'Clean readable code examples for beginners', 'Includes cheat-sheets at the end of every chapter'] },
  { id: 'b3', name: 'Modern Web Development Guide', category: 'Books & Study', subCategory: 'Programming', price: 549, mrp: 799, rating: 4.6, img: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=700&q=80', desc: 'Clean guide to HTML5, CSS Grid, Flexbox, and Vanilla JavaScript.', highlights: ['Semantic HTML5 & modern responsive CSS Grid/Flexbox', 'DOM manipulation, Fetch API & async JavaScript', 'Real-world mini-projects without heavy libraries', 'Ideal for BCA, B.Tech & self-taught web developers'] },

  // BOOKS & STUDY — STATIONERY (3)
  { id: 'b4', name: 'Hardcover Dot Grid Notebook', category: 'Books & Study', subCategory: 'Stationery', price: 349, mrp: 549, rating: 4.7, img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80', desc: '100 GSM thick ivory pages ideal for study notes and planning.', highlights: ['192 pages of 100 GSM fountain-pen friendly paper', 'Lay-flat thread-bound hardcover design', 'Elastic closure band, ribbon bookmark & back pocket', 'A5 size (5.8 x 8.3 inches)'] },
  { id: 'b5', name: 'Matte Black Metal Pen Set', category: 'Books & Study', subCategory: 'Stationery', price: 499, mrp: 799, rating: 4.5, img: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=700&q=80', desc: 'Smooth rollerball ink pens in a neat presentation box.', highlights: ['Balanced brass barrel with matte black finish', '0.5mm German quick-dry black gel refills', 'Includes 2 extra refills in presentation case', 'Comfortable grip for long writing sessions'] },
  { id: 'b6', name: 'Minimalist Wooden Desk Clock', category: 'Books & Study', subCategory: 'Stationery', price: 799, mrp: 1299, rating: 4.6, img: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=700&q=80', desc: 'Silent sweep analog study table clock in natural wood frame.', highlights: ['Silent non-ticking quartz movement for distraction-free study', 'Solid natural beechwood frame with clear dial', 'Compact footprint fits neatly beside laptop', 'Runs on 1 AA battery'] },

  // WATCHES & BAGS — WATCHES (3)
  { id: 'w1', name: 'Chronograph Brown Leather Watch', category: 'Watches & Bags', subCategory: 'Watches', price: 2499, mrp: 3999, rating: 4.7, featured: true, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80', desc: 'Classic analog dial with genuine leather strap and water resistance.', highlights: ['42mm stainless steel case with scratch-resistant mineral glass', 'Genuine stitched tan-brown leather strap', 'Precision Japanese quartz movement with date window', '5 ATM water resistance'] },
  { id: 'w2', name: 'AMOLED Bluetooth Smartwatch', category: 'Watches & Bags', subCategory: 'Watches', price: 2999, mrp: 5499, rating: 4.5, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80', desc: 'Calling support, step tracking, and 7-day battery backup.', highlights: ['1.43-inch Always-On AMOLED Round Display', 'Single-chip Bluetooth calling with built-in mic & speaker', 'Heart rate, SpO2, sleep & 100+ sports modes', 'Up to 7 days battery life on single charge'] },
  { id: 'w3', name: 'Minimalist Stainless Steel Watch', category: 'Watches & Bags', subCategory: 'Watches', price: 1999, mrp: 3199, rating: 4.6, img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80', desc: 'Slim silver mesh strap suitable for both formal and casual outfits.', highlights: ['Ultra-slim 7.5mm brushed steel case', 'Adjustable Milanese stainless steel mesh band', 'Sunray dial with minimalist baton markers', '2-year manufacturer movement warranty'] },

  // WATCHES & BAGS — BAGS (3)
  { id: 'w4', name: 'Water-Resistant Laptop Backpack', category: 'Watches & Bags', subCategory: 'Bags', price: 1599, mrp: 2599, rating: 4.7, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80', desc: 'Padded 15.6-inch laptop compartment with USB charging port.', highlights: ['Shockproof padded sleeve fits up to 15.6-inch laptops', 'Water-repellent 900D Oxford fabric', 'External USB charging port + hidden anti-theft back pocket', 'Breathable ergonomic mesh shoulder straps'] },
  { id: 'w5', name: 'Leather Office Messenger Bag', category: 'Watches & Bags', subCategory: 'Bags', price: 2199, mrp: 3499, rating: 4.6, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80', desc: 'Structured crossbody bag for documents, charger, and laptop.', highlights: ['Premium vegan leather with antique brass buckles', 'Padded divider for 14-inch laptop & A4 files', 'Detachable padded shoulder strap + top carry handle', 'Trolley sleeve for effortless airport travel'] },
  { id: 'w6', name: 'Weekend Cabin Travel Duffel', category: 'Watches & Bags', subCategory: 'Bags', price: 1849, mrp: 2999, rating: 4.5, img: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=700&q=80', desc: 'Spacious travel duffel with separate shoe compartment.', highlights: ['38L cabin-friendly capacity for 3–4 day trips', 'Dedicated ventilated side shoe compartment', 'Water-resistant bottom panel with stud feet', 'Heavy-duty YKK zippers'] }
];

const PRODUCTS = RAW_PRODUCTS.map((p) => {
  const discount = Math.max(5, Math.round(((p.mrp - p.price) / p.mrp) * 100));
  return { ...p, discount };
});

const DEFAULT_REVIEWS = [
  { author: 'Ankit Sharma', rating: 5, title: 'Genuine quality & fast delivery', comment: 'Packing was very neat and the product matches the exact specifications shown on the page. Worth the price.', date: '2 days ago' },
  { author: 'Priya Verma', rating: 4, title: 'Value for money deal', comment: 'Got a solid discount compared to offline stores. Finish and build quality feel sturdy and reliable.', date: '1 week ago' },
  { author: 'Rohit Tiwari', rating: 5, title: 'Highly recommended', comment: 'Ordered with Cash on Delivery and received it right on time. Very satisfied with VastuStore service.', date: '2 weeks ago' }
];

const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#1e3a8a"/>' +
  '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="bold">VastuStore</text>' +
  '</svg>'
);

// ==================== STORAGE & EXPRESS.JS API HELPERS ====================
function safeGet(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

let isExpressOnline = false;

function getExpressUrl(path) {
  const configured = typeof EXPRESS_API_URL === 'string' ? EXPRESS_API_URL.trim().replace(/\/$/, '') : '';
  if (configured) return `${configured}${path}`;
  if (window.location.protocol.startsWith('http') && !window.location.hostname.endsWith('github.io')) {
    return path;
  }
  return `http://localhost:5000${path}`;
}

async function expressRequest(path, options = {}) {
  const res = await fetch(getExpressUrl(path), {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Express API error (${res.status})`);
  }
  return data;
}


// ==================== APP STATE ====================
let activeView = 'home';
let previousView = 'shop';
let currentCategory = 'All';
let currentSubCategory = 'All';
let searchQuery = '';
let sortBy = 'featured';

let activeProductId = null;
let pdpQty = 1;
let selectedReviewStar = 5;

let cart = safeGet('vastu_cart', []);
let wishlist = safeGet('vastu_wishlist', []);
let currentUser = safeGet('vastu_user', null);
let authMode = 'login';
let pendingCheckout = false;

// ==================== DOM ELEMENTS ====================
const views = {
  home: document.getElementById('homeView'),
  shop: document.getElementById('shopView'),
  product: document.getElementById('productView'),
  about: document.getElementById('aboutView'),
  contact: document.getElementById('contactView'),
  profile: document.getElementById('profileView')
};

const featuredGrid = document.getElementById('featuredGrid');
const shopGrid = document.getElementById('shopGrid');
const categoryBar = document.getElementById('categoryBar');
const subcatBar = document.getElementById('subcatBar');
const shopResultCount = document.getElementById('shopResultCount');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

const cartCount = document.getElementById('cartCount');
const wishCount = document.getElementById('wishCount');
const cartItems = document.getElementById('cartItems');
const wishlistItems = document.getElementById('wishlistItems');
const cartTotal = document.getElementById('cartTotal');
const cartSavings = document.getElementById('cartSavings');
const checkoutTotal = document.getElementById('checkoutTotal');

const loginOpenBtn = document.getElementById('loginOpenBtn');
const profileMenuWrap = document.getElementById('profileMenuWrap');
const profileTrigger = document.getElementById('profileTrigger');
const profileDropdown = document.getElementById('profileDropdown');
const authNotice = document.getElementById('authNotice');
const authMsg = document.getElementById('authMsg');
const nameFieldWrap = document.getElementById('nameFieldWrap');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const ordersList = document.getElementById('ordersList');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add('hidden'), 2500);
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.add('hidden');
  });
});

// ==================== NAVIGATION & VIEWS ====================
function switchView(viewName, category = null) {
  if (viewName === 'profile' && !currentUser) {
    authNotice.textContent = 'Please login to view your profile.';
    authNotice.classList.remove('hidden');
    openModal('authModal');
    return;
  }

  if (activeView !== 'product') {
    previousView = activeView;
  }

  activeView = viewName;
  Object.keys(views).forEach((key) => {
    views[key].classList.toggle('hidden', key !== viewName);
  });

  document.querySelectorAll('.nav-item').forEach((link) => {
    link.classList.toggle('active', link.dataset.view === viewName || (viewName === 'product' && link.dataset.view === 'shop'));
  });

  if (viewName === 'shop') {
    if (category) {
      currentCategory = category;
      currentSubCategory = 'All';
    }
    renderCategoryBars();
    renderShopProducts();
  }

  if (viewName === 'profile') {
    populateProfilePage();
  }

  profileDropdown.classList.add('hidden');
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-item').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    switchView(link.dataset.view, link.dataset.view === 'shop' ? 'All' : null);
  });
});

document.querySelectorAll('[data-footer-view]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetView = link.dataset.footerView;
    const targetCat = link.dataset.footerCat || (targetView === 'shop' ? 'All' : null);
    switchView(targetView, targetCat);
  });
});

document.getElementById('brandHome').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('home');
});

document.getElementById('heroShopBtn').addEventListener('click', () => switchView('shop', 'All'));
document.getElementById('heroVastuBtn').addEventListener('click', () => switchView('shop', 'Home & Vastu'));
document.getElementById('viewAllFromCat').addEventListener('click', () => switchView('shop', 'All'));
document.getElementById('featuredShopBtn').addEventListener('click', () => switchView('shop', 'All'));
document.getElementById('aboutShopBtn').addEventListener('click', () => switchView('shop', 'All'));
document.getElementById('pdpBackBtn').addEventListener('click', () => {
  switchView(previousView === 'home' ? 'home' : 'shop');
});

document.getElementById('quickCats').addEventListener('click', (e) => {
  const card = e.target.closest('[data-open-cat]');
  if (card) switchView('shop', card.dataset.openCat);
});

// Mobile Menu & Dark Theme
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

const themeBtn = document.getElementById('themeBtn');
if (safeGet('vastu_theme', 'light') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  safeSet('vastu_theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '☀️' : '🌙';
});

// ==================== PRODUCT CARDS & RENDERING ====================
function buildProductCard(p) {
  const isLiked = wishlist.includes(p.id);
  return `
    <article class="product-card" data-card-id="${p.id}">
      <span class="discount-badge">${p.discount}% OFF</span>
      <button type="button" class="wish-btn ${isLiked ? 'liked' : ''}" data-like="${p.id}" title="Save Product">♥</button>
      <div class="product-img-wrap">
        <img src="${p.img}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" alt="${p.name}" class="product-img" loading="lazy" />
        <span class="card-hover-cta">View Details →</span>
      </div>
      <div class="product-body">
        <div class="card-meta-row">
          <span class="product-cat">${p.subCategory}</span>
          <span class="card-rating">${p.rating} ★</span>
        </div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="price-row">
          <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="mrp-cut">₹${p.mrp.toLocaleString('en-IN')}</span>
          <span class="off-label">${p.discount}% off</span>
        </div>
        <div class="card-actions">
          <button type="button" class="add-btn" data-add="${p.id}">Add to Cart</button>
          <button type="button" class="buy-btn" data-buy="${p.id}">Buy Now</button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const featured = PRODUCTS.filter((p) => p.featured);
  featuredGrid.innerHTML = featured.map(buildProductCard).join('');
}

function renderCategoryBars() {
  const categories = ['All', ...new Set(PRODUCTS.map((p) => p.category))];
  categoryBar.innerHTML = categories
    .map((cat) => `<button type="button" class="cat-btn ${cat === currentCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>`)
    .join('');

  if (currentCategory === 'All') {
    subcatBar.classList.add('hidden');
    subcatBar.innerHTML = '';
  } else {
    const subs = ['All', ...new Set(PRODUCTS.filter((p) => p.category === currentCategory).map((p) => p.subCategory))];
    subcatBar.classList.remove('hidden');
    subcatBar.innerHTML = subs
      .map((sub) => `<button type="button" class="sub-btn ${sub === currentSubCategory ? 'active' : ''}" data-sub="${sub}">${sub === 'All' ? 'All ' + currentCategory : sub}</button>`)
      .join('');
  }
}

function renderShopProducts() {
  let filtered = PRODUCTS.filter((p) => {
    const matchCat = currentCategory === 'All' || p.category === currentCategory;
    const matchSub = currentSubCategory === 'All' || p.subCategory === currentSubCategory;
    const matchSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery) ||
      p.subCategory.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSub && matchSearch;
  });

  if (sortBy === 'discount-desc') {
    filtered = [...filtered].sort((a, b) => b.discount - a.discount);
  } else if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name-asc') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  shopResultCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

  if (!filtered.length) {
    shopGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--muted);">No products found matching your search or filter.</p>';
    return;
  }

  shopGrid.innerHTML = filtered.map(buildProductCard).join('');
}

categoryBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat-btn');
  if (!btn) return;
  currentCategory = btn.dataset.cat;
  currentSubCategory = 'All';
  renderCategoryBars();
  renderShopProducts();
});

subcatBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.sub-btn');
  if (!btn) return;
  currentSubCategory = btn.dataset.sub;
  renderCategoryBars();
  renderShopProducts();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderShopProducts();
});

sortSelect.addEventListener('change', (e) => {
  sortBy = e.target.value;
  renderShopProducts();
});

// Clicking anywhere on a product card (except Like, Add to Cart, Buy Now) opens the product page
function handleGridClick(e) {
  const likeBtn = e.target.closest('[data-like]');
  if (likeBtn) {
    toggleWishlist(likeBtn.dataset.like);
    return;
  }
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }
  const buyBtn = e.target.closest('[data-buy]');
  if (buyBtn) {
    buyNow(buyBtn.dataset.buy);
    return;
  }
  const card = e.target.closest('[data-card-id]');
  if (card) {
    openProductPage(card.dataset.cardId);
  }
}

featuredGrid.addEventListener('click', handleGridClick);
shopGrid.addEventListener('click', handleGridClick);
document.getElementById('pdpRelatedGrid').addEventListener('click', handleGridClick);

// ==================== FULL PRODUCT DETAIL PAGE (SINGLE PHOTO + VERIFIED REVIEWS) ====================
function getProductReviews(productId) {
  const allReviews = safeGet('vastu_reviews', {});
  const custom = allReviews[productId] || [];
  return [...custom, ...DEFAULT_REVIEWS];
}

function hasDeliveredOrderForProduct(productId) {
  if (!currentUser) return false;
  const allOrders = safeGet('vastu_orders', []);
  return allOrders.some(
    (order) =>
      order.userId === currentUser.uid &&
      order.status === 'Delivered' &&
      Array.isArray(order.items) &&
      order.items.some((item) => item.id === productId)
  );
}

function openProductPage(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  activeProductId = id;
  pdpQty = 1;
  selectedReviewStar = 5;

  const isLiked = wishlist.includes(p.id);
  const savings = p.mrp - p.price;
  const reviews = getProductReviews(p.id);
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  document.getElementById('pdpBreadcrumb').innerHTML = `
    Home &nbsp;/&nbsp; ${p.category} &nbsp;/&nbsp; ${p.subCategory} &nbsp;/&nbsp; <strong>${p.name}</strong>
  `;

  // Only ONE clean photo inside the product detail page
  document.getElementById('pdpMainContent').innerHTML = `
    <div class="pdp-single-photo-box">
      <span class="discount-badge">${p.discount}% OFF</span>
      <img src="${p.img}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" alt="${p.name}" />
    </div>

    <div class="pdp-info">
      <span class="product-cat">${p.category} • ${p.subCategory}</span>
      <h1>${p.name}</h1>

      <div class="pdp-rating-bar">
        <span class="rating-pill">${avgRating} ★</span>
        <span style="font-size:0.86rem;color:var(--muted);font-weight:600;">${reviews.length} Verified Ratings</span>
        <span style="font-size:0.84rem;color:var(--green);font-weight:700;">• In Stock</span>
      </div>

      <div class="pdp-price-box">
        <div class="pdp-price-line">
          <span class="pdp-sell-price">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="pdp-mrp">MRP ₹${p.mrp.toLocaleString('en-IN')}</span>
          <span class="pdp-discount-pill">${p.discount}% OFF</span>
        </div>
        <p class="pdp-tax-note">You save <strong>₹${savings.toLocaleString('en-IN')}</strong> • Inclusive of all taxes</p>
      </div>

      <p style="font-size:0.94rem;margin-bottom:16px;">${p.desc}</p>

      <div class="pdp-highlights">
        <h3>Key Highlights &amp; Specifications</h3>
        <ul>
          ${(p.highlights || []).map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>

      <div class="pdp-perks">
        <div class="perk-chip">🚚 Free Pan-India Delivery</div>
        <div class="perk-chip">🔄 7-Day Easy Replacement</div>
        <div class="perk-chip">💵 COD &amp; UPI Available</div>
      </div>

      <div class="pdp-cta-row">
        <div class="pdp-qty-box">
          <button type="button" id="pdpQtyMinus">−</button>
          <span id="pdpQtyVal">1</span>
          <button type="button" id="pdpQtyPlus">+</button>
        </div>

        <button type="button" class="add-btn" style="padding:12px 20px;font-size:0.92rem;" id="pdpAddCartBtn">Add to Cart</button>
        <button type="button" class="buy-btn" style="padding:12px 24px;font-size:0.92rem;" id="pdpBuyNowBtn">Buy Now</button>
        <button type="button" class="pdp-wish-toggle ${isLiked ? 'liked' : ''}" id="pdpWishBtn">
          ${isLiked ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('pdpQtyMinus').addEventListener('click', () => {
    if (pdpQty > 1) {
      pdpQty -= 1;
      document.getElementById('pdpQtyVal').textContent = pdpQty;
    }
  });

  document.getElementById('pdpQtyPlus').addEventListener('click', () => {
    pdpQty += 1;
    document.getElementById('pdpQtyVal').textContent = pdpQty;
  });

  document.getElementById('pdpAddCartBtn').addEventListener('click', () => {
    addToCart(p.id, false, pdpQty);
  });

  document.getElementById('pdpBuyNowBtn').addEventListener('click', () => {
    addToCart(p.id, true, pdpQty);
    openCheckout();
  });

  document.getElementById('pdpWishBtn').addEventListener('click', () => {
    toggleWishlist(p.id);
    const nowLiked = wishlist.includes(p.id);
    const btn = document.getElementById('pdpWishBtn');
    btn.classList.toggle('liked', nowLiked);
    btn.textContent = nowLiked ? '♥ Saved' : '♡ Save';
  });

  renderProductReviews(p.id);

  const related = PRODUCTS.filter((item) => item.category === p.category && item.id !== p.id).slice(0, 4);
  document.getElementById('pdpRelatedGrid').innerHTML = related.map(buildProductCard).join('');

  switchView('product');
}

function renderReviewGate(productId) {
  const gateContainer = document.getElementById('pdpReviewGate');
  const canReview = hasDeliveredOrderForProduct(productId);

  if (canReview) {
    const reviewerName = currentUser.name || currentUser.email.split('@')[0];
    gateContainer.innerHTML = `
      <div class="write-review-box">
        <span class="verified-chip">✓ Verified Delivered Purchase</span>
        <h3>Write a Product Review</h3>
        <form id="reviewForm">
          <div class="field">
            <label for="revName">Reviewer Name</label>
            <input type="text" id="revName" value="${reviewerName}" readonly />
          </div>
          <div class="field">
            <label>Select Rating</label>
            <div class="star-picker" id="starPicker">
              <button type="button" class="star-opt active" data-star="5">5 ★</button>
              <button type="button" class="star-opt" data-star="4">4 ★</button>
              <button type="button" class="star-opt" data-star="3">3 ★</button>
              <button type="button" class="star-opt" data-star="2">2 ★</button>
              <button type="button" class="star-opt" data-star="1">1 ★</button>
            </div>
          </div>
          <div class="field">
            <label for="revTitle">Review Headline</label>
            <input type="text" id="revTitle" required placeholder="e.g., Great build quality & value" />
          </div>
          <div class="field">
            <label for="revComment">Your Review</label>
            <textarea id="revComment" rows="3" required placeholder="Share your experience with this product..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary full-btn">Submit Verified Review</button>
        </form>
      </div>
    `;

    document.getElementById('starPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-star]');
      if (!btn) return;
      selectedReviewStar = Number(btn.dataset.star);
      document.querySelectorAll('.star-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });

    document.getElementById('reviewForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!hasDeliveredOrderForProduct(productId)) {
        showToast('Only delivered orders can be reviewed.');
        return;
      }

      const newReview = {
        productId,
        userId: currentUser.uid,
        author: reviewerName,
        rating: selectedReviewStar,
        title: document.getElementById('revTitle').value.trim(),
        comment: document.getElementById('revComment').value.trim(),
        date: 'Just now'
      };

      const allReviews = safeGet('vastu_reviews', {});
      if (!allReviews[productId]) allReviews[productId] = [];
      allReviews[productId].unshift(newReview);
      safeSet('vastu_reviews', allReviews);

      if (isFirebaseReady && db) {
        try {
          await db.collection('reviews').add({
            ...newReview,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        } catch (err) {}
      }

      if (isExpressOnline) {
        try {
          await expressRequest('/api/reviews', {
            method: 'POST',
            body: JSON.stringify(newReview)
          });
        } catch (err) {}
      }

      renderProductReviews(productId);
      showToast('Thank you! Your verified review is live.');
    });
  } else if (!currentUser) {
    gateContainer.innerHTML = `
      <div class="review-locked-box">
        <h3>🔒 Verified Buyers Only</h3>
        <p>
          Review dene ke liye pehle is product ko order karein. Jab aapka order <strong>Delivered</strong> ho jayega, tabhi yahan review likhne ka option khulega.
        </p>
        <button type="button" class="btn btn-outline-dark full-btn" id="gateLoginBtn">Login to Account</button>
      </div>
    `;
    document.getElementById('gateLoginBtn').addEventListener('click', () => {
      authNotice.classList.add('hidden');
      setAuthMode('login');
      openModal('authModal');
    });
  } else {
    gateContainer.innerHTML = `
      <div class="review-locked-box">
        <h3>🔒 Delivery Pending / Not Purchased</h3>
        <p>
          Aap tabhi review de sakte hain jab aapne ye product kharida ho aur aapka order <strong>Delivered</strong> ho chuka ho. Apne order ka status check karne ke liye <em>My Orders</em> kholein.
        </p>
        <button type="button" class="btn btn-outline-dark full-btn" id="gateOrdersBtn">Check My Orders</button>
      </div>
    `;
    document.getElementById('gateOrdersBtn').addEventListener('click', openOrdersModal);
  }
}

function renderProductReviews(productId) {
  const reviews = getProductReviews(productId);
  const total = reviews.length;
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1);

  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length
  }));

  document.getElementById('pdpRatingSummary').innerHTML = `
    <div class="big-rating-row">
      <span class="big-score">${avg} ★</span>
      <div>
        <strong>Overall Customer Rating</strong>
        <p style="font-size:0.82rem;color:var(--muted);">Based on ${total} verified reviews</p>
      </div>
    </div>
    ${counts
      .map((row) => {
        const pct = Math.round((row.count / total) * 100);
        return `
          <div class="bar-row">
            <span style="width:28px;">${row.star} ★</span>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
            <span style="width:24px;text-align:right;color:var(--muted);">${row.count}</span>
          </div>
        `;
      })
      .join('')}
  `;

  renderReviewGate(productId);

  document.getElementById('pdpReviewsList').innerHTML = reviews
    .map(
      (r) => `
      <div class="review-item">
        <div class="review-top">
          <div>
            <strong>${r.author}</strong>
            <span style="font-size:0.78rem;color:var(--green);font-weight:600;margin-left:8px;">✓ Verified Buyer</span>
            <span style="font-size:0.78rem;color:var(--muted);margin-left:6px;">• ${r.date}</span>
          </div>
          <span class="review-stars">${r.rating} ★</span>
        </div>
        <h4>${r.title}</h4>
        <p>${r.comment}</p>
      </div>
    `
    )
    .join('');
}

// ==================== WISHLIST (SAVED PRODUCTS WITH DIRECT REMOVE) ====================
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((item) => item !== id);
    showToast('Removed from saved products');
  } else {
    wishlist.push(id);
    showToast('Saved to wishlist ♥');
  }
  safeSet('vastu_wishlist', wishlist);
  updateWishlistUI();
  renderFeatured();
  if (activeView === 'shop') renderShopProducts();
  if (activeView === 'profile') populateProfilePage();
}

function updateWishlistUI() {
  wishCount.textContent = wishlist.length;
  const clearBtn = document.getElementById('clearWishlistBtn');
  if (clearBtn) clearBtn.classList.toggle('hidden', wishlist.length === 0);

  if (!wishlist.length) {
    wishlistItems.innerHTML = '<p style="color:var(--muted);margin-top:20px;">No saved products yet. Click ♥ on any product to save it for later.</p>';
    return;
  }

  wishlistItems.innerHTML = wishlist
    .map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return '';
      return `
        <div class="cart-row">
          <img src="${p.img}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" alt="${p.name}" data-wish-open="${p.id}" />
          <div class="cart-info">
            <h4 data-wish-open="${p.id}">${p.name}</h4>
            <small style="color:var(--muted);">
              <strong style="color:var(--primary);">₹${p.price.toLocaleString('en-IN')}</strong>
              <span class="mrp-cut" style="margin-left:4px;">₹${p.mrp.toLocaleString('en-IN')}</span>
              <span class="off-label" style="margin-left:4px;">(${p.discount}% off)</span>
            </small>
            <div class="qty-controls">
              <button type="button" class="add-btn" style="padding:5px 10px;" data-wish-cart="${p.id}">Move to Cart</button>
              <button type="button" class="remove-item-btn" data-wish-remove="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

wishlistItems.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-wish-open]');
  if (openBtn) {
    closeModal('wishlistModal');
    openProductPage(openBtn.dataset.wishOpen);
    return;
  }
  const add = e.target.closest('[data-wish-cart]');
  if (add) {
    addToCart(add.dataset.wishCart);
    return;
  }
  const rem = e.target.closest('[data-wish-remove]');
  if (rem) {
    toggleWishlist(rem.dataset.wishRemove);
  }
});

document.getElementById('clearWishlistBtn').addEventListener('click', () => {
  wishlist = [];
  safeSet('vastu_wishlist', wishlist);
  updateWishlistUI();
  renderFeatured();
  if (activeView === 'shop') renderShopProducts();
  showToast('Wishlist cleared');
});

document.getElementById('wishlistBtn').addEventListener('click', () => {
  updateWishlistUI();
  openModal('wishlistModal');
});

// ==================== CART & BUY NOW (WITH DIRECT REMOVE) ====================
function saveCart() {
  safeSet('vastu_cart', cart);
  updateCartUI();
  if (activeView === 'profile') populateProfilePage();
}

function addToCart(id, silent = false, qtyToAdd = 1) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty += qtyToAdd;
  else cart.push({ id, qty: qtyToAdd });
  saveCart();
  if (!silent) showToast(`Added to cart (${qtyToAdd})`);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  showToast('Item removed from cart');
}

function buyNow(id) {
  if (!cart.some((item) => item.id === id)) {
    addToCart(id, true, 1);
  }
  openCheckout();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartTotalSavings() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    return sum + (p ? (p.mrp - p.price) * item.qty : 0);
  }, 0);
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;

  const clearBtn = document.getElementById('clearCartBtn');
  if (clearBtn) clearBtn.classList.toggle('hidden', cart.length === 0);

  if (!cart.length) {
    cartItems.innerHTML = '<p style="color:var(--muted);margin-top:20px;">Your cart is empty.</p>';
    cartTotal.textContent = '₹0';
    cartSavings.classList.add('hidden');
    return;
  }

  cartItems.innerHTML = cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-row">
          <img src="${p.img}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" alt="${p.name}" data-cart-open="${p.id}" />
          <div class="cart-info">
            <h4 data-cart-open="${p.id}">${p.name}</h4>
            <small style="color:var(--muted);">
              <strong style="color:var(--primary);">₹${p.price.toLocaleString('en-IN')}</strong>
              <span class="mrp-cut" style="margin-left:4px;">₹${p.mrp.toLocaleString('en-IN')}</span>
            </small>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty="${p.id}" data-delta="-1">−</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty="${p.id}" data-delta="1">+</button>
              <button type="button" class="remove-item-btn" data-remove-cart="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const savings = getCartTotalSavings();
  if (savings > 0) {
    cartSavings.textContent = `🎉 You are saving ₹${savings.toLocaleString('en-IN')} on this order!`;
    cartSavings.classList.remove('hidden');
  } else {
    cartSavings.classList.add('hidden');
  }

  cartTotal.textContent = `₹${getCartTotal().toLocaleString('en-IN')}`;
}

cartItems.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-cart-open]');
  if (openBtn) {
    closeModal('cartModal');
    openProductPage(openBtn.dataset.cartOpen);
    return;
  }
  const remBtn = e.target.closest('[data-remove-cart]');
  if (remBtn) {
    removeFromCart(remBtn.dataset.removeCart);
    return;
  }
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;
  const idx = cart.findIndex((i) => i.id === btn.dataset.qty);
  if (idx === -1) return;
  cart[idx].qty += Number(btn.dataset.delta);
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
});

document.getElementById('clearCartBtn').addEventListener('click', () => {
  cart = [];
  saveCart();
  showToast('Cart cleared');
});

document.getElementById('cartBtn').addEventListener('click', () => {
  updateCartUI();
  openModal('cartModal');
});

// ==================== VALIDATION HELPERS (EMAIL, PHONE + COUNTRY CODE, UPI) ====================
const BLOCKED_FAKE_DOMAINS = new Set([
  'example.com', 'test.com', 'abc.com', 'xyz.com', 'fake.com', '123.com', 'sample.com', 'mailinator.com', 'tempmail.com'
]);

function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim().toLowerCase();
  const basicRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!basicRegex.test(trimmed)) return false;
  const domain = trimmed.split('@')[1];
  if (!domain || BLOCKED_FAKE_DOMAINS.has(domain)) return false;
  return true;
}

function isValidFullName(name) {
  if (!name || typeof name !== 'string') return false;
  const cleaned = name.trim();
  return cleaned.length >= 2 && /[a-zA-Z]{2,}/.test(cleaned) && /^[a-zA-Z\s.'-]+$/.test(cleaned);
}

function attachNumericFilter(inputEl, maxLen) {
  if (!inputEl) return;
  inputEl.addEventListener('input', () => {
    const digitsOnly = inputEl.value.replace(/\D/g, '').slice(0, maxLen);
    if (inputEl.value !== digitsOnly) {
      inputEl.value = digitsOnly;
    }
  });
}

function validatePhoneNumber(countryCode, phoneDigits) {
  const digits = (phoneDigits || '').replace(/\D/g, '');
  if (digits.length !== 10) {
    return { valid: false, message: 'Mobile number must be exactly 10 digits.' };
  }
  if (/^(\d)\1{9}$/.test(digits)) {
    return { valid: false, message: 'Please enter a real 10-digit mobile number.' };
  }
  if (countryCode === '+91' && !/^[6-9]\d{9}$/.test(digits)) {
    return { valid: false, message: 'Indian (+91) mobile number must be 10 digits starting with 6, 7, 8, or 9.' };
  }
  return {
    valid: true,
    digits,
    e164: `${countryCode}${digits}`,
    formatted: `${countryCode} ${digits}`
  };
}

function isValidUpiId(upi) {
  if (!upi) return false;
  return /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(upi.trim());
}

function generateSixDigitOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function getFriendlyAuthError(err) {
  const code = err && err.code ? err.code : '';
  if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials') {
    return 'No account found with these credentials. Please check your email/password or create an account first.';
  }
  if (code === 'auth/wrong-password') {
    return 'Incorrect password. Please try again or use Forgot Password.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'This email is already registered. Please login and verify your email or phone.';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid Gmail/email address.';
  }
  if (code === 'auth/weak-password') {
    return 'Password must be at least 6 characters long.';
  }
  if (code === 'auth/invalid-verification-code') {
    return 'Incorrect 6-digit SMS OTP. Please check the code sent to your mobile and try again.';
  }
  if (code === 'auth/code-expired') {
    return 'SMS OTP expired. Please click Resend SMS OTP.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Phone SMS Auth is not enabled in your Firebase Console yet (Authentication → Sign-in method → Phone → Enable). You can verify via Gmail right now.';
  }
  if (code === 'auth/billing-not-enabled' || code === 'auth/quota-exceeded') {
    return 'SMS quota/billing limit reached on Firebase project. Please use Verify via Gmail or add a Test Phone Number in Firebase Console.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many requests. Please wait a couple of minutes before trying again.';
  }
  return (err && err.message) ? err.message : 'Verification failed. Please try again.';
}

attachNumericFilter(document.getElementById('authPhone'), 10);
attachNumericFilter(document.getElementById('gatePhoneInput'), 10);
attachNumericFilter(document.getElementById('editPhone'), 10);
attachNumericFilter(document.getElementById('shipPhone'), 10);
attachNumericFilter(document.getElementById('emailOtpCodeInput'), 6);
attachNumericFilter(document.getElementById('smsOtpCodeInput'), 6);
attachNumericFilter(document.getElementById('profPhoneOtpInput'), 6);

// ==================== USER AUTH, REAL GMAIL / SMS VERIFICATION & PROFILE ====================
function getInitials(name) {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  return parts.length > 1
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

function updateUserNavbar() {
  if (currentUser && (currentUser.emailVerified || currentUser.phoneVerified)) {
    loginOpenBtn.classList.add('hidden');
    profileMenuWrap.classList.remove('hidden');

    const fallbackId = currentUser.email ? currentUser.email.split('@')[0] : (currentUser.phone || 'User');
    const fullName = currentUser.name || fallbackId;
    const firstName = fullName.split(' ')[0];
    const initials = getInitials(fullName);

    document.getElementById('navAvatar').textContent = initials;
    document.getElementById('navUserName').textContent = firstName;
    document.getElementById('dropAvatar').textContent = initials;
    document.getElementById('dropUserName').textContent = fullName;
    document.getElementById('dropUserEmail').textContent = currentUser.email || currentUser.fullPhone || 'Verified Member';

    const userOrders = safeGet('vastu_orders', []).filter((o) => String(o.userId) === String(currentUser.uid));
    document.getElementById('dropOrderBadge').textContent = userOrders.length;
    document.getElementById('dropWishBadge').textContent = wishlist.length;
  } else {
    loginOpenBtn.classList.remove('hidden');
    profileMenuWrap.classList.add('hidden');
    profileDropdown.classList.add('hidden');
    profileTrigger.setAttribute('aria-expanded', 'false');
  }
}

profileTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isNowHidden = profileDropdown.classList.toggle('hidden');
  profileTrigger.setAttribute('aria-expanded', String(!isNowHidden));
  if (!isNowHidden && currentUser) {
    const userOrders = safeGet('vastu_orders', []).filter((o) => String(o.userId) === String(currentUser.uid));
    document.getElementById('dropOrderBadge').textContent = userOrders.length;
    document.getElementById('dropWishBadge').textContent = wishlist.length;
  }
});

document.addEventListener('click', (e) => {
  if (!profileMenuWrap.contains(e.target)) {
    profileDropdown.classList.add('hidden');
    profileTrigger.setAttribute('aria-expanded', 'false');
  }
});

document.getElementById('goProfileBtn').addEventListener('click', () => switchView('profile'));
document.getElementById('goOrdersBtn').addEventListener('click', () => {
  profileDropdown.classList.add('hidden');
  openOrdersModal();
});
document.getElementById('goSavedBtn').addEventListener('click', () => {
  profileDropdown.classList.add('hidden');
  updateWishlistUI();
  openModal('wishlistModal');
});
document.getElementById('goResetPassBtn').addEventListener('click', () => {
  profileDropdown.classList.add('hidden');
  switchView('profile');
});

async function handleLogout() {
  if (isFirebaseReady && auth) {
    try {
      await auth.signOut();
    } catch (e) {}
  }
  localStorage.removeItem('vastu_user');
  currentUser = null;
  updateUserNavbar();
  if (activeView === 'profile') switchView('home');
  if (activeView === 'product' && activeProductId) renderReviewGate(activeProductId);
  showToast('Logged out successfully');
}

document.getElementById('logoutBtn').addEventListener('click', handleLogout);
document.getElementById('profLogoutBtn').addEventListener('click', handleLogout);
document.getElementById('profViewOrdersBtn').addEventListener('click', openOrdersModal);
document.getElementById('profShopBtn').addEventListener('click', () => switchView('shop', 'All'));

document.getElementById('statTileOrders').addEventListener('click', openOrdersModal);
document.getElementById('statTileSaved').addEventListener('click', () => {
  updateWishlistUI();
  openModal('wishlistModal');
});
document.getElementById('statTileCart').addEventListener('click', () => {
  updateCartUI();
  openModal('cartModal');
});

// Send Password Reset Link from Profile Security Panel
document.getElementById('profResetPassBtn').addEventListener('click', async () => {
  if (!currentUser || !currentUser.email) return;
  const feedbackEl = document.getElementById('profResetFeedback');
  feedbackEl.classList.remove('hidden');

  if (isFirebaseReady && auth) {
    try {
      await auth.sendPasswordResetEmail(currentUser.email);
      feedbackEl.textContent = `✓ Password reset link sent to ${currentUser.email}. Check your Gmail Inbox or Spam folder.`;
      showToast('Password reset link sent to Gmail!');
    } catch (err) {
      feedbackEl.textContent = getFriendlyAuthError(err);
    }
  } else {
    feedbackEl.textContent = 'Connect Firebase keys in firebase-config.js to send live reset emails.';
  }
});

function formatOrderPaymentBadge(o) {
  const isUpi = (o.paymentMethod || '').toUpperCase().includes('UPI');
  if (isUpi) {
    const upiDetail = o.upiId ? ` • ${o.upiId}` : '';
    const refDetail = o.upiTxnId ? ` (${o.upiTxnId})` : '';
    return `<span class="pay-badge-upi">📱 UPI Paid${upiDetail}${refDetail}</span>`;
  }
  return `<span class="pay-badge-cod">💵 Cash on Delivery (COD) • Pay on Delivery</span>`;
}

// ==================== PROFILE INLINE REAL SMS OTP VERIFICATION ====================
let profSmsConfirmResult = null;
let profRecaptchaVerifier = null;
let profPendingPhoneDigits = '';
let profPendingCountryCode = '+91';

function updateProfileVerificationBadges() {
  if (!currentUser) return;
  const emailBadge = document.getElementById('profEmailStatusBadge');
  const phoneBadge = document.getElementById('profPhoneStatusBadge');
  const verifyBtn = document.getElementById('profSendPhoneOtpBtn');

  if (emailBadge) {
    if (currentUser.emailVerified) {
      emailBadge.textContent = '✓ Verified';
      emailBadge.className = 'verify-status-pill verified';
    } else {
      emailBadge.textContent = 'Unverified';
      emailBadge.className = 'verify-status-pill unverified';
    }
  }

  const currentInputDigits = (document.getElementById('editPhone').value || '').replace(/\D/g, '');
  const isSameVerifiedPhone =
    currentUser.phoneVerified &&
    currentUser.phone &&
    currentInputDigits === currentUser.phone &&
    document.getElementById('editCountryCode').value === (currentUser.countryCode || '+91');

  if (phoneBadge && verifyBtn) {
    if (isSameVerifiedPhone) {
      phoneBadge.textContent = '✓ SMS Verified';
      phoneBadge.className = 'verify-status-pill verified';
      verifyBtn.textContent = '✓ Verified';
      verifyBtn.classList.add('done');
    } else {
      phoneBadge.textContent = '⚠ Unverified';
      phoneBadge.className = 'verify-status-pill unverified';
      verifyBtn.textContent = 'Verify via SMS';
      verifyBtn.classList.remove('done');
    }
  }
}

document.getElementById('editPhone').addEventListener('input', updateProfileVerificationBadges);
document.getElementById('editCountryCode').addEventListener('change', updateProfileVerificationBadges);

document.getElementById('profSendPhoneOtpBtn').addEventListener('click', async () => {
  if (!currentUser) return;
  const code = document.getElementById('editCountryCode').value;
  const rawDigits = document.getElementById('editPhone').value.trim();
  const check = validatePhoneNumber(code, rawDigits);

  if (!check.valid) {
    showToast(check.message);
    return;
  }

  if (!isFirebaseReady || !auth) {
    showToast('Connect Firebase keys in firebase-config.js and enable Phone Auth to send real SMS OTP.');
    return;
  }

  try {
    if (!profRecaptchaVerifier) {
      profRecaptchaVerifier = new firebase.auth.RecaptchaVerifier('profRecaptchaContainer', { size: 'invisible' });
    }
    profPendingCountryCode = code;
    profPendingPhoneDigits = check.digits;
    profSmsConfirmResult = await auth.signInWithPhoneNumber(check.e164, profRecaptchaVerifier);

    const otpBox = document.getElementById('profPhoneOtpBox');
    document.getElementById('profOtpHint').textContent = `📲 Real SMS OTP sent to ${check.formatted}. Check your Messages app and enter the 6-digit code:`;
    otpBox.classList.remove('hidden');
    document.getElementById('profPhoneOtpInput').value = '';
    document.getElementById('profPhoneOtpInput').focus();
    showToast(`SMS OTP sent to ${check.formatted}`);
  } catch (err) {
    showToast(getFriendlyAuthError(err));
  }
});

document.getElementById('profConfirmPhoneOtpBtn').addEventListener('click', async () => {
  if (!currentUser || !profSmsConfirmResult) return;
  const entered = document.getElementById('profPhoneOtpInput').value.trim();
  if (entered.length !== 6) {
    showToast('Please enter the 6-digit SMS OTP received on your phone.');
    return;
  }

  try {
    await profSmsConfirmResult.confirm(entered);
    profSmsConfirmResult = null;
    document.getElementById('profPhoneOtpBox').classList.add('hidden');

    currentUser = {
      ...currentUser,
      countryCode: profPendingCountryCode,
      phone: profPendingPhoneDigits,
      fullPhone: `${profPendingCountryCode} ${profPendingPhoneDigits}`,
      phoneVerified: true
    };

    if (db) {
      await db.collection('users').doc(currentUser.uid).set(
        {
          countryCode: currentUser.countryCode,
          phone: currentUser.phone,
          fullPhone: currentUser.fullPhone,
          phoneVerified: true
        },
        { merge: true }
      );
    }

    if (isExpressOnline) {
      try {
        await expressRequest(`/api/users/${encodeURIComponent(currentUser.uid)}`, {
          method: 'PUT',
          body: JSON.stringify(currentUser)
        });
      } catch (err) {}
    }

    safeSet('vastu_user', currentUser);
    populateProfilePage();
    showToast('✓ Mobile number verified via SMS OTP!');
  } catch (err) {
    showToast(getFriendlyAuthError(err));
  }
});

function populateProfilePage() {
  if (!currentUser) return;
  const fallbackId = currentUser.email ? currentUser.email.split('@')[0] : (currentUser.phone || 'User');
  const fullName = currentUser.name || fallbackId;
  document.getElementById('profileBigAvatar').textContent = getInitials(fullName);
  document.getElementById('profileDisplayName').textContent = fullName;
  document.getElementById('profileDisplayEmail').textContent = currentUser.email || currentUser.fullPhone || '';

  const locParts = [];
  if (currentUser.city) locParts.push(`📍 ${currentUser.city}`);
  if (currentUser.phone) {
    const vMark = currentUser.phoneVerified ? '✓' : '';
    locParts.push(`📞 ${currentUser.countryCode || '+91'} ${currentUser.phone} ${vMark}`);
  }
  document.getElementById('profileDisplayMeta').textContent = locParts.length
    ? locParts.join('  •  ')
    : '📍 Add mobile number & address below';

  const allOrders = safeGet('vastu_orders', []).filter((o) => String(o.userId) === String(currentUser.uid));
  document.getElementById('profOrderCount').textContent = allOrders.length;
  document.getElementById('profSavedCount').textContent = wishlist.length;
  document.getElementById('profCartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);

  document.getElementById('editName').value = fullName;
  document.getElementById('editEmail').value = currentUser.email || '';
  document.getElementById('editCountryCode').value = currentUser.countryCode || '+91';
  document.getElementById('editPhone').value = currentUser.phone || '';
  document.getElementById('editCity').value = currentUser.city || '';
  document.getElementById('editAddress').value = currentUser.address || '';

  updateProfileVerificationBadges();

  const recentContainer = document.getElementById('profileRecentOrders');
  if (!allOrders.length) {
    recentContainer.innerHTML = '<p style="color:var(--muted);font-size:0.88rem;">No orders placed yet. Explore the shop to place your first order!</p>';
  } else {
    recentContainer.innerHTML = allOrders
      .slice(0, 2)
      .map((o) => {
        const isCancelled = o.status === 'Cancelled';
        const isDelivered = o.status === 'Delivered';
        const statusClass = isCancelled ? 'cancelled' : isDelivered ? 'delivered' : '';
        return `
          <div class="recent-order-mini">
            <div>
              <strong style="font-size:0.9rem;">Order #${o.id}</strong>
              <span style="font-size:0.8rem;color:var(--muted);margin-left:8px;">${o.createdAtText || ''}</span>
              <p style="font-size:0.84rem;color:var(--muted);margin:4px 0 6px;">
                ${o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}
              </p>
              ${formatOrderPaymentBadge(o)}
            </div>
            <div style="text-align:right;">
              <span class="order-status ${statusClass}">${o.status}</span>
              <strong style="display:block;font-size:0.94rem;margin-top:6px;">₹${o.total.toLocaleString('en-IN')}</strong>
            </div>
          </div>
        `;
      })
      .join('');
  }
}

document.getElementById('editProfileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return;

  const nameVal = document.getElementById('editName').value.trim();
  const countryCodeVal = document.getElementById('editCountryCode').value;
  const rawPhoneVal = document.getElementById('editPhone').value.trim();
  const cityVal = document.getElementById('editCity').value.trim();
  const addressVal = document.getElementById('editAddress').value.trim();

  if (!isValidFullName(nameVal)) {
    showToast('Please enter a valid full name.');
    return;
  }

  let cleanPhone = '';
  if (rawPhoneVal) {
    const phoneCheck = validatePhoneNumber(countryCodeVal, rawPhoneVal);
    if (!phoneCheck.valid) {
      showToast(phoneCheck.message);
      return;
    }
    cleanPhone = phoneCheck.digits;
  }

  const stillVerified =
    currentUser.phoneVerified &&
    cleanPhone === currentUser.phone &&
    countryCodeVal === (currentUser.countryCode || '+91');

  const updated = {
    ...currentUser,
    name: nameVal,
    countryCode: countryCodeVal,
    phone: cleanPhone,
    fullPhone: cleanPhone ? `${countryCodeVal} ${cleanPhone}` : '',
    phoneVerified: Boolean(stillVerified),
    city: cityVal,
    address: addressVal
  };

  try {
    if (isFirebaseReady && db) {
      if (auth.currentUser) {
        await auth.currentUser.updateProfile({ displayName: updated.name });
      }
      await db.collection('users').doc(currentUser.uid).set(
        {
          name: updated.name,
          email: updated.email || '',
          countryCode: updated.countryCode,
          phone: updated.phone,
          fullPhone: updated.fullPhone,
          phoneVerified: updated.phoneVerified,
          city: updated.city,
          address: updated.address,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      );
    }

    if (isExpressOnline) {
      try {
        await expressRequest(`/api/users/${encodeURIComponent(currentUser.uid)}`, {
          method: 'PUT',
          body: JSON.stringify(updated)
        });
      } catch (err) {}
    }

    currentUser = updated;
    safeSet('vastu_user', currentUser);
    updateUserNavbar();
    populateProfilePage();
    showToast('Profile updated successfully!');
  } catch (err) {
    showToast('Could not save profile changes.');
  }
});

// ==================== CLEAN 2-TAB AUTH + REAL GMAIL / PHONE SMS VERIFICATION ====================
const authFormEl = document.getElementById('authForm');
const authSuccessMsg = document.getElementById('authSuccessMsg');
const phoneFieldWrap = document.getElementById('phoneFieldWrap');
const passwordFieldWrap = document.getElementById('passwordFieldWrap');
const authPasswordInput = document.getElementById('authPassword');
const authTabsWrap = document.getElementById('authTabsWrap');
const forgotHeaderWrap = document.getElementById('forgotHeaderWrap');
const backToLoginBtn = document.getElementById('backToLoginBtn');

const verifyGatePanel = document.getElementById('verifyGatePanel');
const chooseEmailVerifyBtn = document.getElementById('chooseEmailVerifyBtn');
const choosePhoneVerifyBtn = document.getElementById('choosePhoneVerifyBtn');
const emailVerifyChannelPanel = document.getElementById('emailVerifyChannelPanel');
const phoneVerifyChannelPanel = document.getElementById('phoneVerifyChannelPanel');
const gateEmailDisplay = document.getElementById('gateEmailDisplay');
const emailChannelInstruction = document.getElementById('emailChannelInstruction');
const emailOtpInputWrap = document.getElementById('emailOtpInputWrap');
const emailOtpCodeInput = document.getElementById('emailOtpCodeInput');
const gateCountryCode = document.getElementById('gateCountryCode');
const gatePhoneInput = document.getElementById('gatePhoneInput');
const smsOtpEntryWrap = document.getElementById('smsOtpEntryWrap');
const smsOtpCodeInput = document.getElementById('smsOtpCodeInput');
const smsOtpTimerText = document.getElementById('smsOtpTimerText');
const verifyGateMsg = document.getElementById('verifyGateMsg');

let pendingAccount = null; // { uid, name, email, password, countryCode, phone, generatedEmailOtp }
let gateSmsConfirmResult = null;
let gateRecaptchaVerifier = null;
let smsCountdownTimer = null;

function clearSmsCountdown() {
  if (smsCountdownTimer) {
    clearInterval(smsCountdownTimer);
    smsCountdownTimer = null;
  }
}

function startSmsCountdown(seconds = 120) {
  clearSmsCountdown();
  let remaining = seconds;
  const tick = () => {
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    smsOtpTimerText.textContent = remaining > 0 ? `OTP valid for ${m}:${s}` : 'OTP expired — click Resend SMS OTP';
  };
  tick();
  smsCountdownTimer = setInterval(() => {
    remaining -= 1;
    tick();
    if (remaining <= 0) clearSmsCountdown();
  }, 1000);
}

function switchVerifyChannel(channel) {
  verifyGateMsg.textContent = '';
  const isEmail = channel === 'email';
  chooseEmailVerifyBtn.classList.toggle('active', isEmail);
  choosePhoneVerifyBtn.classList.toggle('active', !isEmail);
  emailVerifyChannelPanel.classList.toggle('hidden', !isEmail);
  phoneVerifyChannelPanel.classList.toggle('hidden', isEmail);
}

chooseEmailVerifyBtn.addEventListener('click', () => switchVerifyChannel('email'));
choosePhoneVerifyBtn.addEventListener('click', () => switchVerifyChannel('phone'));

function hideVerifyGate() {
  clearSmsCountdown();
  pendingAccount = null;
  gateSmsConfirmResult = null;
  verifyGatePanel.classList.add('hidden');
  authFormEl.classList.remove('hidden');
  verifyGateMsg.textContent = '';
  emailOtpCodeInput.value = '';
  smsOtpCodeInput.value = '';
  smsOtpEntryWrap.classList.add('hidden');
}

// Sends a real 6-digit OTP to Gmail via EmailJS (browser) or Express Nodemailer SMTP (if configured)
async function sendRealEmailOtpIfConfigured(email, name, otp) {
  let sentViaEmail = false;

  if (isEmailJsReady && typeof emailjs !== 'undefined') {
    try {
      await emailjs.send(emailjsConfig.serviceId, emailjsConfig.templateId, {
        to_email: email,
        to_name: name || email.split('@')[0],
        otp_code: otp,
        app_name: 'VastuStore'
      });
      sentViaEmail = true;
    } catch (err) {
      console.warn('EmailJS OTP send failed:', err);
    }
  }

  if (!sentViaEmail && isExpressOnline) {
    try {
      const res = await expressRequest('/api/auth/send-email-otp', {
        method: 'POST',
        body: JSON.stringify({ email, name, otp })
      });
      if (res && res.sent) sentViaEmail = true;
    } catch (err) {}
  }

  return sentViaEmail;
}

async function openVerifyGate(accountInfo, initialMessage = '') {
  pendingAccount = { ...accountInfo };
  gateSmsConfirmResult = null;

  authTabsWrap.classList.add('hidden');
  forgotHeaderWrap.classList.add('hidden');
  authFormEl.classList.add('hidden');
  authNotice.classList.add('hidden');
  verifyGatePanel.classList.remove('hidden');
  verifyGateMsg.textContent = initialMessage;

  gateEmailDisplay.textContent = accountInfo.email;
  gateCountryCode.value = accountInfo.countryCode || '+91';
  gatePhoneInput.value = accountInfo.phone || '';
  smsOtpEntryWrap.classList.add('hidden');
  smsOtpCodeInput.value = '';
  emailOtpCodeInput.value = '';

  // Check if EmailJS or Express SMTP is configured for 6-digit Gmail OTP
  if (accountInfo.emailOtpSent) {
    emailOtpInputWrap.classList.remove('hidden');
    emailChannelInstruction.innerHTML = `
      1. Open your <strong>Gmail</strong> inbox (also check <em>Spam</em> folder).<br />
      2. Enter the <strong>6-digit OTP</strong> sent to your Gmail OR click the verification link.<br />
      3. Never shared on screen — read it directly from your Gmail.
    `;
  } else {
    emailOtpInputWrap.classList.add('hidden');
    emailChannelInstruction.innerHTML = `
      1. Open your <strong>Gmail</strong> inbox (also check <em>Spam</em> folder).<br />
      2. Click the verification link sent by <strong>VastuStore</strong>.<br />
      3. Return here and press <strong>I Have Verified in Gmail — Login Now</strong>.
    `;
  }

  switchVerifyChannel('email');
}

function setAuthMode(mode) {
  hideVerifyGate();
  authMode = mode;
  authMsg.textContent = '';
  authSuccessMsg.classList.add('hidden');
  authSuccessMsg.textContent = '';

  const isForgot = mode === 'forgot';
  const isSignup = mode === 'signup';

  authTabsWrap.classList.toggle('hidden', isForgot);
  forgotHeaderWrap.classList.toggle('hidden', !isForgot);
  backToLoginBtn.classList.toggle('hidden', !isForgot);

  document.getElementById('loginTab').classList.toggle('active', mode === 'login');
  document.getElementById('signupTab').classList.toggle('active', isSignup);

  nameFieldWrap.classList.toggle('hidden', !isSignup);
  phoneFieldWrap.classList.toggle('hidden', !isSignup);
  passwordFieldWrap.classList.toggle('hidden', isForgot);

  if (mode === 'login') {
    authSubmitBtn.textContent = 'Login';
  } else if (isSignup) {
    authSubmitBtn.textContent = 'Create Account';
  } else {
    authSubmitBtn.textContent = 'Send Reset Link to Gmail';
  }
}

document.getElementById('loginTab').addEventListener('click', () => setAuthMode('login'));
document.getElementById('signupTab').addEventListener('click', () => setAuthMode('signup'));
document.getElementById('forgotPassLink').addEventListener('click', () => setAuthMode('forgot'));
backToLoginBtn.addEventListener('click', () => setAuthMode('login'));
document.getElementById('cancelVerifyBtn').addEventListener('click', () => setAuthMode('login'));

loginOpenBtn.addEventListener('click', () => {
  authNotice.classList.add('hidden');
  setAuthMode('login');
  openModal('authModal');
});

function completeVerifiedLogin(userObj, welcomeMsg = '✓ Account verified! Welcome to VastuStore.') {
  currentUser = {
    uid: userObj.uid,
    name: userObj.name || (userObj.email ? userObj.email.split('@')[0] : 'User'),
    email: userObj.email || '',
    countryCode: userObj.countryCode || '+91',
    phone: userObj.phone || '',
    fullPhone: userObj.fullPhone || (userObj.phone ? `${userObj.countryCode || '+91'} ${userObj.phone}` : ''),
    emailVerified: Boolean(userObj.emailVerified),
    phoneVerified: Boolean(userObj.phoneVerified),
    city: userObj.city || '',
    address: userObj.address || ''
  };

  safeSet('vastu_user', currentUser);
  hideVerifyGate();
  updateUserNavbar();
  closeModal('authModal');
  authFormEl.reset();
  showToast(welcomeMsg);

  if (activeView === 'product' && activeProductId) {
    renderReviewGate(activeProductId);
  }

  if (pendingCheckout) {
    pendingCheckout = false;
    openCheckout();
  }
}

// Submit Handler: Login | Create Account | Forgot Password
authFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  authMsg.textContent = '';
  authSuccessMsg.classList.add('hidden');

  const name = document.getElementById('authName').value.trim();
  const email = document.getElementById('authEmail').value.trim().toLowerCase();
  const countryCode = document.getElementById('authCountryCode').value;
  const rawPhone = document.getElementById('authPhone').value.trim();
  const password = authPasswordInput.value;

  if (!isValidEmail(email)) {
    authMsg.textContent = 'Please enter a valid Gmail/email address (e.g., yourname@gmail.com).';
    return;
  }

  if (!isFirebaseReady || !auth) {
    authMsg.textContent = 'Please paste your Firebase keys in firebase-config.js first so real Gmail & SMS verification can work.';
    return;
  }

  try {
    // 1. FORGOT PASSWORD (Sends real reset link to Gmail)
    if (authMode === 'forgot') {
      await auth.sendPasswordResetEmail(email);
      authSuccessMsg.textContent = `Password reset link sent to ${email}. Check your Gmail Inbox or Spam folder and then login.`;
      authSuccessMsg.classList.remove('hidden');
      showToast('Reset link sent to Gmail!');
      return;
    }

    // Validate Name & Phone on Create Account
    let phoneDigits = '';
    if (authMode === 'signup') {
      if (!isValidFullName(name)) {
        authMsg.textContent = 'Please enter your full name (at least 2 letters).';
        return;
      }
      const phoneCheck = validatePhoneNumber(countryCode, rawPhone);
      if (!phoneCheck.valid) {
        authMsg.textContent = phoneCheck.message;
        return;
      }
      phoneDigits = phoneCheck.digits;
    }

    if (!password || password.length < 6) {
      authMsg.textContent = 'Password must be at least 6 characters long.';
      return;
    }

    // 2. CREATE ACCOUNT -> Sends real Gmail Verification Link (+ real Gmail OTP if EmailJS/SMTP active), then signs out until verified
    if (authMode === 'signup') {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      await cred.user.updateProfile({ displayName: name });
      await cred.user.sendEmailVerification();

      const emailOtp = generateSixDigitOtp();
      const emailOtpSent = await sendRealEmailOtpIfConfigured(email, name, emailOtp);

      const userProfile = {
        uid: cred.user.uid,
        name,
        email,
        countryCode,
        phone: phoneDigits,
        fullPhone: `${countryCode} ${phoneDigits}`,
        emailVerified: false,
        phoneVerified: false,
        city: '',
        address: ''
      };

      await db.collection('users').doc(cred.user.uid).set({
        ...userProfile,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      // Sign out immediately so unverified account CANNOT access logged-in state
      await auth.signOut();

      await openVerifyGate({
        ...userProfile,
        password,
        generatedEmailOtp: emailOtp,
        emailOtpSent
      });
      showToast('Verification sent to Gmail! Check your inbox.');
      return;
    }

    // 3. LOGIN -> Strictly checks if Email OR Phone SMS is verified!
    const cred = await auth.signInWithEmailAndPassword(email, password);
    await cred.user.reload();

    const docSnap = await db.collection('users').doc(cred.user.uid).get();
    const extra = docSnap.exists ? docSnap.data() : {};
    const isVerifiedInAccount = Boolean(cred.user.emailVerified || extra.phoneVerified);

    if (!isVerifiedInAccount) {
      // Send fresh verification link to Gmail & sign out immediately
      try {
        await cred.user.sendEmailVerification();
      } catch (e) {}
      const emailOtp = generateSixDigitOtp();
      const emailOtpSent = await sendRealEmailOtpIfConfigured(email, extra.name || '', emailOtp);
      await auth.signOut();

      await openVerifyGate(
        {
          uid: cred.user.uid,
          name: extra.name || cred.user.displayName || email.split('@')[0],
          email,
          password,
          countryCode: extra.countryCode || '+91',
          phone: extra.phone || '',
          generatedEmailOtp: emailOtp,
          emailOtpSent
        },
        'Login blocked: Your account is not verified yet. Please verify via Gmail or Phone SMS below.'
      );
      return;
    }

    const verifiedUser = {
      uid: cred.user.uid,
      name: extra.name || cred.user.displayName || email.split('@')[0],
      email: cred.user.email || email,
      countryCode: extra.countryCode || '+91',
      phone: extra.phone || '',
      emailVerified: Boolean(cred.user.emailVerified),
      phoneVerified: Boolean(extra.phoneVerified),
      city: extra.city || '',
      address: extra.address || ''
    };

    if (cred.user.emailVerified && !extra.emailVerified) {
      await db.collection('users').doc(cred.user.uid).set({ emailVerified: true }, { merge: true });
    }

    if (isExpressOnline) {
      try {
        await expressRequest(`/api/users/${encodeURIComponent(verifiedUser.uid)}`, {
          method: 'PUT',
          body: JSON.stringify(verifiedUser)
        });
      } catch (err) {}
    }

    completeVerifiedLogin(verifiedUser, '✓ Verified account! Welcome back.');
  } catch (err) {
    authMsg.textContent = getFriendlyAuthError(err);
  }
});

// ==================== CHANNEL A: GMAIL VERIFICATION ACTIONS ====================
document.getElementById('checkEmailVerifiedBtn').addEventListener('click', async () => {
  verifyGateMsg.textContent = '';
  if (!pendingAccount || !pendingAccount.email || !pendingAccount.password) return;

  try {
    const cred = await auth.signInWithEmailAndPassword(pendingAccount.email, pendingAccount.password);
    await cred.user.reload();

    if (!cred.user.emailVerified) {
      await auth.signOut();
      verifyGateMsg.textContent = 'Not verified yet: Please open Gmail (Inbox or Spam), click the verification link, and then press this button again.';
      return;
    }

    const verifiedUser = {
      uid: cred.user.uid,
      name: pendingAccount.name || cred.user.displayName || pendingAccount.email.split('@')[0],
      email: pendingAccount.email,
      countryCode: pendingAccount.countryCode || '+91',
      phone: pendingAccount.phone || '',
      emailVerified: true,
      phoneVerified: false,
      city: '',
      address: ''
    };

    await db.collection('users').doc(cred.user.uid).set({ ...verifiedUser, emailVerified: true }, { merge: true });
    completeVerifiedLogin(verifiedUser, '✓ Gmail verified! Logged in successfully.');
  } catch (err) {
    verifyGateMsg.textContent = getFriendlyAuthError(err);
  }
});

document.getElementById('confirmEmailOtpBtn').addEventListener('click', async () => {
  verifyGateMsg.textContent = '';
  if (!pendingAccount || !pendingAccount.generatedEmailOtp) return;

  const entered = emailOtpCodeInput.value.trim();
  if (entered.length !== 6) {
    verifyGateMsg.textContent = 'Please enter the 6-digit OTP from your Gmail.';
    return;
  }

  if (entered !== pendingAccount.generatedEmailOtp) {
    verifyGateMsg.textContent = 'Incorrect 6-digit OTP. Please check the email in your Gmail inbox.';
    return;
  }

  try {
    const cred = await auth.signInWithEmailAndPassword(pendingAccount.email, pendingAccount.password);
    const verifiedUser = {
      uid: cred.user.uid,
      name: pendingAccount.name || cred.user.displayName || pendingAccount.email.split('@')[0],
      email: pendingAccount.email,
      countryCode: pendingAccount.countryCode || '+91',
      phone: pendingAccount.phone || '',
      emailVerified: true,
      phoneVerified: false,
      city: '',
      address: ''
    };
    await db.collection('users').doc(cred.user.uid).set({ ...verifiedUser, emailVerified: true }, { merge: true });
    completeVerifiedLogin(verifiedUser, '✓ Gmail OTP verified! Logged in successfully.');
  } catch (err) {
    verifyGateMsg.textContent = getFriendlyAuthError(err);
  }
});

document.getElementById('resendEmailLinkBtn').addEventListener('click', async () => {
  verifyGateMsg.textContent = '';
  if (!pendingAccount || !pendingAccount.email || !pendingAccount.password) return;

  try {
    const cred = await auth.signInWithEmailAndPassword(pendingAccount.email, pendingAccount.password);
    await cred.user.sendEmailVerification();
    if (pendingAccount.emailOtpSent) {
      const newOtp = generateSixDigitOtp();
      pendingAccount.generatedEmailOtp = newOtp;
      await sendRealEmailOtpIfConfigured(pendingAccount.email, pendingAccount.name, newOtp);
    }
    await auth.signOut();
    showToast(`Verification resent to ${pendingAccount.email}`);
  } catch (err) {
    verifyGateMsg.textContent = getFriendlyAuthError(err);
  }
});

// ==================== CHANNEL B: REAL PHONE SMS OTP VERIFICATION ====================
async function dispatchRealPhoneSmsOtp() {
  verifyGateMsg.textContent = '';
  if (!pendingAccount) return;

  const code = gateCountryCode.value;
  const rawDigits = gatePhoneInput.value.trim();
  const check = validatePhoneNumber(code, rawDigits);

  if (!check.valid) {
    verifyGateMsg.textContent = check.message;
    return;
  }

  try {
    if (!gateRecaptchaVerifier) {
      gateRecaptchaVerifier = new firebase.auth.RecaptchaVerifier('gateRecaptchaContainer', { size: 'invisible' });
    }

    gateSmsConfirmResult = await auth.signInWithPhoneNumber(check.e164, gateRecaptchaVerifier);
    pendingAccount.countryCode = code;
    pendingAccount.phone = check.digits;

    smsOtpEntryWrap.classList.remove('hidden');
    smsOtpCodeInput.value = '';
    smsOtpCodeInput.focus();
    startSmsCountdown(120);
    showToast(`Real SMS OTP sent to ${check.formatted}!`);
  } catch (err) {
    verifyGateMsg.textContent = getFriendlyAuthError(err);
  }
}

document.getElementById('sendSmsOtpBtn').addEventListener('click', dispatchRealPhoneSmsOtp);
document.getElementById('resendSmsOtpBtn').addEventListener('click', dispatchRealPhoneSmsOtp);

document.getElementById('confirmSmsOtpBtn').addEventListener('click', async () => {
  verifyGateMsg.textContent = '';
  if (!pendingAccount || !gateSmsConfirmResult) return;

  const code = smsOtpCodeInput.value.trim();
  if (code.length !== 6) {
    verifyGateMsg.textContent = 'Please enter the 6-digit OTP received via SMS on your phone.';
    return;
  }

  try {
    await gateSmsConfirmResult.confirm(code);
    gateSmsConfirmResult = null;
    // Sign out temporary phone session and log into the customer's main account with phoneVerified = true
    await auth.signOut();

    const cred = await auth.signInWithEmailAndPassword(pendingAccount.email, pendingAccount.password);
    const verifiedUser = {
      uid: cred.user.uid,
      name: pendingAccount.name || cred.user.displayName || pendingAccount.email.split('@')[0],
      email: pendingAccount.email,
      countryCode: pendingAccount.countryCode || '+91',
      phone: pendingAccount.phone,
      fullPhone: `${pendingAccount.countryCode || '+91'} ${pendingAccount.phone}`,
      emailVerified: Boolean(cred.user.emailVerified),
      phoneVerified: true,
      city: '',
      address: ''
    };

    await db.collection('users').doc(cred.user.uid).set(verifiedUser, { merge: true });
    if (isExpressOnline) {
      try {
        await expressRequest(`/api/users/${encodeURIComponent(verifiedUser.uid)}`, {
          method: 'PUT',
          body: JSON.stringify(verifiedUser)
        });
      } catch (err) {}
    }

    completeVerifiedLogin(verifiedUser, '✓ Phone SMS OTP verified! Logged in successfully.');
  } catch (err) {
    verifyGateMsg.textContent = getFriendlyAuthError(err);
  }
});

// ==================== CHECKOUT (COD VS UPI), ORDERS, DELIVERY & CANCELLATION ====================
const payMethodInput = document.getElementById('payMethod');
const payModeGrid = document.getElementById('payModeGrid');
const selectedPayBanner = document.getElementById('selectedPayBanner');
const upiPayBox = document.getElementById('upiPayBox');
const upiIdInput = document.getElementById('upiIdInput');
const upiConfirmCheck = document.getElementById('upiConfirmCheck');
const placeOrderSubmitBtn = document.getElementById('placeOrderSubmitBtn');
const checkoutMsg = document.getElementById('checkoutMsg');

function selectPaymentMethod(method) {
  payMethodInput.value = method;
  checkoutMsg.textContent = '';
  const totalFormatted = `₹${getCartTotal().toLocaleString('en-IN')}`;

  document.querySelectorAll('[data-pay-choice]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.payChoice === method);
  });

  if (method === 'UPI') {
    upiPayBox.classList.remove('hidden');
    document.getElementById('upiAmountText').textContent = totalFormatted;
    selectedPayBanner.className = 'selected-pay-banner upi-mode';
    selectedPayBanner.innerHTML = `<span>📱 Mode: <strong>UPI Instant Payment</strong> — Enter your UPI ID below to pay ${totalFormatted}</span>`;
    placeOrderSubmitBtn.textContent = `Verify & Pay ${totalFormatted} via UPI`;
  } else {
    upiPayBox.classList.add('hidden');
    selectedPayBanner.className = 'selected-pay-banner cod-mode';
    selectedPayBanner.innerHTML = `<span>💵 Mode: <strong>Cash on Delivery (COD)</strong> — Pay ${totalFormatted} at doorstep</span>`;
    placeOrderSubmitBtn.textContent = `Place COD Order (${totalFormatted})`;
  }
}

payModeGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-pay-choice]');
  if (!card) return;
  selectPaymentMethod(card.dataset.payChoice);
});

document.getElementById('copyUpiBtn').addEventListener('click', () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText('vastustore@upi').catch(() => {});
  }
  showToast('Merchant UPI ID (vastustore@upi) copied!');
});

function openCheckout() {
  if (!cart.length) {
    showToast('Your cart is empty');
    return;
  }
  closeModal('cartModal');
  if (!currentUser || (!currentUser.emailVerified && !currentUser.phoneVerified)) {
    pendingCheckout = true;
    authNotice.textContent = 'Please verify & login with Gmail or Phone SMS to place your order.';
    authNotice.classList.remove('hidden');
    setAuthMode('login');
    openModal('authModal');
    return;
  }

  checkoutMsg.textContent = '';
  upiIdInput.value = '';
  upiConfirmCheck.checked = false;

  document.getElementById('shipName').value = currentUser.name || '';
  document.getElementById('shipCountryCode').value = currentUser.countryCode || '+91';
  document.getElementById('shipPhone').value = currentUser.phone || '';
  document.getElementById('shipAddress').value = currentUser.address || '';

  const totalFormatted = `₹${getCartTotal().toLocaleString('en-IN')}`;
  checkoutTotal.textContent = totalFormatted;
  selectPaymentMethod('Cash on Delivery');
  openModal('checkoutModal');
}

document.getElementById('checkoutBtn').addEventListener('click', openCheckout);

document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  checkoutMsg.textContent = '';
  if (!currentUser || !cart.length) return;

  const receiverName = document.getElementById('shipName').value.trim();
  const countryCode = document.getElementById('shipCountryCode').value;
  const rawPhone = document.getElementById('shipPhone').value.trim();
  const address = document.getElementById('shipAddress').value.trim();
  const chosenMethod = payMethodInput.value;

  if (!isValidFullName(receiverName)) {
    checkoutMsg.textContent = 'Please enter a valid receiver name.';
    return;
  }

  const phoneCheck = validatePhoneNumber(countryCode, rawPhone);
  if (!phoneCheck.valid) {
    checkoutMsg.textContent = phoneCheck.message;
    return;
  }

  if (address.length < 10) {
    checkoutMsg.textContent = 'Please enter a complete delivery address with street, city, and pincode.';
    return;
  }

  let upiId = '';
  let upiTxnId = '';
  let paymentLabel = 'Cash on Delivery (COD)';
  let paymentStatus = 'Pay on Delivery';

  if (chosenMethod === 'UPI') {
    upiId = upiIdInput.value.trim().toLowerCase();
    if (!isValidUpiId(upiId)) {
      checkoutMsg.textContent = 'Please enter a valid UPI ID (e.g., name@okicici or 9876543210@ybl) before placing a UPI order.';
      upiIdInput.focus();
      return;
    }
    if (!upiConfirmCheck.checked) {
      checkoutMsg.textContent = 'Please tick the UPI payment confirmation checkbox to complete payment.';
      return;
    }
    upiTxnId = 'UPI' + Date.now().toString().slice(-8);
    paymentLabel = 'UPI';
    paymentStatus = 'Paid via UPI';
  }

  const orderData = {
    orderCode: 'VS' + Date.now().toString().slice(-6),
    userId: currentUser.uid,
    userEmail: currentUser.email || '',
    receiverName,
    countryCode,
    phone: phoneCheck.digits,
    fullPhone: phoneCheck.formatted,
    address,
    paymentMethod: paymentLabel,
    paymentStatus,
    upiId,
    upiTxnId,
    total: getCartTotal(),
    status: 'Confirmed',
    createdAtText: new Date().toLocaleString('en-IN'),
    items: cart.map((c) => {
      const p = PRODUCTS.find((prod) => prod.id === c.id);
      return { id: c.id, name: p.name, price: p.price, qty: c.qty };
    })
  };

  try {
    let firestoreDocId = null;
    if (isFirebaseReady && db) {
      const ref = await db.collection('orders').add({
        ...orderData,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      firestoreDocId = ref.id;
    }

    if (isExpressOnline) {
      try {
        await expressRequest('/api/orders', {
          method: 'POST',
          body: JSON.stringify({ id: orderData.orderCode, ...orderData })
        });
      } catch (err) {}
    }

    const orders = safeGet('vastu_orders', []);
    orders.unshift({ id: orderData.orderCode, firestoreId: firestoreDocId, ...orderData });
    safeSet('vastu_orders', orders);

    cart = [];
    saveCart();
    updateUserNavbar();
    closeModal('checkoutModal');
    e.target.reset();
    showToast(
      chosenMethod === 'UPI'
        ? `UPI Payment (${upiTxnId}) verified! Order #${orderData.orderCode} confirmed.`
        : `COD Order #${orderData.orderCode} confirmed! Pay on delivery.`
    );
  } catch (err) {
    checkoutMsg.textContent = 'Could not place order. Please try again.';
  }
});

async function updateOrderStatus(orderId, newStatus, firestoreId = '') {
  const orders = safeGet('vastu_orders', []);
  const idx = orders.findIndex((o) => o.id === orderId || o.orderCode === orderId);
  if (idx !== -1) {
    orders[idx].status = newStatus;
    orders[idx].updatedAtText = new Date().toLocaleString('en-IN');
    safeSet('vastu_orders', orders);
  }

  if (isFirebaseReady && db) {
    try {
      if (firestoreId) {
        await db.collection('orders').doc(firestoreId).update({ status: newStatus });
      } else {
        const snap = await db.collection('orders').where('orderCode', '==', orderId).get();
        snap.forEach((doc) => doc.ref.update({ status: newStatus }));
      }
    } catch (err) {}
  }

  if (isExpressOnline) {
    try {
      await expressRequest(`/api/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      });
    } catch (err) {}
  }

  if (activeView === 'product' && activeProductId) {
    renderReviewGate(activeProductId);
  }

  if (activeView === 'profile') populateProfilePage();
  showToast(newStatus === 'Delivered' ? 'Order marked Delivered! Reviews unlocked.' : 'Order cancelled');
  openOrdersModal();
}

ordersList.addEventListener('click', (e) => {
  const deliverBtn = e.target.closest('[data-deliver-order]');
  if (deliverBtn) {
    updateOrderStatus(deliverBtn.dataset.deliverOrder, 'Delivered', deliverBtn.dataset.firestoreId || '');
    return;
  }

  const cancelBtn = e.target.closest('[data-cancel-order]');
  if (cancelBtn) {
    const ok = window.confirm('Kya aap sach me is order ko cancel karna chahte hain?');
    if (!ok) return;
    updateOrderStatus(cancelBtn.dataset.cancelOrder, 'Cancelled', cancelBtn.dataset.firestoreId || '');
  }
});

async function openOrdersModal() {
  if (!currentUser) {
    authNotice.textContent = 'Please login to view your orders.';
    authNotice.classList.remove('hidden');
    openModal('authModal');
    return;
  }

  ordersList.innerHTML = '<p style="color:var(--muted);">Loading orders...</p>';
  openModal('ordersModal');

  let userOrders = [];
  if (isFirebaseReady && db) {
    try {
      const snap = await db.collection('orders').where('userId', '==', currentUser.uid).get();
      userOrders = snap.docs.map((doc) => {
        const d = doc.data();
        return {
          id: d.orderCode || doc.id.slice(0, 8).toUpperCase(),
          firestoreId: doc.id,
          ...d
        };
      });
      const localOrders = safeGet('vastu_orders', []);
      userOrders.forEach((uo) => {
        const idx = localOrders.findIndex((lo) => lo.id === uo.id);
        if (idx !== -1) localOrders[idx] = { ...localOrders[idx], ...uo };
        else localOrders.unshift(uo);
      });
      safeSet('vastu_orders', localOrders);
    } catch (e) {
      userOrders = safeGet('vastu_orders', []).filter((o) => String(o.userId) === String(currentUser.uid));
    }
  } else {
    userOrders = safeGet('vastu_orders', []).filter((o) => String(o.userId) === String(currentUser.uid));
  }

  if (!userOrders.length) {
    ordersList.innerHTML = '<p style="color:var(--muted);">You have not placed any orders yet.</p>';
    return;
  }

  ordersList.innerHTML = userOrders
    .map((o) => {
      const isCancelled = o.status === 'Cancelled';
      const isDelivered = o.status === 'Delivered';
      const statusClass = isCancelled ? 'cancelled' : isDelivered ? 'delivered' : '';
      const displayPhone = o.fullPhone || (o.phone ? `${o.countryCode || '+91'} ${o.phone}` : '');

      let actionHtml = '';
      if (isCancelled) {
        actionHtml = '<span style="font-size:0.8rem;color:var(--danger);font-weight:600;">Cancelled by Customer</span>';
      } else if (isDelivered) {
        actionHtml = '<span style="font-size:0.8rem;color:var(--green);font-weight:700;">✓ Delivered • Eligible for Review</span>';
      } else {
        actionHtml = `
          <div class="order-action-group">
            <button type="button" class="deliver-order-btn" data-deliver-order="${o.id}" data-firestore-id="${o.firestoreId || ''}">✓ Confirm Delivery</button>
            <button type="button" class="cancel-order-btn" data-cancel-order="${o.id}" data-firestore-id="${o.firestoreId || ''}">Cancel Order</button>
          </div>
        `;
      }

      return `
        <div class="order-card">
          <div class="order-head">
            <span>Order #${o.id} • ${o.createdAtText || ''}</span>
            <span class="order-status ${statusClass}">${o.status}</span>
          </div>
          <p style="font-size:0.9rem;margin-bottom:6px;font-weight:600;">
            ${o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}
          </p>
          <p style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">
            Deliver to: ${o.receiverName || ''} (${displayPhone}) • ${o.address || ''}
          </p>
          <div style="margin-bottom:4px;">
            ${formatOrderPaymentBadge(o)}
          </div>
          <div class="order-foot-row">
            <span style="font-size:0.88rem;color:var(--muted);">
              Total Amount: <strong style="color:var(--text);">₹${o.total.toLocaleString('en-IN')}</strong>
            </span>
            ${actionHtml}
          </div>
        </div>
      `;
    })
    .join('');
}

// ==================== CONTACT FORM ====================
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const cName = document.getElementById('contactName').value.trim();
  const cEmail = document.getElementById('contactEmail').value.trim().toLowerCase();
  const cSubject = document.getElementById('contactSubject').value.trim();
  const cMessage = document.getElementById('contactMessage').value.trim();

  if (!isValidEmail(cEmail)) {
    showToast('Please enter a valid email address.');
    return;
  }

  const inquiry = {
    name: cName,
    email: cEmail,
    subject: cSubject,
    message: cMessage,
    createdAtText: new Date().toLocaleString('en-IN')
  };

  if (isFirebaseReady && db) {
    try {
      await db.collection('inquiries').add({
        ...inquiry,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (err) {}
  }

  if (isExpressOnline) {
    try {
      await expressRequest('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(inquiry)
      });
    } catch (err) {}
  }

  const savedInquiries = safeGet('vastu_inquiries', []);
  savedInquiries.unshift(inquiry);
  safeSet('vastu_inquiries', savedInquiries);

  e.target.reset();
  document.getElementById('contactSuccess').classList.remove('hidden');
  showToast('Message sent!');
});

// ==================== INITIALIZE APP WITH STRICT VERIFICATION GUARD ====================
if (isFirebaseReady && auth) {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      let extra = {};
      try {
        const docSnap = await db.collection('users').doc(user.uid).get();
        if (docSnap.exists) extra = docSnap.data();
      } catch (e) {}

      const isVerified = Boolean(user.emailVerified || user.phoneNumber || extra.phoneVerified);
      if (!isVerified) {
        currentUser = null;
        localStorage.removeItem('vastu_user');
        updateUserNavbar();
        return;
      }

      currentUser = {
        uid: user.uid,
        name: extra.name || user.displayName || (user.email ? user.email.split('@')[0] : 'User'),
        email: user.email || extra.email || '',
        countryCode: extra.countryCode || '+91',
        phone: extra.phone || '',
        emailVerified: Boolean(user.emailVerified),
        phoneVerified: Boolean(user.phoneNumber || extra.phoneVerified),
        city: extra.city || '',
        address: extra.address || ''
      };
      safeSet('vastu_user', currentUser);
    } else {
      currentUser = null;
      localStorage.removeItem('vastu_user');
    }
    updateUserNavbar();
    if (activeView === 'product' && activeProductId) {
      renderReviewGate(activeProductId);
    }
  });
} else {
  if (currentUser && !currentUser.emailVerified && !currentUser.phoneVerified) {
    currentUser = null;
    localStorage.removeItem('vastu_user');
  }
  updateUserNavbar();
}

updateCartUI();
updateWishlistUI();
renderFeatured();

async function initStackStatus() {
  const badge = document.getElementById('stackStatusBadge');
  try {
    const res = await expressRequest('/api/health');
    if (res && res.status === 'ok') {
      isExpressOnline = true;
    }
  } catch (e) {
    isExpressOnline = false;
  }

  if (!badge) return;
  if (isExpressOnline && isFirebaseReady) {
    badge.textContent = '● Express.js + Firebase Cloud Connected';
    badge.classList.add('online');
  } else if (isExpressOnline) {
    badge.textContent = '● Node.js / Express.js Backend Connected';
    badge.classList.add('online');
  } else if (isFirebaseReady) {
    badge.textContent = '● Firebase Auth & Firestore Connected';
    badge.classList.add('online');
  } else {
    badge.textContent = '○ Add Firebase Keys or Start Express Server';
  }
}

initStackStatus();
