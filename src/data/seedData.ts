import {
  Product,
  CategoryItem,
  Order,
  DiscountCode,
  ExpenseRecord,
  CODReconciliationRecord,
  ReturnRequest,
  AdminUser,
  ReviewItem,
  StoreSettings
} from '../types';

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-kitchen',
    slug: 'kitchen-gadgets',
    name: 'Kitchen Gadgets',
    description: 'Smart appliances, choppers, slicers, and food prep essentials.',
    image: '/images/product_garlic_chopper_1793262566927.jpg',
    productCount: 3,
    displayOrder: 1,
    isPublished: true,
    iconName: 'UtensilsCrossed'
  },
  {
    id: 'cat-decor',
    slug: 'home-decor',
    name: 'Home Decor',
    description: 'Aesthetic ambient lamps, wall accents, and cozy home accessories.',
    image: '/images/banner_home_decor_1793262567058.jpg',
    productCount: 0,
    displayOrder: 2,
    isPublished: false,
    iconName: 'Home'
  },
  {
    id: 'cat-smart',
    slug: 'smart-home',
    name: 'Smart Home',
    description: 'Motion sensors, wireless touch controls, and automated problem solvers.',
    image: '/images/product_motion_sensor_light_1793262566362.jpg',
    productCount: 3,
    displayOrder: 3,
    isPublished: true,
    iconName: 'Cpu'
  },
  {
    id: 'cat-storage',
    slug: 'storage-organizers',
    name: 'Storage & Organizers',
    description: 'Space-saving racks, spice turntables, and pantry tidying solutions.',
    image: '/images/banner_kitchen_gadgets_1793262565087.jpg',
    productCount: 3,
    displayOrder: 4,
    isPublished: true,
    iconName: 'Layers'
  },
  {
    id: 'cat-appliances',
    slug: 'appliances',
    name: 'Appliances',
    description: 'Compact electric choppers, milk frothers, and handheld sealing tools.',
    image: '/images/product_handheld_sealer_1793262585505.jpg',
    productCount: 3,
    displayOrder: 5,
    isPublished: true,
    iconName: 'Zap'
  },
  {
    id: 'cat-lighting',
    slug: 'lighting',
    name: 'Lighting',
    description: 'Under-cabinet LED strips, night lights, and magnetic emergency bars.',
    image: '/images/product_motion_sensor_light_1793262566362.jpg',
    productCount: 0,
    displayOrder: 6,
    isPublished: false,
    iconName: 'Sun'
  },
  {
    id: 'cat-bathroom',
    slug: 'bathroom',
    name: 'Bathroom',
    description: 'Water-saving shower heads, toothpaste dispensers, and silicone mats.',
    image: '/images/banner_home_decor_1793262567058.jpg',
    productCount: 3,
    displayOrder: 7,
    isPublished: true,
    iconName: 'Droplet'
  },
  {
    id: 'cat-office',
    slug: 'office-gadgets',
    name: 'Office Gadgets',
    description: 'Desk cable managers, ergonomic stands, and cup warmer plates.',
    image: '/images/banner_kitchen_gadgets_1793262565087.jpg',
    productCount: 0,
    displayOrder: 8,
    isPublished: false,
    iconName: 'Monitor'
  },
  {
    id: 'cat-deals',
    slug: 'deals',
    name: 'Deals',
    description: 'Super value bundles and clearance discounts on trending gadgets.',
    image: '/images/hero_smart_kitchen_1793262564487.jpg',
    productCount: 15,
    displayOrder: 9,
    isPublished: true,
    iconName: 'Tag'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    "id": "prod-1",
    "name": "16 in 1 Multifunctional Vegetable Slicer & Chopper Set Box",
    "slug": "16-in-1-multifunctional-vegetable-slicer-chopper-set-box",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Complete 16-in-1 prep set with interchangeable stainless-steel blades for dicing, slicing, grating and chopping.",
    "description": "Complete 16-in-1 prep set with interchangeable stainless-steel blades for dicing, slicing, grating and chopping. Built-in drain basket and spacious transparent container collect cut food, so salad and cooking prep takes minutes instead of half an hour.",
    "price": 1999,
    "compareAtPrice": 3199,
    "cogs": 1667,
    "sku": "SA-001",
    "images": [
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v1-std",
        "name": "Standard",
        "sku": "SA-001-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Stainless steel blades, plastic body",
      "Package Includes": "1 x 16-in-1 slicer set with container",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Razor-sharp stainless steel blades for onion, potato, carrot and cucumber",
      "16 functions in one box: dice, slice, grate, chop and peel",
      "Transparent container collects cut food, no mess on counter",
      "Drain basket for washing vegetables",
      "Hand guard keeps fingers safe"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-2",
    "name": "Garlic Press Rocker Stainless Steel with Silicone Peeler",
    "slug": "garlic-press-rocker-stainless-steel-with-silicone-peeler",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Arc-shaped rocking garlic press that crushes and minces garlic with simple rocking pressure.",
    "description": "Arc-shaped rocking garlic press that crushes and minces garlic with simple rocking pressure. Comes with a silicone peeler so you can peel and crush garlic fast, without smelly hands.",
    "price": 999,
    "compareAtPrice": 1599,
    "cogs": 688,
    "sku": "SA-002",
    "images": [
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v2-std",
        "name": "Standard",
        "sku": "SA-002-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "304 stainless steel + rubber handle",
      "Size": "4.3 x 3 inches",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "304 stainless steel, rust resistant",
      "Rocker design needs less force than normal press",
      "Non-slip soft rubber handle",
      "Silicone peeler included",
      "Easy to rinse and clean"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-3",
    "name": "470ml Kitchen Glass Oil Sprayer Bottle 2-in-1",
    "slug": "470ml-kitchen-glass-oil-sprayer-bottle-2-in-1",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "2-in-1 glass oil dispenser that both sprays and pours.",
    "description": "2-in-1 glass oil dispenser that both sprays and pours. Spray a light even layer for air fryer, baking and roasting, or pour normally for cooking. Anti-leak design keeps your kitchen counter clean and helps control oil use.",
    "price": 1299,
    "compareAtPrice": 2099,
    "cogs": 967,
    "sku": "SA-003",
    "images": [
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-1.webp",
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-2.webp",
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-3.webp",
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-4.webp",
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-5.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v3-std",
        "name": "Standard",
        "sku": "SA-003-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Glass",
      "Capacity": "470ml",
      "Size": "20 x 13 x 13 cm",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Spray + pour in one bottle",
      "Even, controlled oil layer, less oil waste",
      "Anti-leak glass bottle, refillable",
      "Ideal for olive oil and cooking oil",
      "Perfect for air fryer, BBQ, baking and roasting"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-4",
    "name": "Wireless Motion Sensor LED Night Light USB Rechargeable",
    "slug": "wireless-motion-sensor-led-night-light-usb-rechargeable",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Wireless motion-sensor LED night light for wardrobe, stairs, hallway and washroom.",
    "description": "Wireless motion-sensor LED night light for wardrobe, stairs, hallway and washroom. It turns on automatically when it detects movement and switches off by itself, so no fumbling for switches at night.",
    "price": 1349,
    "compareAtPrice": 2199,
    "cogs": 1018,
    "sku": "SA-004",
    "images": [
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-1.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-2.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-3.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-4.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v4-std",
        "name": "Standard",
        "sku": "SA-004-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "ABS plastic",
      "Size": "Approx. 75mm diameter x 22mm",
      "Power": "USB rechargeable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Auto motion sensing, approx. 3-5m range",
      "USB rechargeable, no wiring needed",
      "Easy stick-on installation",
      "Bright white LED light",
      "Great for wardrobe, stairs and hallway"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-5",
    "name": "Cool Mist Humidifier 7-Color LED Night Light USB Aroma",
    "slug": "cool-mist-humidifier-7-color-led-night-light-usb-aroma",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Mini cool-mist humidifier with 7-color LED night light and aroma function.",
    "description": "Mini cool-mist humidifier with 7-color LED night light and aroma function. Add a few drops of fragrance oil for a fresh-smelling room while the fine mist keeps air comfortable. USB powered, perfect for bedroom and desk.",
    "price": 1399,
    "compareAtPrice": 2199,
    "cogs": 1097,
    "sku": "SA-005",
    "images": [
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-4.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v5-std",
        "name": "Standard",
        "sku": "SA-005-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Size": "Approx. 7.8 x 11.9 cm",
      "Power": "USB",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Fine cool mist for dry air",
      "7-color changing LED night light",
      "Aroma diffuser function",
      "Quiet and compact",
      "USB powered, use anywhere"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-6",
    "name": "16.4FT RGB LED Light Strip Waterproof with Remote Control",
    "slug": "16-4ft-rgb-led-light-strip-waterproof-with-remote-control",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "5-metre RGB LED strip light with remote control for room, TV backlight and party decoration.",
    "description": "5-metre RGB LED strip light with remote control for room, TV backlight and party decoration. Change colors and modes from your bed with the remote. Waterproof PVC coating makes it durable.",
    "price": 1449,
    "compareAtPrice": 2299,
    "cogs": 1128,
    "sku": "SA-006",
    "images": [
      "https://static.markaz.app/pakistan/products/578-116-472976-product-1.jpg",
      "https://static.markaz.app/pakistan/products/578-116-472976-product-2.jpg",
      "https://static.markaz.app/pakistan/products/578-116-472976-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-116-472976-product-4.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v6-std",
        "name": "Standard",
        "sku": "SA-006-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "PVC",
      "Length": "500cm / 16.4ft",
      "Package Includes": "1 x LED strip + remote",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "5 metre / 16.4ft long strip",
      "Multicolor RGB with remote control",
      "Waterproof PVC coating",
      "USB powered",
      "Perfect for bedroom, TV and gaming setup"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-7",
    "name": "12-Grid Shoe Storage Bag Gray Non-Woven",
    "slug": "12-grid-shoe-storage-bag-gray-non-woven",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "12-grid shoe organizer bag with clear cover and handles.",
    "description": "12-grid shoe organizer bag with clear cover and handles. Keeps 12 pairs separated, dust-free and easy to find under the bed or in the wardrobe.",
    "price": 1249,
    "compareAtPrice": 1999,
    "cogs": 948,
    "sku": "SA-007",
    "images": [
      "https://static.markaz.app/pakistan/products/133-46-315104-product-1.jpg",
      "https://static.markaz.app/pakistan/products/133-46-315104-product-2.jpg",
      "https://static.markaz.app/pakistan/products/133-46-315104-product-3.jpg",
      "https://static.markaz.app/pakistan/products/133-46-315104-product-4.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v7-std",
        "name": "Standard",
        "sku": "SA-007-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Non-woven fabric",
      "Color": "Gray",
      "Package Includes": "1 pc",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "12 separate compartments",
      "Transparent top, see shoes instantly",
      "Zip closure keeps dust out",
      "Carry handles, foldable when empty",
      "Great for under-bed and wardrobe storage"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-8",
    "name": "Houndstooth Fabric Wardrobe Organizer 44cm",
    "slug": "houndstooth-fabric-wardrobe-organizer-44cm",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Houndstooth-pattern fabric storage box for clothes, blankets and wardrobe items.",
    "description": "Houndstooth-pattern fabric storage box for clothes, blankets and wardrobe items. Foldable design with handles keeps your wardrobe tidy and your clothes dust-free.",
    "price": 999,
    "compareAtPrice": 1599,
    "cogs": 697,
    "sku": "SA-008",
    "images": [
      "https://static.markaz.app/pakistan/products/594-377-638304-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-377-638304-product-2.webp",
      "https://static.markaz.app/pakistan/products/594-377-638304-product-3.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v8-std",
        "name": "Standard",
        "sku": "SA-008-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Fabric",
      "Size": "44 x 30 x 20 cm",
      "Package Includes": "1 pc",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Foldable fabric storage box",
      "Stylish houndstooth design",
      "Handles for easy carrying",
      "Keeps wardrobe neat and organized",
      "For clothes, blankets and seasonal items"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-9",
    "name": "Non-Woven Storage Bags 25KG Dust Proof Beige (Pack of 4)",
    "slug": "non-woven-storage-bags-25kg-dust-proof-beige-pack-of-4",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Large dust-proof storage bags for clothes, quilts and bedding, pack of 4.",
    "description": "Large dust-proof storage bags for clothes, quilts and bedding, pack of 4. High capacity up to 25kg per bag, with zip closure and carry handles. Fold flat when not in use.",
    "price": 1599,
    "compareAtPrice": 2599,
    "cogs": 1278,
    "sku": "SA-009",
    "images": [
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-2.jpeg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v9-std",
        "name": "Standard",
        "sku": "SA-009-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Non-woven fabric",
      "Color": "Beige",
      "Package Includes": "4 bags",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Pack of 4 large bags",
      "Up to 25kg capacity",
      "Dust-proof with zip closure",
      "Strong carry handles",
      "Foldable when empty"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-10",
    "name": "Electric Juicer Blender Portable Rechargeable",
    "slug": "electric-juicer-blender-portable-rechargeable",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Portable rechargeable electric juicer and blender cup for fresh juice and smoothies at home, office or travel.",
    "description": "Portable rechargeable electric juicer and blender cup for fresh juice and smoothies at home, office or travel. One-button operation and USB charging make healthy drinks easy anywhere.",
    "price": 1799,
    "compareAtPrice": 2899,
    "cogs": 1497,
    "sku": "SA-010",
    "images": [
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-1.webp",
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-2.webp",
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-3.webp",
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-4.webp",
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-5.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v10-std",
        "name": "Standard",
        "sku": "SA-010-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "ABS plastic",
      "Power": "USB rechargeable",
      "Package Includes": "1 pc",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "One-button blending",
      "USB rechargeable",
      "Portable personal size",
      "Easy to clean",
      "For juice, smoothies and shakes"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-11",
    "name": "Rechargeable 2-in-1 Coffee Beater Milk Frother",
    "slug": "rechargeable-2-in-1-coffee-beater-milk-frother",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Rechargeable handheld 2-in-1 coffee beater and milk frother with interchangeable whisk heads.",
    "description": "Rechargeable handheld 2-in-1 coffee beater and milk frother with interchangeable whisk heads. Make cafe-style frothy coffee, latte and cappuccino at home in seconds.",
    "price": 1599,
    "compareAtPrice": 2599,
    "cogs": 1253,
    "sku": "SA-011",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-5.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v11-std",
        "name": "Standard",
        "sku": "SA-011-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Plastic",
      "Package Includes": "1 pc with 2 heads",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "USB rechargeable, cordless",
      "2 heads: frother + egg whisk",
      "For coffee, latte, cappuccino, matcha and eggs",
      "Handheld and portable",
      "Easy to clean"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-12",
    "name": "Portable Rechargeable Mini Fan Type-C",
    "slug": "portable-rechargeable-mini-fan-type-c",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Portable handheld mini fan with Type-C rechargeable battery.",
    "description": "Portable handheld mini fan with Type-C rechargeable battery. Compact and light for desk, travel, load-shedding and outdoor use. Charge it like your mobile phone.",
    "price": 1549,
    "compareAtPrice": 2499,
    "cogs": 1218,
    "sku": "SA-012",
    "images": [
      "https://static.markaz.app/pakistan/products/3247-121-MZ3247200634MEASWD-766186001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3247-121-MZ3247200634MEASWD-766186001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3247-121-MZ3247200634MEASWD-766186001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3247-121-MZ3247200634MEASWD-766186001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3247-121-MZ3247200634MEASWD-766186001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3247-121-MZ3247200634MEASWD-766186001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v12-std",
        "name": "Standard",
        "sku": "SA-012-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Power": "Type-C rechargeable",
      "Package Includes": "1 pc",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Type-C rechargeable",
      "Portable handheld design",
      "Compact for travel and desk",
      "Useful during load-shedding",
      "Lightweight and easy to carry"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-13",
    "name": "Wall Mounted Automatic Toothpaste Dispenser with Toothbrush Holder",
    "slug": "wall-mounted-automatic-toothpaste-dispenser-with-toothbrush-holder",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Wall-mounted automatic toothpaste dispenser with toothbrush holder.",
    "description": "Wall-mounted automatic toothpaste dispenser with toothbrush holder. One-touch dispensing gives the right amount of toothpaste every time, no batteries needed, and keeps brushes hygienic and organized.",
    "price": 1299,
    "compareAtPrice": 2099,
    "cogs": 967,
    "sku": "SA-013",
    "images": [
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-6.webp",
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-7.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v13-std",
        "name": "Standard",
        "sku": "SA-013-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "ABS plastic",
      "Size": "15 x 6 x 20 cm",
      "Package Includes": "1 x dispenser with holder",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "One-touch automatic dispensing",
      "Toothbrush holder slots included",
      "Wall-mounted, saves counter space",
      "Hygienic, no batteries needed",
      "Less toothpaste waste"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-14",
    "name": "3-Tier Black Iron Bathroom Corner Shelf Rust Resistant",
    "slug": "3-tier-black-iron-bathroom-corner-shelf-rust-resistant",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "3-tier corner shelf organizer for bathroom and kitchen.",
    "description": "3-tier corner shelf organizer for bathroom and kitchen. Powder-coated rust-resistant iron frame uses wasted corner space for shampoo, toiletries and kitchen items.",
    "price": 1999,
    "compareAtPrice": 3199,
    "cogs": 1681,
    "sku": "SA-014",
    "images": [
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-1.webp",
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-2.webp",
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-3.webp",
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-4.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v14-std",
        "name": "Standard",
        "sku": "SA-014-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Iron",
      "Color": "Black",
      "Package Includes": "1 x corner shelf",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "3 spacious tiers",
      "Corner space-saving design",
      "Rust-resistant powder coating",
      "Sturdy iron frame",
      "For bathroom and kitchen"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  },
  {
    "id": "prod-15",
    "name": "Two-in-One Floor Scrubber Wiper Brush",
    "slug": "two-in-one-floor-scrubber-wiper-brush",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "2-in-1 floor scrubber brush with rubber wiper for tiles, marble and bathroom floors.",
    "description": "2-in-1 floor scrubber brush with rubber wiper for tiles, marble and bathroom floors. V-shaped stiff bristles clean grout and corners, then the squeegee pushes water away. Long handle means no bending.",
    "price": 1199,
    "compareAtPrice": 1899,
    "cogs": 868,
    "sku": "SA-015",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-5.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v15-std",
        "name": "Standard",
        "sku": "SA-015-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Material": "Plastic",
      "Package Includes": "1 pc",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "V-shaped bristles for grout and corners",
      "Built-in rubber wiper/squeegee",
      "Long handle, no bending",
      "For bathroom and kitchen floors",
      "2 tools in 1"
    ],
    "createdAt": "2026-12-24T00:00:00Z",
    "updatedAt": "2026-12-24T00:00:00Z"
  }
];

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_DISCOUNTS: DiscountCode[] = [
  {
    id: 'disc-1',
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    minOrderValue: 1500,
    freeShipping: false,
    isActive: true,
    usageCount: 0,
    maxUsageLimit: 500
  },
  {
    id: 'disc-2',
    code: 'FREESHIP',
    type: 'fixed',
    value: 199,
    minOrderValue: 2000,
    freeShipping: true,
    isActive: true,
    usageCount: 0
  },
  {
    id: 'disc-3',
    code: 'EASYKITCHEN',
    type: 'fixed',
    value: 300,
    minOrderValue: 2500,
    freeShipping: false,
    isActive: true,
    usageCount: 0
  }
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [];

export const INITIAL_COD_RECONCILIATION: CODReconciliationRecord[] = [];

export const INITIAL_RETURNS: ReturnRequest[] = [];

export const INITIAL_STAFF: AdminUser[] = [
  {
    id: 'staff-1',
    fullName: 'Hamza Shah',
    email: 'hamzashah0601@gmail.com',
    role: 'Owner',
    isActive: true,
    lastLogin: '2026-10-29T08:15:00Z'
  },
  {
    id: 'staff-2',
    fullName: 'Ayesha Khan',
    email: 'ayesha.ops@smartasani.pk',
    role: 'Order Manager',
    isActive: true,
    lastLogin: '2026-10-29T07:45:00Z'
  },
  {
    id: 'staff-3',
    fullName: 'Bilal Ahmed',
    email: 'bilal.prod@smartasani.pk',
    role: 'Product Manager',
    isActive: true,
    lastLogin: '2026-10-28T19:20:00Z'
  }
];

export const INITIAL_REVIEWS: ReviewItem[] = [];

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'SmartAsani.pk',
  tagline: 'Smart Gadgets for Easy Life',
  primaryPhone: '+92 321 7460122',
  supportEmail: 'hamzashah0601@gmail.com',
  instagramHandle: 'smartasani.pk',
  storeAddress: 'Farooka, Sahiwal, Sargodha, Pakistan',
  freeShippingThreshold: 0,
  standardShippingFee: 0,
  isCodEnabled: true,
  isOnlineCardEnabled: false, // Disabled by default until merchant credentials added as instructed
  announcementText: '100% Free Delivery on All Products Across Pakistan • Cash on Delivery • 7-Day Easy Replacement',
  replacementPolicyDays: 7
};
