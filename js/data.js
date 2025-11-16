// data.js - Centralized Product Database
// Complete product catalog - easily connects to backend

const PRODUCTS = {
  mens: [
    { id: 'M001', name: 'Premium Cotton T-Shirt', category: 'mens', price: 499, image: 'image/m1.jpg', description: 'Comfortable breathable cotton t-shirt. Perfect everyday wear.', rating: 4.5, reviews: 234, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Navy', 'Grey'], material: '100% Cotton', delivery: 'Free | 2-3 Days', recommended: true, stock: 150 },
    { id: 'M002', name: 'Slim Fit T-Shirt', category: 'mens', price: 1299, image: 'image/m2.jpg', description: 'Premium denim with perfect stretch. Fade-resistant finish.', rating: 4.7, reviews: 456, sizes: ['28', '30', '32', '34', '36', '38'], colors: ['Indigo', 'Black', 'Light Blue'], material: '98% Cotton, 2% Spandex', delivery: 'Free | 2-3 Days', recommended: true, stock: 200 },
    { id: 'M003', name: 'Oxford Casual Shirt', category: 'mens', price: 899, image: 'image/men6.jpg', description: 'Premium oxford cloth for casual/semi-formal wear.', rating: 4.4, reviews: 189, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Blue', 'Cream', 'Maroon'], material: '100% Cotton Oxford', delivery: 'Free | 2-3 Days', stock: 120 },
    { id: 'M004', name: 'Leather Varsity Jacket', category: 'mens', price: 4999, image: 'image/men4.jpg', description: 'Stylish genuine leather jacket for modern streetwear.', rating: 4.6, reviews: 312, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Brown'], material: 'Genuine Leather', delivery: 'Free | 3-4 Days', recommended: true, stock: 45 },
    { id: 'M005', name: 'Cargo Shorts', category: 'mens', price: 799, image: 'image/short.jpg', description: 'Lightweight with multiple utility pockets.', rating: 4.2, reviews: 145, sizes: ['28', '30', '32', '34', '36'], colors: ['Khaki', 'Black', 'Olive'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 98 },
    { id: 'M006', name: 'Hoodie Sweatshirt', category: 'mens', price: 1199, image: 'image/sweatshirt.jpg', description: 'Cozy hoodie with kangaroo pocket and drawstring hood.', rating: 4.7, reviews: 378, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Grey', 'Navy', 'Brown'], material: 'Cotton Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 160 },
    { id: 'M007', name: 'Formal Blazer', category: 'mens', price: 3499, image: 'image/formalblazer.jpg', description: 'Professional formal blazer for office or events.', rating: 4.8, reviews: 267, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Grey'], material: 'Wool Blend', delivery: 'Free | 3-4 Days', stock: 65 },
    { id: 'M008', name: 'Running Shorts', category: 'mens', price: 599, image: 'image/running short.jpg', description: 'Lightweight with moisture-wicking technology.', rating: 4.3, reviews: 198, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Blue', 'Grey'], material: 'Polyester Blend', delivery: 'Free | 2-3 Days', stock: 140 },
    { id: 'M009', name: 'Polo Shirt', category: 'mens', price: 749, image: 'image/poloshirt.jpg', description: 'Classic polo with collar. Smart casual perfect.', rating: 4.5, reviews: 224, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black', 'Red', 'Navy'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 175 },
    { id: 'M010', name: 'Chinos Trousers', category: 'mens', price: 1099, image: 'image/menchinos.jpg', description: 'Comfortable for casual and semi-formal wear.', rating: 4.6, reviews: 289, sizes: ['28', '30', '32', '34', '36', '38'], colors: ['Beige', 'Khaki', 'Navy', 'Black'], material: '100% Cotton', delivery: 'Free | 2-3 Days', recommended: true, stock: 130 },
    { id: 'M011', name: 'Striped Button-Up Shirt', category: 'mens', price: 649, image: 'image/crew.jpg', description: 'Classic striped shirt for professional and casual settings.', rating: 4.4, reviews: 167, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Blue Stripe', 'Red Stripe', 'Navy Stripe'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 145 },
    { id: 'M012', name: 'V-Neck Sweater', category: 'mens', price: 1399, image: 'image/vneck.jpg', description: 'Elegant V-neck sweater perfect for layering.', rating: 4.5, reviews: 203, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Charcoal', 'Navy', 'Cream', 'Burgundy'], material: 'Wool Blend', delivery: 'Free | 2-3 Days', stock: 88 },
    { id: 'M013', name: 'Slim Fit Blazer', category: 'mens', price: 2999, image: 'image/slimfit.jpg', description: 'Modern slim-fit blazer for contemporary look.', rating: 4.7, reviews: 245, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Charcoal', 'Navy'], material: 'Polyester Blend', delivery: 'Free | 3-4 Days', stock: 72 },
    { id: 'M014', name: 'Athletic Tank Top', category: 'mens', price: 399, image: 'image/tank.jpg', description: 'Breathable tank top for gym and casual wear.', rating: 4.3, reviews: 156, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Grey', 'Blue'], material: 'Polyester', delivery: 'Free | 2-3 Days', stock: 220 },
    { id: 'M015', name: 'Corduroy Jacket', category: 'mens', price: 2299, image: 'image/jacket.jpg', description: 'Vintage corduroy jacket with classic appeal.', rating: 4.6, reviews: 178, sizes: ['S', 'M', 'L', 'XL'], colors: ['Brown', 'Olive', 'Black'], material: '100% Corduroy', delivery: 'Free | 2-3 Days', stock: 65 },
    { id: 'M016', name: 'Linen Casual Shirt', category: 'mens', price: 799, image: 'image/linenshirt.jpg', description: 'Light and breathable linen for summer wear.', rating: 4.4, reviews: 142, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Beige', 'Light Blue'], material: '100% Linen', delivery: 'Free | 2-3 Days', stock: 110 },
    { id: 'M017', name: 'Slim Fit Black Jeans', category: 'mens', price: 1199, image: 'image/slimfit.jpg', description: 'Modern slim black jeans with perfect fit.', rating: 4.6, reviews: 298, sizes: ['28', '30', '32', '34', '36', '38'], colors: ['Black'], material: '98% Cotton, 2% Spandex', delivery: 'Free | 2-3 Days', recommended: true, stock: 185 },
    { id: 'M018', name: 'Crew Neck Sweatshirt', category: 'mens', price: 899, image: 'image/crew.jpg', description: 'Comfortable crew neck for everyday comfort.', rating: 4.5, reviews: 211, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Navy', 'Grey'], material: 'Cotton Blend', delivery: 'Free | 2-3 Days', stock: 155 },
  { id: 'M019', name: 'Printed Graphic T-Shirt', category: 'mens', price: 549, image: 'https://images.pexels.com/photos/9741907/pexels-photo-9741907.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop', description: 'Trendy graphic printed tee for casual style.', rating: 4.3, reviews: 189, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'White'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 200 },
  { id: 'M020', name: 'Twill Shorts', category: 'mens', price: 699, image: 'image/men10.jpg', description: 'Durable twill shorts for outdoor adventures.', rating: 4.4, reviews: 167, sizes: ['28', '30', '32', '34', '36'], colors: ['Khaki', 'Black', 'Navy', 'Grey'], material: '100% Twill', delivery: 'Free | 2-3 Days', stock: 135 },
  { id: 'M021', name: 'Henley Shirt', category: 'mens', price: 599, image: 'image/men11.jpg', description: 'Classic henley with button placket.', rating: 4.5, reviews: 198, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black', 'Navy', 'Red'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 168 },
  { id: 'M022', name: 'Windbreaker Jacket', category: 'mens', price: 1899, image: 'image/men12.jpg', description: 'Lightweight waterproof windbreaker for active use.', rating: 4.7, reviews: 224, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Blue', 'Grey', 'Red'], material: 'Nylon', delivery: 'Free | 2-3 Days', recommended: true, stock: 98 },
  { id: 'M023', name: 'Thermal Underwear', category: 'mens', price: 749, image: 'image/men13.jpg', description: 'Warm thermal wear for winter comfort.', rating: 4.6, reviews: 156, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Navy'], material: 'Thermal Cotton', delivery: 'Free | 2-3 Days', stock: 125 },
  { id: 'M024', name: 'Flannel Shirt', category: 'mens', price: 899, image: 'image/men14.jpg', description: 'Classic flannel shirt for outdoor style.', rating: 4.4, reviews: 178, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Red Check', 'Blue Check', 'Green Check'], material: '100% Flannel', delivery: 'Free | 2-3 Days', stock: 112 },
  { id: 'M025', name: 'Rugby Polo', category: 'mens', price: 849, image: 'image/men15.jpg', description: 'Sporty rugby polo with striped design.', rating: 4.5, reviews: 203, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White/Blue', 'Red/Black', 'Green/White'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 145 },
  { id: 'M026', name: 'Slim Fit Trousers', category: 'mens', price: 1299, image: 'image/men16.jpg', description: 'Professional slim fit trousers for office.', rating: 4.6, reviews: 245, sizes: ['28', '30', '32', '34', '36', '38', '40'], colors: ['Black', 'Navy', 'Grey', 'Charcoal'], material: '97% Polyester, 3% Spandex', delivery: 'Free | 2-3 Days', stock: 118 },
  { id: 'M027', name: 'Denim Shirt', category: 'mens', price: 1099, image: 'image/denim3.jpg', description: 'Classic denim shirt for versatile styling.', rating: 4.5, reviews: 167, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Light Wash', 'Dark Wash', 'Indigo'], material: '100% Denim', delivery: 'Free | 2-3 Days', stock: 94 },
  { id: 'M028', name: 'Quilted Gilet', category: 'mens', price: 1699, image: 'image/men18.jpg', description: 'Lightweight quilted gilet for layering.', rating: 4.7, reviews: 189, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'Grey'], material: 'Polyester', delivery: 'Free | 2-3 Days', stock: 102 },
  { id: 'M029', name: 'Jogger Pants', category: 'mens', price: 899, image: 'image/men19.jpg', description: 'Comfortable joggers for casual athletic wear.', rating: 4.4, reviews: 234, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Grey', 'Navy', 'Olive'], material: 'Cotton Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 156 },
  { id: 'M030', name: 'Beach Shirt', category: 'mens', price: 749, image: 'image/men20.jpg', description: 'Lightweight shirt perfect for beach trips.', rating: 4.3, reviews: 145, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Floral', 'Tropical', 'Stripe'], material: '100% Rayon', delivery: 'Free | 2-3 Days', stock: 128 },
  { id: 'M031', name: 'Cotton Undershirt', category: 'mens', price: 399, image: 'image/g_tshirt.jpg', description: 'Basic white undershirt for layering.', rating: 4.2, reviews: 178, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 280 },
  { id: 'M032', name: 'Suede Jacket', category: 'mens', price: 5499, image: 'image/men21.jpg', description: 'Premium suede jacket for luxury appeal.', rating: 4.8, reviews: 267, sizes: ['S', 'M', 'L', 'XL'], colors: ['Brown', 'Black', 'Tan'], material: '100% Suede', delivery: 'Free | 3-4 Days', recommended: true, stock: 38 },
  { id: 'M033', name: 'Casual Cardigan', category: 'mens', price: 1299, image: 'image/men3.jpg', description: 'Versatile cardigan for layering and style.', rating: 4.5, reviews: 198, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'Cream', 'Grey'], material: 'Knit Cotton', delivery: 'Free | 2-3 Days', stock: 112 },
  { id: 'M034', name: 'Work Pants', category: 'mens', price: 999, image: 'image/p-chinos.jpg', description: 'Durable pants for construction and outdoor work.', rating: 4.4, reviews: 223, sizes: ['28', '30', '32', '34', '36', '38', '40'], colors: ['Navy', 'Black', 'Khaki'], material: '100% Cotton Canvas', delivery: 'Free | 2-3 Days', stock: 145 },
  { id: 'M035', name: 'Sleeveless Vest', category: 'mens', price: 649, image: 'image/men5.jpg', description: 'Sleek sleeveless vest for modern look.', rating: 4.5, reviews: 167, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'Grey'], material: 'Polyester Blend', delivery: 'Free | 2-3 Days', stock: 135 },
  { id: 'M036', name: 'Long Sleeve Base Layer', category: 'mens', price: 599, image: 'image/men6.jpg', description: 'Performance base layer for sports.', rating: 4.6, reviews: 189, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Grey'], material: 'Polyester', delivery: 'Free | 2-3 Days', stock: 178 },
  { id: 'M037', name: 'Casual Pants', category: 'mens', price: 899, image: 'image/denim2.jpg', description: 'Relaxed fit casual pants for everyday comfort.', rating: 4.4, reviews: 212, sizes: ['28', '30', '32', '34', '36', '38', '40'], colors: ['Beige', 'Khaki', 'Grey', 'Black'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 167 },
  { id: 'M038', name: 'Satin Shirt', category: 'mens', price: 1199, image: 'image/shirt.webp', description: 'Elegant satin shirt for special occasions.', rating: 4.7, reviews: 145, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Burgundy'], material: '100% Satin', delivery: 'Free | 2-3 Days', stock: 82 },
  { id: 'M039', name: 'Combat Shorts', category: 'mens', price: 849, image: 'image/p-s.jpg', description: 'Rugged combat shorts with utility pockets.', rating: 4.5, reviews: 198, sizes: ['28', '30', '32', '34', '36'], colors: ['Khaki', 'Black', 'Navy'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 145 },
  { id: 'M040', name: 'Mock Neck Long Sleeve', category: 'mens', price: 649, image: 'image/p-t.jpg', description: 'Stylish mock neck for layering and warmth.', rating: 4.4, reviews: 167, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'Grey', 'Red'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 134 },
  { id: 'M041', name: 'Wool Coat', category: 'mens', price: 4299, image: 'image/men7.jpg', description: 'Premium wool coat for winter elegance.', rating: 4.8, reviews: 234, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Charcoal', 'Camel'], material: '80% Wool, 20% Polyester', delivery: 'Free | 3-4 Days', recommended: true, stock: 58 },
  { id: 'M042', name: 'Graphic Hoodie', category: 'mens', price: 1299, image: 'image/men8.jpg', description: 'Cool graphic print hoodie for street style.', rating: 4.6, reviews: 213, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Grey', 'Navy'], material: 'Cotton Blend', delivery: 'Free | 2-3 Days', stock: 156 },
  { id: 'M043', name: 'Vertical Striped Shirt', category: 'mens', price: 749, image: 'image/men9.jpg', description: 'Classic vertical stripe shirt for style.', rating: 4.5, reviews: 178, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Blue/White', 'Black/White'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 145 },
  { id: 'M044', name: 'Athletic Leggings', category: 'mens', price: 799, image: 'image/men10.jpg', description: 'Comfortable athletic leggings with pockets.', rating: 4.6, reviews: 189, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'Grey'], material: 'Polyester Blend', delivery: 'Free | 2-3 Days', stock: 167 },
  { id: 'M045', name: 'Linen Shorts', category: 'mens', price: 799, image: 'image/men12.jpg', description: 'Breathable linen shorts for summer comfort.', rating: 4.4, reviews: 145, sizes: ['28', '30', '32', '34', '36'], colors: ['Beige', 'White', 'Light Blue'], material: '100% Linen', delivery: 'Free | 2-3 Days', stock: 124 },
  { id: 'M046', name: 'Crew Neck T-Shirt', category: 'mens', price: 449, image: 'image/men13.jpg', description: 'Simple crew neck tee for everyday wear.', rating: 4.3, reviews: 267, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black', 'Navy', 'Grey'], material: '100% Cotton', delivery: 'Free | 2-3 Days', recommended: true, stock: 245 },
  { id: 'M047', name: 'Peacoat', category: 'mens', price: 3799, image: 'image/men14.jpg', description: 'Classic peacoat for winter formal wear.', rating: 4.7, reviews: 198, sizes: ['S', 'M', 'L', 'XL'], colors: ['Navy', 'Black', 'Grey'], material: 'Wool Blend', delivery: 'Free | 3-4 Days', stock: 67 },
  { id: 'M048', name: 'Gym T-Shirt', category: 'mens', price: 399, image: 'image/men15.jpg', description: 'Breathable gym tee with moisture-wicking.', rating: 4.5, reviews: 224, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'White', 'Grey', 'Blue'], material: 'Polyester', delivery: 'Free | 2-3 Days', stock: 210 },
  { id: 'M049', name: 'Turtleneck Sweater', category: 'mens', price: 1399, image: 'image/men16.jpg', description: 'Warm turtleneck for layering and style.', rating: 4.6, reviews: 167, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Navy', 'Grey', 'Cream'], material: 'Wool Blend', delivery: 'Free | 2-3 Days', stock: 98 },
  { id: 'M050', name: 'Linen Blend Trousers', category: 'mens', price: 1099, image: 'image/denim3.jpg', description: 'Lightweight linen blend for summer elegance.', rating: 4.5, reviews: 145, sizes: ['28', '30', '32', '34', '36', '38', '40'], colors: ['Beige', 'White', 'Khaki'], material: '55% Linen, 45% Cotton', delivery: 'Free | 2-3 Days', stock: 112 },
  { id: 'M051', name: 'Zip Hoodie', category: 'mens', price: 1299, image: 'image/men2.webp', description: 'Classic zip hoodie for comfort and style.', rating: 4.7, reviews: 289, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Black', 'Grey', 'Navy', 'Red'], material: 'Cotton Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 178 },
  ],
  
  womens: [
    { id: 'W001', name: 'Flowy Maxi Dress', category: 'womens', price: 1499, image: 'image/w1.jpg', description: 'Elegant flowing maxi dress. Perfect for any occasion.', rating: 4.8, reviews: 567, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Floral', 'White'], material: 'Rayon Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 89 },
    { id: 'W002', name: 'Fitted Bodycon Dress', category: 'womens', price: 1099, image: 'image/w2.jpg', description: 'Stunning bodycon dress for events and parties.', rating: 4.6, reviews: 423, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Red', 'Maroon'], material: 'Spandex Blend', delivery: 'Free | 2-3 Days', stock: 76 },
    { id: 'W003', name: 'Denim Jacket', category: 'womens', price: 1299, image: 'image/w_jacket.jpg', description: 'Classic denim jacket. Perfect layering piece.', rating: 4.5, reviews: 301, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Blue', 'Black', 'Light Wash'], material: '100% Denim', delivery: 'Free | 2-3 Days', stock: 112 },
    { id: 'W004', name: 'White Crop Top', category: 'womens', price: 599, image: 'image/w3.jpg', description: 'Stylish white crop top. Trendy casual wear.', rating: 4.4, reviews: 278, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Beige'], material: '100% Cotton', delivery: 'Free | 2-3 Days', recommended: true, stock: 155 },
    { id: 'W005', name: 'Jegging Leggings', category: 'womens', price: 649, image: 'image/W_denim.jpg', description: 'Comfortable denim-look jeggings with stretch.', rating: 4.7, reviews: 502, sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], colors: ['Blue', 'Black', 'Grey'], material: '95% Cotton, 5% Spandex', delivery: 'Free | 2-3 Days', recommended: true, stock: 200 },
    { id: 'W006', name: 'Oversized Sweater', category: 'womens', price: 1199, image: 'image/w5.jpg', description: 'Cozy oversized sweater perfect for winters.', rating: 4.6, reviews: 334, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Beige', 'Black', 'Grey', 'Cream'], material: 'Knit Wool', delivery: 'Free | 2-3 Days', stock: 98 },
    { id: 'W007', name: 'Summer Shorts', category: 'womens', price: 699, image: 'image/w6.jpg', description: 'Light and breezy summer shorts.', rating: 4.3, reviews: 189, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Denim', 'Khaki', 'White'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 125 },
    { id: 'W008', name: 'Yoga Pants', category: 'womens', price: 999, image: 'image/w7.jpg', description: 'Stretchy yoga pants with pockets.', rating: 4.8, reviews: 445, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Grey', 'Navy'], material: 'Nylon Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 167 },
    { id: 'W009', name: 'Formal Blazer', category: 'womens', price: 3299, image: 'image/w_blazer.jpg', description: 'Professional formal blazer for work.', rating: 4.7, reviews: 256, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Maroon'], material: 'Wool Blend', delivery: 'Free | 3-4 Days', stock: 54 },
    { id: 'W010', name: 'Saree', category: 'womens', price: 2499, image: 'image/women.webp', description: 'Traditional silk saree. Perfect for occasions.', rating: 4.9, reviews: 389, sizes: ['One Size'], colors: ['Red', 'Gold', 'Maroon', 'Blue'], material: 'Silk', delivery: 'Free | 3-4 Days', recommended: true, stock: 42 },
    { id: 'W011', name: 'High Waisted Jeans', category: 'womens', price: 1399, image: 'image/W_denim.jpg', description: 'Trendy high waisted skinny jeans with stretch.', rating: 4.6, reviews: 345, sizes: ['24', '26', '28', '30', '32', '34'], colors: ['Dark Blue', 'Black', 'Light Blue'], material: '98% Cotton, 2% Spandex', delivery: 'Free | 2-3 Days', recommended: true, stock: 156 },
    { id: 'W012', name: 'Silk Blouse', category: 'womens', price: 1799, image: 'image/w_cloth.jpg', description: 'Elegant silk blouse for professional wear.', rating: 4.7, reviews: 234, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Ivory', 'Black', 'Navy', 'Blush'], material: '100% Silk', delivery: 'Free | 2-3 Days', stock: 89 },
    { id: 'W013', name: 'Pleated Midi Skirt', category: 'womens', price: 999, image: 'image/w8.jpg', description: 'Flowy pleated midi skirt perfect for any occasion.', rating: 4.5, reviews: 198, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Navy', 'Black', 'Burgundy', 'Camel'], material: 'Polyester Blend', delivery: 'Free | 2-3 Days', stock: 134 },
    { id: 'W014', name: 'Sports Bra', category: 'womens', price: 699, image: 'image/w1.jpg', description: 'High support sports bra for intense workouts.', rating: 4.8, reviews: 456, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Grey', 'Pink', 'Navy'], material: 'Nylon Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 210 },
    { id: 'W015', name: 'Wrap Dress', category: 'womens', price: 1699, image: 'image/w2.jpg', description: 'Classic wrap dress flattering for all body types.', rating: 4.6, reviews: 312, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Floral', 'Solid Navy', 'Black', 'Red'], material: 'Viscose Blend', delivery: 'Free | 2-3 Days', stock: 98 },
    { id: 'W016', name: 'Cardigan Sweater', category: 'womens', price: 1299, image: 'image/w5.jpg', description: 'Cozy cardigan perfect for layering.', rating: 4.5, reviews: 267, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Cream', 'Black', 'Grey', 'Blush'], material: 'Acrylic Blend', delivery: 'Free | 2-3 Days', stock: 145 },
    { id: 'W017', name: 'Wide Leg Pants', category: 'womens', price: 1199, image: 'image/w6.jpg', description: 'Comfortable wide leg pants for casual wear.', rating: 4.4, reviews: 189, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Khaki', 'White'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 167 },
    { id: 'W018', name: 'Tank Top', category: 'womens', price: 399, image: 'image/w3.jpg', description: 'Basic tank top perfect for layering or solo wear.', rating: 4.3, reviews: 345, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Grey', 'Navy'], material: '100% Cotton', delivery: 'Free | 2-3 Days', recommended: true, stock: 278 },
    { id: 'W019', name: 'Pencil Skirt', category: 'womens', price: 899, image: 'image/w4.jpg', description: 'Professional pencil skirt for office wear.', rating: 4.6, reviews: 234, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Grey'], material: 'Polyester Blend', delivery: 'Free | 2-3 Days', stock: 123 },
    { id: 'W020', name: 'Bomber Jacket', category: 'womens', price: 1899, image: 'image/w_jacke.jpg', description: 'Trendy bomber jacket for street style.', rating: 4.5, reviews: 198, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Olive', 'Pink', 'Navy'], material: 'Polyester', delivery: 'Free | 2-3 Days', stock: 98 },
    { id: 'W021', name: 'Midi Dress', category: 'womens', price: 1399, image: 'image/women1.webp', description: 'Versatile midi dress for day to night wear.', rating: 4.7, reviews: 289, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Burgundy', 'Emerald'], material: 'Jersey Knit', delivery: 'Free | 2-3 Days', recommended: true, stock: 134 },
    { id: 'W022', name: 'Tunic Top', category: 'womens', price: 799, image: 'image/product_01.jpg', description: 'Flowy tunic top perfect for leggings.', rating: 4.4, reviews: 167, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Coral', 'Navy'], material: 'Rayon Blend', delivery: 'Free | 2-3 Days', stock: 156 },
    { id: 'W023', name: 'Maxi Cardigan', category: 'womens', price: 1599, image: 'image/product_02.jpg', description: 'Long maxi cardigan for cozy comfort.', rating: 4.6, reviews: 234, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Charcoal', 'Cream', 'Black', 'Burgundy'], material: 'Acrylic Blend', delivery: 'Free | 2-3 Days', stock: 89 },
    { id: 'W024', name: 'Jumpsuit', category: 'womens', price: 1999, image: 'image/product_03.jpg', description: 'One-piece jumpsuit for effortless style.', rating: 4.8, reviews: 298, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Olive', 'Burgundy'], material: 'Viscose Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 76 },
    { id: 'W025', name: 'Turtleneck Top', category: 'womens', price: 699, image: 'image/product_04.jpg', description: 'Classic turtleneck for layering and warmth.', rating: 4.5, reviews: 189, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'White', 'Cream', 'Navy'], material: 'Ribbed Cotton', delivery: 'Free | 2-3 Days', stock: 167 },
    { id: 'W026', name: 'A-Line Dress', category: 'womens', price: 1299, image: 'image/product_05.jpg', description: 'Classic A-line dress flattering for all figures.', rating: 4.6, reviews: 256, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Navy', 'Black', 'Burgundy', 'Forest'], material: 'Ponte Knit', delivery: 'Free | 2-3 Days', stock: 112 },
    { id: 'W027', name: 'Athletic Shorts', category: 'womens', price: 599, image: 'image/product_06.jpg', description: 'High-performance athletic shorts with pockets.', rating: 4.7, reviews: 345, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Grey', 'Navy', 'Pink'], material: 'Polyester Blend', delivery: 'Free | 2-3 Days', stock: 189 },
    { id: 'W028', name: 'Blazer Dress', category: 'womens', price: 2299, image: 'image/w_blazer.jpg', description: 'Professional blazer dress for power dressing.', rating: 4.8, reviews: 198, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Grey'], material: 'Wool Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 67 },
    { id: 'W029', name: 'Kimono Style Top', category: 'womens', price: 899, image: 'image/w8.jpg', description: 'Flowy kimono style top for bohemian look.', rating: 4.4, reviews: 167, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Floral', 'Solid Navy', 'Black', 'Burgundy'], material: 'Chiffon', delivery: 'Free | 2-3 Days', stock: 145 },
    { id: 'W030', name: 'Palazzo Pants', category: 'womens', price: 1099, image: 'image/w4.jpg', description: 'Comfortable palazzo pants for relaxed elegance.', rating: 4.5, reviews: 234, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Black', 'Navy', 'Burgundy', 'Olive'], material: 'Viscose Blend', delivery: 'Free | 2-3 Days', stock: 123 },
  ],
  
  accessories: [
    { id: 'A001', name: 'Canvas Backpack', category: 'accessories', price: 1299, image: 'image/bag.jpg', description: 'Durable canvas backpack for daily use.', rating: 4.6, reviews: 312, colors: ['Black', 'Navy', 'Grey'], material: 'Canvas', delivery: 'Free | 2-3 Days', recommended: true, stock: 120 },
    { id: 'A002', name: 'Leather Belt', category: 'accessories', price: 599, image: 'image/ass1.jpg', description: 'Classic leather belt. Matches any outfit.', rating: 4.5, reviews: 198, colors: ['Black', 'Brown', 'Tan'], material: 'Genuine Leather', delivery: 'Free | 2-3 Days', stock: 180 },
    { id: 'A003', name: 'Sunglasses UV400', category: 'accessories', price: 899, image: 'image/ass2.jpg', description: 'UV400 protection sunglasses. Stylish design.', rating: 4.7, reviews: 267, colors: ['Black', 'Brown', 'Gold'], material: 'Plastic/Glass', delivery: 'Free | 2-3 Days', recommended: true, stock: 95 },
    { id: 'A004', name: 'Cotton Scarf', category: 'accessories', price: 449, image: 'image/shaw.webp', description: 'Lightweight cotton scarf for all seasons.', rating: 4.4, reviews: 145, colors: ['White', 'Navy', 'Floral', 'Striped'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 210 },
    { id: 'A005', name: 'Sports Watch', category: 'accessories', price: 2499, image: 'image/ass3.jpg', description: 'Digital sports watch with timer and date.', rating: 4.8, reviews: 423, colors: ['Black', 'White', 'Blue'], material: 'Silicone/Metal', delivery: 'Free | 2-3 Days', recommended: true, stock: 76 },
    { id: 'A006', name: 'Wool Hat Beanie', category: 'accessories', price: 399, image: 'image/ass4.jpg', description: 'Warm wool beanie for winters.', rating: 4.6, reviews: 234, colors: ['Black', 'Grey', 'Navy', 'Brown'], material: '100% Wool', delivery: 'Free | 2-3 Days', stock: 155 },
    { id: 'A007', name: 'Crossbody Bag', category: 'accessories', price: 1599, image: 'image/bag1.jpg', description: 'Stylish crossbody bag for everyday carry.', rating: 4.5, reviews: 289, colors: ['Black', 'Brown', 'Tan', 'Red'], material: 'PU Leather', delivery: 'Free | 2-3 Days', stock: 89 },
    { id: 'A008', name: 'Leather Wallet', category: 'accessories', price: 699, image: 'image/bag1.jpg', description: 'Premium leather wallet with card slots.', rating: 4.7, reviews: 301, colors: ['Black', 'Brown', 'Navy'], material: 'Genuine Leather', delivery: 'Free | 2-3 Days', recommended: true, stock: 142 },
    { id: 'A009', name: 'Silk Tie', category: 'accessories', price: 499, image: 'image/ass1.jpg', description: 'Premium silk tie for formal occasions.', rating: 4.6, reviews: 156, colors: ['Black', 'Navy', 'Maroon', 'Grey'], material: '100% Silk', delivery: 'Free | 2-3 Days', stock: 98 },
    { id: 'A010', name: 'Canvas Shoes', category: 'accessories', price: 1199, image: 'image/product_01.jpg', description: 'Comfortable canvas shoes for casual wear.', rating: 4.8, reviews: 478, colors: ['White', 'Black', 'Navy', 'Red'], material: 'Canvas', delivery: 'Free | 2-3 Days', recommended: true, stock: 164 },
    { id: 'A011', name: 'Baseball Cap', category: 'accessories', price: 499, image: 'image/product_02.jpg', description: 'Classic baseball cap for casual style.', rating: 4.5, reviews: 234, colors: ['Black', 'Navy', 'White', 'Red'], material: '100% Cotton', delivery: 'Free | 2-3 Days', stock: 189 },
    { id: 'A012', name: 'Messenger Bag', category: 'accessories', price: 1899, image: 'image/bag.jpg', description: 'Professional messenger bag for work and travel.', rating: 4.6, reviews: 167, colors: ['Black', 'Brown', 'Navy'], material: 'Canvas & Leather', delivery: 'Free | 2-3 Days', stock: 98 },
    { id: 'A013', name: 'Phone Case', category: 'accessories', price: 299, image: 'image/product_03.jpg', description: 'Protective phone case with clear design.', rating: 4.4, reviews: 456, colors: ['Clear', 'Black', 'Navy', 'Pink'], material: 'TPU Plastic', delivery: 'Free | 2-3 Days', recommended: true, stock: 345 },
    { id: 'A014', name: 'Earrings Set', category: 'accessories', price: 799, image: 'image/product_04.jpg', description: 'Elegant earring set for everyday wear.', rating: 4.7, reviews: 198, colors: ['Gold', 'Silver', 'Rose Gold'], material: 'Alloy', delivery: 'Free | 2-3 Days', stock: 156 },
    { id: 'A015', name: 'Travel Duffle Bag', category: 'accessories', price: 2299, image: 'image/trunk.jpg', description: 'Spacious duffle bag for weekend trips.', rating: 4.8, reviews: 289, colors: ['Black', 'Navy', 'Grey'], material: 'Nylon', delivery: 'Free | 2-3 Days', recommended: true, stock: 76 },
    { id: 'A016', name: 'Keychain', category: 'accessories', price: 199, image: 'image/product_05.jpg', description: 'Stylish keychain with multiple rings.', rating: 4.3, reviews: 123, colors: ['Silver', 'Gold', 'Black'], material: 'Metal', delivery: 'Free | 2-3 Days', stock: 278 },
    { id: 'A017', name: 'Fitness Tracker', category: 'accessories', price: 3499, image: 'image/product_06.jpg', description: 'Smart fitness tracker with heart rate monitor.', rating: 4.9, reviews: 567, colors: ['Black', 'Blue', 'Pink'], material: 'Silicone & Metal', delivery: 'Free | 2-3 Days', recommended: true, stock: 89 },
    { id: 'A018', name: 'Hair Bands Set', category: 'accessories', price: 299, image: 'image/ass2.jpg', description: 'Set of colorful hair bands for styling.', rating: 4.4, reviews: 234, colors: ['Multi-color', 'Black Set', 'Pastel Set'], material: 'Elastic', delivery: 'Free | 2-3 Days', stock: 234 },
    { id: 'A019', name: 'Laptop Sleeve', category: 'accessories', price: 899, image: 'image/bag1.jpg', description: 'Protective laptop sleeve with padding.', rating: 4.6, reviews: 189, colors: ['Black', 'Grey', 'Navy'], material: 'Neoprene', delivery: 'Free | 2-3 Days', stock: 145 },
    { id: 'A020', name: 'Cufflinks', category: 'accessories', price: 1299, image: 'image/ass3.jpg', description: 'Elegant cufflinks for formal shirts.', rating: 4.7, reviews: 98, colors: ['Silver', 'Gold', 'Black'], material: 'Stainless Steel', delivery: 'Free | 2-3 Days', stock: 67 },
    { id: 'A021', name: 'Bracelet', category: 'accessories', price: 699, image: 'image/ass4.jpg', description: 'Stylish bracelet for everyday wear.', rating: 4.5, reviews: 167, colors: ['Silver', 'Gold', 'Rose Gold'], material: 'Alloy', delivery: 'Free | 2-3 Days', stock: 178 },
    { id: 'A022', name: 'Gym Bag', category: 'accessories', price: 1599, image: 'image/bag.jpg', description: 'Compact gym bag with shoe compartment.', rating: 4.6, reviews: 245, colors: ['Black', 'Grey', 'Navy', 'Red'], material: 'Polyester', delivery: 'Free | 2-3 Days', stock: 123 },
    { id: 'A023', name: 'Pocket Square', category: 'accessories', price: 399, image: 'image/ass1.jpg', description: 'Silk pocket square for formal occasions.', rating: 4.5, reviews: 89, colors: ['White', 'Navy', 'Burgundy', 'Grey'], material: '100% Silk', delivery: 'Free | 2-3 Days', stock: 134 },
    { id: 'A024', name: 'Ankle Socks Set', category: 'accessories', price: 599, image: 'image/product_02.jpg', description: 'Comfortable ankle socks pack of 6.', rating: 4.4, reviews: 312, colors: ['White Set', 'Black Set', 'Multi-color'], material: 'Cotton Blend', delivery: 'Free | 2-3 Days', recommended: true, stock: 245 },
    { id: 'A025', name: 'Chain Necklace', category: 'accessories', price: 999, image: 'image/product_03.jpg', description: 'Classic chain necklace for layering.', rating: 4.6, reviews: 178, colors: ['Gold', 'Silver', 'Rose Gold'], material: 'Stainless Steel', delivery: 'Free | 2-3 Days', stock: 156 },
    { id: 'A026', name: 'Travel Pillow', category: 'accessories', price: 799, image: 'image/product_05.jpg', description: 'Memory foam travel pillow for comfort.', rating: 4.7, reviews: 234, colors: ['Grey', 'Navy', 'Black'], material: 'Memory Foam', delivery: 'Free | 2-3 Days', stock: 89 },
    { id: 'A027', name: 'Reading Glasses', category: 'accessories', price: 699, image: 'image/ass2.jpg', description: 'Stylish reading glasses with blue light filter.', rating: 4.5, reviews: 145, colors: ['Black', 'Brown', 'Clear'], material: 'Plastic', delivery: 'Free | 2-3 Days', stock: 167 },
    { id: 'A028', name: 'Luggage Tag', category: 'accessories', price: 299, image: 'image/bag1.jpg', description: 'Durable luggage tag with ID window.', rating: 4.3, reviews: 98, colors: ['Black', 'Brown', 'Navy', 'Red'], material: 'Leather', delivery: 'Free | 2-3 Days', stock: 189 },
    { id: 'A029', name: 'Power Bank', category: 'accessories', price: 1999, image: 'image/product_06.jpg', description: 'High capacity power bank for devices.', rating: 4.8, reviews: 456, colors: ['Black', 'White', 'Blue'], material: 'Plastic & Metal', delivery: 'Free | 2-3 Days', recommended: true, stock: 112 },
    { id: 'A030', name: 'Umbrella', category: 'accessories', price: 899, image: 'image/product_04.jpg', description: 'Compact umbrella with wind resistance.', rating: 4.6, reviews: 198, colors: ['Black', 'Navy', 'Red', 'Green'], material: 'Polyester & Steel', delivery: 'Free | 2-3 Days', stock: 134 },
  ]
};

// ============ UTILITY FUNCTIONS ============

function getProductsByCategory(category) {
  return PRODUCTS[category] || [];
}

function getProductById(id) {
  for (let category in PRODUCTS) {
    const found = PRODUCTS[category].find(p => p.id === id);
    if (found) return found;
  }
  return null;
}

function searchProducts(query) {
  const q = query.toLowerCase();
  const results = [];
  for (let category in PRODUCTS) {
    results.push(...PRODUCTS[category].filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q)
    ));
  }
  return results;
}

function filterByPrice(products, min, max) {
  return products.filter(p => p.price >= min && p.price <= max);
}

function sortProducts(products, sortBy) {
  const sorted = [...products];
  if (sortBy === 'price-low') sorted.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-high') sorted.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'featured') return sorted.filter(p => p.recommended).concat(sorted.filter(p => !p.recommended));
  return sorted;
}

function getRecommendedProducts(limit = 8) {
  const recommended = [];
  for (let category in PRODUCTS) {
    recommended.push(...PRODUCTS[category].filter(p => p.recommended));
  }
  return recommended.slice(0, limit);
}

function addToWishlist(product) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  if (!wishlist.find(p => p.id === product.id)) {
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    return true;
  }
  return false;
}

function removeFromWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  wishlist = wishlist.filter(p => p.id !== productId);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function isInWishlist(productId) {
  return getWishlist().some(p => p.id === productId);
}
