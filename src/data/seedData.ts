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
    productCount: 13,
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
    productCount: 13,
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
    productCount: 13,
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
    productCount: 13,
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
    productCount: 13,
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
    productCount: 65,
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
  },
{
  "id": "prod-16",
  "name": "Mini Rechargeable Bag Sealing Machine",
  "slug": "mini-rechargeable-bag-sealing-machine",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Portable USB-rechargeable heat sealer for resealing plastic food-storage bags.",
  "description": "Portable USB-rechargeable heat sealer for resealing plastic food-storage bags. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1099,
  "compareAtPrice": 1799,
  "cogs": 798,
  "sku": "SA-016",
  "images": [
    "https://static.markaz.app/pakistan/products/2885-121-748032-product-1.webp",
    "https://static.markaz.app/pakistan/products/2885-121-748032-product-2.webp",
    "https://static.markaz.app/pakistan/products/2885-121-748032-product-3.webp",
    "https://static.markaz.app/pakistan/products/2885-121-748032-product-4.webp",
    "https://static.markaz.app/pakistan/products/2885-121-748032-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v16-std",
      "name": "Standard",
      "sku": "SA-016-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Mini Rechargeable Bag Sealing Machine",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Portable USB-rechargeable heat sealer for resealing plastic food-storage bags",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-17",
  "name": "12 Pcs Silicone Kitchen Utensil Set with Wooden Handles",
  "slug": "12-pcs-silicone-kitchen-utensil-set-with-wooden-handles",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "12-piece non-stick silicone cooking utensil set with wooden handles and holder.",
  "description": "12-piece non-stick silicone cooking utensil set with wooden handles and holder. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2499,
  "compareAtPrice": 3999,
  "cogs": 2167,
  "sku": "SA-017",
  "images": [
    "https://static.markaz.app/pakistan/products/2885-389-748965-product-1.webp",
    "https://static.markaz.app/pakistan/products/2885-389-748965-product-2.webp",
    "https://static.markaz.app/pakistan/products/2885-389-748965-product-3.webp",
    "https://static.markaz.app/pakistan/products/2885-389-748965-product-4.webp",
    "https://static.markaz.app/pakistan/products/2885-389-748965-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v17-std",
      "name": "Standard",
      "sku": "SA-017-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 12 Pcs Silicone Kitchen Utensil Set with Wooden Handles",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "12-piece non-stick silicone cooking utensil set with wooden handles and holder",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-18",
  "name": "Rechargeable 360\u00b0 Arc BBQ Lighter with LED",
  "slug": "rechargeable-360-arc-bbq-lighter-with-led",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Rechargeable flameless arc lighter with LED for kitchen/BBQ use.",
  "description": "Rechargeable flameless arc lighter with LED for kitchen/BBQ use. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1149,
  "compareAtPrice": 1799,
  "cogs": 818,
  "sku": "SA-018",
  "images": [
    "https://static.markaz.app/pakistan/products/239-120-698900-product-1.webp",
    "https://static.markaz.app/pakistan/products/239-120-698900-product-2.webp",
    "https://static.markaz.app/pakistan/products/239-120-698900-product-3.webp",
    "https://static.markaz.app/pakistan/products/239-120-698900-product-4.webp",
    "https://static.markaz.app/pakistan/products/239-120-698900-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v18-std",
      "name": "Standard",
      "sku": "SA-018-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rechargeable 360\u00b0 Arc BBQ Lighter with LED",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rechargeable flameless arc lighter with LED for kitchen/BBQ use",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-19",
  "name": "Digital Spoon Scale with LCD Display",
  "slug": "digital-spoon-scale-with-lcd-display",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Digital measuring spoon scale with LCD display for precise ingredient weighing.",
  "description": "Digital measuring spoon scale with LCD display for precise ingredient weighing. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1649,
  "compareAtPrice": 2599,
  "cogs": 1317,
  "sku": "SA-019",
  "images": [
    "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-1.webp",
    "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-3.webp",
    "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-4.webp",
    "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-5.webp",
    "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-6.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v19-std",
      "name": "Standard",
      "sku": "SA-019-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Digital Spoon Scale with LCD Display",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Digital measuring spoon scale with LCD display for precise ingredient weighing",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-20",
  "name": "Sink Organizer with Liquid Soap Dispenser Sponge Holder",
  "slug": "sink-organizer-with-liquid-soap-dispenser-sponge-holder",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Sink-side organizer combining a liquid soap dispenser with a sponge holder.",
  "description": "Sink-side organizer combining a liquid soap dispenser with a sponge holder. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2249,
  "compareAtPrice": 3599,
  "cogs": 1948,
  "sku": "SA-020",
  "images": [
    "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-4.webp",
    "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v20-std",
      "name": "Standard",
      "sku": "SA-020-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Sink Organizer with Liquid Soap Dispenser Sponge Holder",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Sink-side organizer combining a liquid soap dispenser with a sponge holder",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-21",
  "name": "Automatic Door Closer Punch-Free Black ABS",
  "slug": "automatic-door-closer-punch-free-black-abs",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "Punch-free automatic door closer in black ABS.",
  "description": "Punch-free automatic door closer in black ABS. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1099,
  "compareAtPrice": 1799,
  "cogs": 767,
  "sku": "SA-021",
  "images": [
    "https://static.markaz.app/pakistan/products/594-46-688801-product-1.webp",
    "https://static.markaz.app/pakistan/products/594-46-688801-product-2.webp",
    "https://static.markaz.app/pakistan/products/594-46-688801-product-3.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v21-std",
      "name": "Standard",
      "sku": "SA-021-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Automatic Door Closer Punch-Free Black ABS",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Punch-free automatic door closer in black ABS",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-22",
  "name": "LED Music Bulb with Bluetooth Speaker",
  "slug": "led-music-bulb-with-bluetooth-speaker",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "RGB color-changing LED bulb with built-in Bluetooth speaker and remote control.",
  "description": "RGB color-changing LED bulb with built-in Bluetooth speaker and remote control. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1999,
  "compareAtPrice": 3199,
  "cogs": 1667,
  "sku": "SA-022",
  "images": [
    "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-1.webp",
    "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-2.webp",
    "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-3.webp",
    "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-4.webp",
    "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v22-std",
      "name": "Standard",
      "sku": "SA-022-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x LED Music Bulb with Bluetooth Speaker",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "RGB color-changing LED bulb with built-in Bluetooth speaker and remote control",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-23",
  "name": "Solar Motion Sensor Wall Lamp Black ABS",
  "slug": "solar-motion-sensor-wall-lamp-black-abs",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "Solar-powered outdoor wall lamp with motion sensor.",
  "description": "Solar-powered outdoor wall lamp with motion sensor. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1949,
  "compareAtPrice": 3099,
  "cogs": 1618,
  "sku": "SA-023",
  "images": [
    "https://static.markaz.app/pakistan/products/578-116-467200-product-1.jpg",
    "https://static.markaz.app/pakistan/products/578-116-467200-product-2.jpg",
    "https://static.markaz.app/pakistan/products/578-116-467200-product-3.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v23-std",
      "name": "Standard",
      "sku": "SA-023-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Solar Motion Sensor Wall Lamp Black ABS",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Solar-powered outdoor wall lamp with motion sensor",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-24",
  "name": "3 Pec Tap LED Light With Remote Control",
  "slug": "3-pec-tap-led-light-with-remote-control",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "Pack of 3 cell-operated tap LED lights with remote control.",
  "description": "Pack of 3 cell-operated tap LED lights with remote control. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1749,
  "compareAtPrice": 2799,
  "cogs": 1417,
  "sku": "SA-024",
  "images": [
    "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-2.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v24-std",
      "name": "Standard",
      "sku": "SA-024-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 3 Pec Tap LED Light With Remote Control",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Pack of 3 cell-operated tap LED lights with remote control",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-25",
  "name": "A9 Mini HD Battery IP Camera",
  "slug": "a9-mini-hd-battery-ip-camera",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "Wireless WiFi security camera with SD-card support for home/office monitoring.",
  "description": "Wireless WiFi security camera with SD-card support for home/office monitoring. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2299,
  "compareAtPrice": 3699,
  "cogs": 1967,
  "sku": "SA-025",
  "images": [
    "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-1.webp",
    "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-2.webp",
    "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-3.webp",
    "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-4.webp",
    "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v25-std",
      "name": "Standard",
      "sku": "SA-025-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x A9 Mini HD Battery IP Camera",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Wireless WiFi security camera with SD-card support for home/office monitoring",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-26",
  "name": "Adjustable Plastic Fridge Storage Basket Light Blue",
  "slug": "adjustable-plastic-fridge-storage-basket-light-blue",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Adjustable plastic fridge basket for organizing food items.",
  "description": "Adjustable plastic fridge basket for organizing food items. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 999,
  "compareAtPrice": 1599,
  "cogs": 687,
  "sku": "SA-026",
  "images": [
    "https://static.markaz.app/pakistan/products/594-0-258173-product-1.png",
    "https://static.markaz.app/pakistan/products/594-0-258173-product-2.png",
    "https://static.markaz.app/pakistan/products/594-0-258173-product-3.png",
    "https://static.markaz.app/pakistan/products/594-0-258173-product-4.png"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v26-std",
      "name": "Standard",
      "sku": "SA-026-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Adjustable Plastic Fridge Storage Basket Light Blue",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Adjustable plastic fridge basket for organizing food items",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-27",
  "name": "Gold Metal 2-Tier Makeup Storage Rack",
  "slug": "gold-metal-2-tier-makeup-storage-rack",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Two-tier gold metal rack for makeup/cosmetics storage.",
  "description": "Two-tier gold metal rack for makeup/cosmetics storage. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2449,
  "compareAtPrice": 3899,
  "cogs": 2148,
  "sku": "SA-027",
  "images": [
    "https://static.markaz.app/pakistan/products/1445-56-514927-product-1.jpg",
    "https://static.markaz.app/pakistan/products/1445-56-514927-product-2.jpg",
    "https://static.markaz.app/pakistan/products/1445-56-514927-product-3.jpg",
    "https://static.markaz.app/pakistan/products/1445-56-514927-product-4.jpg",
    "https://static.markaz.app/pakistan/products/1445-56-514927-product-5.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v27-std",
      "name": "Standard",
      "sku": "SA-027-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Gold Metal 2-Tier Makeup Storage Rack",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Two-tier gold metal rack for makeup/cosmetics storage",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-28",
  "name": "Pink Velvet Jewelry Box with Glass Lid",
  "slug": "pink-velvet-jewelry-box-with-glass-lid",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Pink velvet jewelry organizer box with glass lid.",
  "description": "Pink velvet jewelry organizer box with glass lid. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1899,
  "compareAtPrice": 2999,
  "cogs": 1568,
  "sku": "SA-028",
  "images": [
    "https://static.markaz.app/pakistan/products/633-403-438995-product-1.jpg",
    "https://static.markaz.app/pakistan/products/633-403-438995-product-2.jpg",
    "https://static.markaz.app/pakistan/products/633-403-438995-product-3.jpg",
    "https://static.markaz.app/pakistan/products/633-403-438995-product-4.jpg",
    "https://static.markaz.app/pakistan/products/633-403-438995-product-5.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v28-std",
      "name": "Standard",
      "sku": "SA-028-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Pink Velvet Jewelry Box with Glass Lid",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Pink velvet jewelry organizer box with glass lid",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-29",
  "name": "Two Tier Spice Rack for Kitchen Organization",
  "slug": "two-tier-spice-rack-for-kitchen-organization",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Two-tier rack for organizing spice jars in the kitchen.",
  "description": "Two-tier rack for organizing spice jars in the kitchen. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1699,
  "compareAtPrice": 2699,
  "cogs": 1367,
  "sku": "SA-029",
  "images": [
    "https://static.markaz.app/pakistan/products/1675-390-671539-product-1.webp",
    "https://static.markaz.app/pakistan/products/1675-390-671539-product-2.webp",
    "https://static.markaz.app/pakistan/products/1675-390-671539-product-3.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v29-std",
      "name": "Standard",
      "sku": "SA-029-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Two Tier Spice Rack for Kitchen Organization",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Two-tier rack for organizing spice jars in the kitchen",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-30",
  "name": "75L Polyester Laundry Basket for Home Organization",
  "slug": "75l-polyester-laundry-basket-for-home-organization",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Large 75L polyester laundry basket for home organization.",
  "description": "Large 75L polyester laundry basket for home organization. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1349,
  "compareAtPrice": 2199,
  "cogs": 1028,
  "sku": "SA-030",
  "images": [
    "https://static.markaz.app/pakistan/products/2275-377-731486-product-1.webp",
    "https://static.markaz.app/pakistan/products/2275-377-731486-product-2.webp",
    "https://static.markaz.app/pakistan/products/2275-377-731486-product-3.webp",
    "https://static.markaz.app/pakistan/products/2275-377-731486-product-4.webp",
    "https://static.markaz.app/pakistan/products/2275-377-731486-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v30-std",
      "name": "Standard",
      "sku": "SA-030-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 75L Polyester Laundry Basket for Home Organization",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Large 75L polyester laundry basket for home organization",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-31",
  "name": "2 Liter Fast Boil Electric Kettle Stainless Steel",
  "slug": "2-liter-fast-boil-electric-kettle-stainless-steel",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "2-liter stainless-steel fast-boil electric kettle.",
  "description": "2-liter stainless-steel fast-boil electric kettle. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2299,
  "compareAtPrice": 3699,
  "cogs": 1967,
  "sku": "SA-031",
  "images": [
    "https://static.markaz.app/pakistan/products/674-120-659616-product-1.webp",
    "https://static.markaz.app/pakistan/products/674-120-659616-product-2.webp",
    "https://static.markaz.app/pakistan/products/674-120-659616-product-3.webp",
    "https://static.markaz.app/pakistan/products/674-120-659616-product-4.webp",
    "https://static.markaz.app/pakistan/products/674-120-659616-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v31-std",
      "name": "Standard",
      "sku": "SA-031-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 2 Liter Fast Boil Electric Kettle Stainless Steel",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "2-liter stainless-steel fast-boil electric kettle",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-32",
  "name": "NOVA NV-617B Professional Hair Dryer",
  "slug": "nova-nv-617b-professional-hair-dryer",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "1400W professional hair dryer.",
  "description": "1400W professional hair dryer. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2399,
  "compareAtPrice": 3799,
  "cogs": 2067,
  "sku": "SA-032",
  "images": [
    "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-1.webp",
    "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-2.webp",
    "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-3.webp",
    "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-4.webp",
    "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v32-std",
      "name": "Standard",
      "sku": "SA-032-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x NOVA NV-617B Professional Hair Dryer",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "1400W professional hair dryer",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-33",
  "name": "Electric Egg Boiler Red Yellow ABS Kitchen",
  "slug": "electric-egg-boiler-red-yellow-abs-kitchen",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Electric egg boiler in red/yellow ABS for quick boiled eggs.",
  "description": "Electric egg boiler in red/yellow ABS for quick boiled eggs. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1699,
  "compareAtPrice": 2699,
  "cogs": 1358,
  "sku": "SA-033",
  "images": [
    "https://static.markaz.app/pakistan/products/1629-120-664102-product-1.webp",
    "https://static.markaz.app/pakistan/products/1629-120-664102-product-2.webp",
    "https://static.markaz.app/pakistan/products/1629-120-664102-product-3.webp",
    "https://static.markaz.app/pakistan/products/1629-120-664102-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v33-std",
      "name": "Standard",
      "sku": "SA-033-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Electric Egg Boiler Red Yellow ABS Kitchen",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Electric egg boiler in red/yellow ABS for quick boiled eggs",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-34",
  "name": "3-in-1 Portable Mini Vacuum Cleaner AS-228 Handheld Vacuum for Car Home Office",
  "slug": "3-in-1-portable-mini-vacuum-cleaner-as-228-handheld-vacuum-for-car-home-office",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Handheld 3-in-1 portable mini vacuum for car, home and office.",
  "description": "Handheld 3-in-1 portable mini vacuum for car, home and office. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2099,
  "compareAtPrice": 3399,
  "cogs": 1767,
  "sku": "SA-034",
  "images": [
    "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-1.webp",
    "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-2.webp",
    "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-3.webp",
    "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-4.webp",
    "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v34-std",
      "name": "Standard",
      "sku": "SA-034-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 3-in-1 Portable Mini Vacuum Cleaner AS-228 Handheld Vacuum for Car Home Office",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Handheld 3-in-1 portable mini vacuum for car, home and office",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-35",
  "name": "Mini Hair Straightener",
  "slug": "mini-hair-straightener",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Lightweight portable corded mini straightener with ceramic plates and fast heating.",
  "description": "Lightweight portable corded mini straightener with ceramic plates and fast heating. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1249,
  "compareAtPrice": 1999,
  "cogs": 928,
  "sku": "SA-035",
  "images": [
    "https://static.markaz.app/pakistan/products/1533-404-607073-product-1534.webp",
    "https://static.markaz.app/pakistan/products/1533-404-607073-product-1.jpg",
    "https://static.markaz.app/pakistan/products/1533-404-607073-product-2.jpg",
    "https://static.markaz.app/pakistan/products/1533-404-607073-product-3.jpg",
    "https://static.markaz.app/pakistan/products/1533-404-607073-product-4.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v35-std",
      "name": "Standard",
      "sku": "SA-035-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Mini Hair Straightener",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Lightweight portable corded mini straightener with ceramic plates and fast heating",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-36",
  "name": "Silicone Body Scrubber Belt for Bath Shower",
  "slug": "silicone-body-scrubber-belt-for-bath-shower",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Silicone scrubber belt for bath/shower body cleaning.",
  "description": "Silicone scrubber belt for bath/shower body cleaning. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1049,
  "compareAtPrice": 1699,
  "cogs": 723,
  "sku": "SA-036",
  "images": [
    "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v36-std",
      "name": "Standard",
      "sku": "SA-036-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Silicone Body Scrubber Belt for Bath Shower",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Silicone scrubber belt for bath/shower body cleaning",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-37",
  "name": "Modern Rust-Proof Golden Soap Case for Bathroom Kitchen",
  "slug": "modern-rust-proof-golden-soap-case-for-bathroom-kitchen",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Rust-proof golden soap case/holder for bathroom or kitchen.",
  "description": "Rust-proof golden soap case/holder for bathroom or kitchen. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1599,
  "compareAtPrice": 2599,
  "cogs": 1267,
  "sku": "SA-037",
  "images": [
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-4.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v37-std",
      "name": "Standard",
      "sku": "SA-037-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Modern Rust-Proof Golden Soap Case for Bathroom Kitchen",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rust-proof golden soap case/holder for bathroom or kitchen",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-38",
  "name": "Self Adhesive Metal Bathroom Rack Shampoo Holder",
  "slug": "self-adhesive-metal-bathroom-rack-shampoo-holder",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Self-adhesive metal bathroom rack for shampoo/toiletries, no drilling.",
  "description": "Self-adhesive metal bathroom rack for shampoo/toiletries, no drilling. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1399,
  "compareAtPrice": 2199,
  "cogs": 1097,
  "sku": "SA-038",
  "images": [
    "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v38-std",
      "name": "Standard",
      "sku": "SA-038-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Self Adhesive Metal Bathroom Rack Shampoo Holder",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Self-adhesive metal bathroom rack for shampoo/toiletries, no drilling",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-39",
  "name": "Safety Grab Bar Suction Cup White Green Bathroom Use",
  "slug": "safety-grab-bar-suction-cup-white-green-bathroom-use",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Suction-cup safety grab bar for bathroom support.",
  "description": "Suction-cup safety grab bar for bathroom support. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1599,
  "compareAtPrice": 2599,
  "cogs": 1267,
  "sku": "SA-039",
  "images": [
    "https://static.markaz.app/pakistan/products/594-40994-228688-product-1.png",
    "https://static.markaz.app/pakistan/products/594-40994-228688-product-3.png",
    "https://static.markaz.app/pakistan/products/594-40994-228688-product-2.png"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v39-std",
      "name": "Standard",
      "sku": "SA-039-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Safety Grab Bar Suction Cup White Green Bathroom Use",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Suction-cup safety grab bar for bathroom support",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-40",
  "name": "Drain Unclogger 4-Claw Tool For Kitchen Sink Bathroom Drain",
  "slug": "drain-unclogger-4-claw-tool-for-kitchen-sink-bathroom-drain",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "4-claw drain unclogging tool for kitchen sink and bathroom drains.",
  "description": "4-claw drain unclogging tool for kitchen sink and bathroom drains. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1199,
  "compareAtPrice": 1899,
  "cogs": 867,
  "sku": "SA-040",
  "images": [
    "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v40-std",
      "name": "Standard",
      "sku": "SA-040-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Drain Unclogger 4-Claw Tool For Kitchen Sink Bathroom Drain",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "4-claw drain unclogging tool for kitchen sink and bathroom drains",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-24T00:00:00Z",
  "updatedAt": "2026-12-24T00:00:00Z"
},
{
  "id": "prod-41",
  "name": "Collapsible Samosa Maker ABS Plastic",
  "slug": "collapsible-samosa-maker-abs-plastic",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Collapsible mold for making samosas and pastries at home.",
  "description": "Collapsible mold for making samosas and pastries at home. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1099,
  "compareAtPrice": 1799,
  "cogs": 767,
  "sku": "SA-041",
  "images": [
    "https://static.markaz.app/pakistan/products/2134-47-706168-product-1.webp",
    "https://static.markaz.app/pakistan/products/2134-47-706168-product-2.webp",
    "https://static.markaz.app/pakistan/products/2134-47-706168-product-3.webp",
    "https://static.markaz.app/pakistan/products/2134-47-706168-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v41-std",
      "name": "Standard",
      "sku": "SA-041-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Collapsible Samosa Maker ABS Plastic",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Collapsible mold for making samosas and pastries at home",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-42",
  "name": "3-in-1 Knife Sharpener Stainless Steel",
  "slug": "3-in-1-knife-sharpener-stainless-steel",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "3-stage sharpener for dull kitchen knives.",
  "description": "3-stage sharpener for dull kitchen knives. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1049,
  "compareAtPrice": 1699,
  "cogs": 715,
  "sku": "SA-042",
  "images": [
    "https://static.markaz.app/pakistan/products/594-47-384736-product-595.jpg",
    "https://static.markaz.app/pakistan/products/594-47-384736-product-3.jpg",
    "https://static.markaz.app/pakistan/products/594-47-384736-product-4.jpg",
    "https://static.markaz.app/pakistan/products/594-47-384736-product-5.jpg",
    "https://static.markaz.app/pakistan/products/594-47-384736-product-6.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v42-std",
      "name": "Standard",
      "sku": "SA-042-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 3-in-1 Knife Sharpener Stainless Steel",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "3-stage sharpener for dull kitchen knives",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-43",
  "name": "Stainless Steel Lemon Squeezer for Fresh Juice",
  "slug": "stainless-steel-lemon-squeezer-for-fresh-juice",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Hand press for fresh lemon and lime juice.",
  "description": "Hand press for fresh lemon and lime juice. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1099,
  "compareAtPrice": 1799,
  "cogs": 758,
  "sku": "SA-043",
  "images": [
    "https://static.markaz.app/pakistan/products/1629-47-621868-product-1.webp",
    "https://static.markaz.app/pakistan/products/1629-47-621868-product-2.webp",
    "https://static.markaz.app/pakistan/products/1629-47-621868-product-3.webp",
    "https://static.markaz.app/pakistan/products/1629-47-621868-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v43-std",
      "name": "Standard",
      "sku": "SA-043-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Stainless Steel Lemon Squeezer for Fresh Juice",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Hand press for fresh lemon and lime juice",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-44",
  "name": "Large Size Silicon Roti Mat Pastry Fondant Dough Rolling Mat",
  "slug": "large-size-silicon-roti-mat-pastry-fondant-dough-rolling-mat",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Non-stick silicone mat for rolling roti and dough.",
  "description": "Non-stick silicone mat for rolling roti and dough. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1099,
  "compareAtPrice": 1799,
  "cogs": 787,
  "sku": "SA-044",
  "images": [
    "https://static.markaz.app/pakistan/products/1787-380-731358-product-1.webp",
    "https://static.markaz.app/pakistan/products/1787-380-731358-product-2.webp",
    "https://static.markaz.app/pakistan/products/1787-380-731358-product-3.webp",
    "https://static.markaz.app/pakistan/products/1787-380-731358-product-4.webp",
    "https://static.markaz.app/pakistan/products/1787-380-731358-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v44-std",
      "name": "Standard",
      "sku": "SA-044-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Large Size Silicon Roti Mat Pastry Fondant Dough Rolling Mat",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Non-stick silicone mat for rolling roti and dough",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-45",
  "name": "Kitchen Sink Splash Guard Self Adhesive Water Stopper Strip",
  "slug": "kitchen-sink-splash-guard-self-adhesive-water-stopper-strip",
  "category": "kitchen-gadgets",
  "categoryName": "Kitchen Gadgets",
  "shortDescription": "Self-adhesive strip to stop sink water splashing.",
  "description": "Self-adhesive strip to stop sink water splashing. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1049,
  "compareAtPrice": 1699,
  "cogs": 738,
  "sku": "SA-045",
  "images": [
    "https://static.markaz.app/pakistan/products/2885-47-748252-product-1.webp",
    "https://static.markaz.app/pakistan/products/2885-47-748252-product-2.webp",
    "https://static.markaz.app/pakistan/products/2885-47-748252-product-3.webp",
    "https://static.markaz.app/pakistan/products/2885-47-748252-product-4.webp",
    "https://static.markaz.app/pakistan/products/2885-47-748252-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v45-std",
      "name": "Standard",
      "sku": "SA-045-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Kitchen Sink Splash Guard Self Adhesive Water Stopper Strip",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Self-adhesive strip to stop sink water splashing",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-46",
  "name": "Planet Moon Projector Lamp Night Light Room Decor USB",
  "slug": "planet-moon-projector-lamp-night-light-room-decor-usb",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "USB planet and moon projector night lamp for room decor.",
  "description": "USB planet and moon projector night lamp for room decor. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1499,
  "compareAtPrice": 2399,
  "cogs": 1197,
  "sku": "SA-046",
  "images": [
    "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-4.webp",
    "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v46-std",
      "name": "Standard",
      "sku": "SA-046-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Planet Moon Projector Lamp Night Light Room Decor USB",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "USB planet and moon projector night lamp for room decor",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-47",
  "name": "Intelligent Wireless Doorbell Remote Control",
  "slug": "intelligent-wireless-doorbell-remote-control",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "Wireless remote doorbell for home entrance.",
  "description": "Wireless remote doorbell for home entrance. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1599,
  "compareAtPrice": 2599,
  "cogs": 1267,
  "sku": "SA-047",
  "images": [
    "https://static.markaz.app/pakistan/products/1773-105-708370-product-1.webp",
    "https://static.markaz.app/pakistan/products/1773-105-708370-product-2.webp",
    "https://static.markaz.app/pakistan/products/1773-105-708370-product-3.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v47-std",
      "name": "Standard",
      "sku": "SA-047-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Intelligent Wireless Doorbell Remote Control",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Wireless remote doorbell for home entrance",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-48",
  "name": "Weather Forecast Alarm Clock with LED Display and Backlight",
  "slug": "weather-forecast-alarm-clock-with-led-display-and-backlight",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "LED alarm clock with weather and temperature display.",
  "description": "LED alarm clock with weather and temperature display. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1999,
  "compareAtPrice": 3199,
  "cogs": 1650,
  "sku": "SA-048",
  "images": [
    "https://static.markaz.app/pakistan/products/1257-119-654643-product-1.webp",
    "https://static.markaz.app/pakistan/products/1257-119-654643-product-2.webp",
    "https://static.markaz.app/pakistan/products/1257-119-654643-product-3.webp",
    "https://static.markaz.app/pakistan/products/1257-119-654643-product-4.webp",
    "https://static.markaz.app/pakistan/products/1257-119-654643-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v48-std",
      "name": "Standard",
      "sku": "SA-048-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Weather Forecast Alarm Clock with LED Display and Backlight",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "LED alarm clock with weather and temperature display",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-49",
  "name": "Cute Bunny Silicone Night Lamp Rechargeable Multi Color",
  "slug": "cute-bunny-silicone-night-lamp-rechargeable-multi-color",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "Rechargeable multi-color bunny silicone night lamp.",
  "description": "Rechargeable multi-color bunny silicone night lamp. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1999,
  "compareAtPrice": 3199,
  "cogs": 1668,
  "sku": "SA-049",
  "images": [
    "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-1.webp",
    "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-2.webp",
    "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-3.webp",
    "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-4.webp",
    "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v49-std",
      "name": "Standard",
      "sku": "SA-049-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Cute Bunny Silicone Night Lamp Rechargeable Multi Color",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rechargeable multi-color bunny silicone night lamp",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-50",
  "name": "USB Electric Mosquito Killer Lamp White Portable",
  "slug": "usb-electric-mosquito-killer-lamp-white-portable",
  "category": "smart-home",
  "categoryName": "Smart Home",
  "shortDescription": "USB electric mosquito killer lamp for home.",
  "description": "USB electric mosquito killer lamp for home. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1599,
  "compareAtPrice": 2599,
  "cogs": 1290,
  "sku": "SA-050",
  "images": [
    "https://static.markaz.app/pakistan/products/594-121-373264-product-1.jpg",
    "https://static.markaz.app/pakistan/products/594-121-373264-product-2.jpg",
    "https://static.markaz.app/pakistan/products/594-121-373264-product-3.jpg",
    "https://static.markaz.app/pakistan/products/594-121-373264-product-4.jpg",
    "https://static.markaz.app/pakistan/products/594-121-373264-product-5.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v50-std",
      "name": "Standard",
      "sku": "SA-050-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x USB Electric Mosquito Killer Lamp White Portable",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "USB electric mosquito killer lamp for home",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-51",
  "name": "24-Pocket Socks Organizer Box Oxford Fabric",
  "slug": "24-pocket-socks-organizer-box-oxford-fabric",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "24-pocket box for socks and undergarments.",
  "description": "24-pocket box for socks and undergarments. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1199,
  "compareAtPrice": 1899,
  "cogs": 884,
  "sku": "SA-051",
  "images": [
    "https://static.markaz.app/pakistan/products/594-377-441835-product-1.jpg",
    "https://static.markaz.app/pakistan/products/594-377-441835-product-2.jpg",
    "https://static.markaz.app/pakistan/products/594-377-441835-product-3.jpg",
    "https://static.markaz.app/pakistan/products/594-377-441835-product-4.jpg",
    "https://static.markaz.app/pakistan/products/594-377-441835-product-5.jpg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v51-std",
      "name": "Standard",
      "sku": "SA-051-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 24-Pocket Socks Organizer Box Oxford Fabric",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "24-pocket box for socks and undergarments",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-52",
  "name": "Large Swiss-Style Medical Storage Box Organizer",
  "slug": "large-swiss-style-medical-storage-box-organizer",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "First-aid and medicine storage box with handle.",
  "description": "First-aid and medicine storage box with handle. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1499,
  "compareAtPrice": 2399,
  "cogs": 1167,
  "sku": "SA-052",
  "images": [
    "https://static.markaz.app/pakistan/products/691-46-728909-product-1.webp",
    "https://static.markaz.app/pakistan/products/691-46-728909-product-2.webp",
    "https://static.markaz.app/pakistan/products/691-46-728909-product-3.webp",
    "https://static.markaz.app/pakistan/products/691-46-728909-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v52-std",
      "name": "Standard",
      "sku": "SA-052-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Large Swiss-Style Medical Storage Box Organizer",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "First-aid and medicine storage box with handle",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-53",
  "name": "Multipurpose Storage Organizer for Home, Office and Schools",
  "slug": "multipurpose-storage-organizer-for-home-office-and-schools",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Multipurpose organizer for home and office items.",
  "description": "Multipurpose organizer for home and office items. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1399,
  "compareAtPrice": 2199,
  "cogs": 1067,
  "sku": "SA-053",
  "images": [
    "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776001-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v53-std",
      "name": "Standard",
      "sku": "SA-053-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Multipurpose Storage Organizer for Home, Office and Schools",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Multipurpose organizer for home and office items",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-54",
  "name": "Transparent A4 File Storage Box with Handle",
  "slug": "transparent-a4-file-storage-box-with-handle",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "Transparent A4 document and file storage box.",
  "description": "Transparent A4 document and file storage box. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1449,
  "compareAtPrice": 2299,
  "cogs": 1126,
  "sku": "SA-054",
  "images": [
    "https://static.markaz.app/pakistan/products/1257-46-661046-product-1.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661046-product-2.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661046-product-3.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661046-product-4.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661046-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v54-std",
      "name": "Standard",
      "sku": "SA-054-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Transparent A4 File Storage Box with Handle",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Transparent A4 document and file storage box",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-55",
  "name": "3 Layer Rack Shelf Organizer Wooden Shelf Rack",
  "slug": "3-layer-rack-shelf-organizer-wooden-shelf-rack",
  "category": "storage-organizers",
  "categoryName": "Storage & Organizers",
  "shortDescription": "3-layer wooden rack shelf for kitchen and home.",
  "description": "3-layer wooden rack shelf for kitchen and home. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1649,
  "compareAtPrice": 2599,
  "cogs": 1317,
  "sku": "SA-055",
  "images": [
    "https://static.markaz.app/pakistan/products/271-390-739432-product-1.webp",
    "https://static.markaz.app/pakistan/products/271-390-739432-product-2.webp",
    "https://static.markaz.app/pakistan/products/271-390-739432-product-3.webp",
    "https://static.markaz.app/pakistan/products/271-390-739432-product-4.webp",
    "https://static.markaz.app/pakistan/products/271-390-739432-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v55-std",
      "name": "Standard",
      "sku": "SA-055-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 3 Layer Rack Shelf Organizer Wooden Shelf Rack",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "3-layer wooden rack shelf for kitchen and home",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-56",
  "name": "Electric Lint Remover for Clothes & Sweaters",
  "slug": "electric-lint-remover-for-clothes-sweaters",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Electric lint remover for clothes and sweaters.",
  "description": "Electric lint remover for clothes and sweaters. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1499,
  "compareAtPrice": 2399,
  "cogs": 1167,
  "sku": "SA-056",
  "images": [
    "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-4.webp",
    "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v56-std",
      "name": "Standard",
      "sku": "SA-056-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Electric Lint Remover for Clothes & Sweaters",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Electric lint remover for clothes and sweaters",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-57",
  "name": "X-3 Sonic Rechargeable Electric Toothbrush",
  "slug": "x-3-sonic-rechargeable-electric-toothbrush",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Sonic rechargeable electric toothbrush.",
  "description": "Sonic rechargeable electric toothbrush. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 2099,
  "compareAtPrice": 3399,
  "cogs": 1767,
  "sku": "SA-057",
  "images": [
    "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-1.webp",
    "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-2.webp",
    "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-3.webp",
    "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-4.webp",
    "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v57-std",
      "name": "Standard",
      "sku": "SA-057-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x X-3 Sonic Rechargeable Electric Toothbrush",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Sonic rechargeable electric toothbrush",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-58",
  "name": "Portable Turbine Washing Machine",
  "slug": "portable-turbine-washing-machine",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Portable turbine mini washing device for small laundry.",
  "description": "Portable turbine mini washing device for small laundry. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1599,
  "compareAtPrice": 2599,
  "cogs": 1267,
  "sku": "SA-058",
  "images": [
    "https://static.markaz.app/pakistan/products/1472-121-596219-product-1.webp",
    "https://static.markaz.app/pakistan/products/1472-121-596219-product-2.webp",
    "https://static.markaz.app/pakistan/products/1472-121-596219-product-3.webp",
    "https://static.markaz.app/pakistan/products/1472-121-596219-product-4.webp",
    "https://static.markaz.app/pakistan/products/1472-121-596219-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v58-std",
      "name": "Standard",
      "sku": "SA-058-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Portable Turbine Washing Machine",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Portable turbine mini washing device for small laundry",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-59",
  "name": "EMS Butterfly Massager Black Portable Rechargeable",
  "slug": "ems-butterfly-massager-black-portable-rechargeable",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "Portable rechargeable EMS butterfly massager.",
  "description": "Portable rechargeable EMS butterfly massager. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1099,
  "compareAtPrice": 1799,
  "cogs": 783,
  "sku": "SA-059",
  "images": [
    "https://static.markaz.app/pakistan/products/1533-215-621891-product-1534.webp",
    "https://static.markaz.app/pakistan/products/1533-215-621891-product-1535.jpg",
    "https://static.markaz.app/pakistan/products/1533-215-621891-product-1.jpeg",
    "https://static.markaz.app/pakistan/products/1533-215-621891-product-2.jpeg"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v59-std",
      "name": "Standard",
      "sku": "SA-059-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x EMS Butterfly Massager Black Portable Rechargeable",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Portable rechargeable EMS butterfly massager",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-60",
  "name": "Electric Water Pump Dispenser USB Rechargeable Automatic",
  "slug": "electric-water-pump-dispenser-usb-rechargeable-automatic",
  "category": "appliances",
  "categoryName": "Appliances",
  "shortDescription": "USB rechargeable automatic water bottle pump dispenser.",
  "description": "USB rechargeable automatic water bottle pump dispenser. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1899,
  "compareAtPrice": 2999,
  "cogs": 1597,
  "sku": "SA-060",
  "images": [
    "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v60-std",
      "name": "Standard",
      "sku": "SA-060-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Electric Water Pump Dispenser USB Rechargeable Automatic",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "USB rechargeable automatic water bottle pump dispenser",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-61",
  "name": "Modern White Bathroom Towel Rack with 4 Bars",
  "slug": "modern-white-bathroom-towel-rack-with-4-bars",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "4-bar towel rack for bathroom.",
  "description": "4-bar towel rack for bathroom. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1449,
  "compareAtPrice": 2299,
  "cogs": 1136,
  "sku": "SA-061",
  "images": [
    "https://static.markaz.app/pakistan/products/1257-50-654792-product-1.webp",
    "https://static.markaz.app/pakistan/products/1257-50-654792-product-2.webp",
    "https://static.markaz.app/pakistan/products/1257-50-654792-product-3.webp",
    "https://static.markaz.app/pakistan/products/1257-50-654792-product-4.webp",
    "https://static.markaz.app/pakistan/products/1257-50-654792-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v61-std",
      "name": "Standard",
      "sku": "SA-061-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Modern White Bathroom Towel Rack with 4 Bars",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "4-bar towel rack for bathroom",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-62",
  "name": "Modern Toilet Brush & Trash Can Set White Plastic",
  "slug": "modern-toilet-brush-trash-can-set-white-plastic",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Toilet brush with trash can set.",
  "description": "Toilet brush with trash can set. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1749,
  "compareAtPrice": 2799,
  "cogs": 1447,
  "sku": "SA-062",
  "images": [
    "https://static.markaz.app/pakistan/products/1257-46-661169-product-1.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661169-product-2.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661169-product-3.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661169-product-4.webp",
    "https://static.markaz.app/pakistan/products/1257-46-661169-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v62-std",
      "name": "Standard",
      "sku": "SA-062-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Modern Toilet Brush & Trash Can Set White Plastic",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Toilet brush with trash can set",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-63",
  "name": "Premium SUS 304 Stainless Steel Matte Muslim Shower Head Set",
  "slug": "premium-sus-304-stainless-steel-matte-muslim-shower-head-set",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Stainless steel matte Muslim shower head set.",
  "description": "Stainless steel matte Muslim shower head set. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1399,
  "compareAtPrice": 2199,
  "cogs": 1067,
  "sku": "SA-063",
  "images": [
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-1.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-2.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-3.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-4.webp",
    "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-5.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v63-std",
      "name": "Standard",
      "sku": "SA-063-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Premium SUS 304 Stainless Steel Matte Muslim Shower Head Set",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Stainless steel matte Muslim shower head set",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-64",
  "name": "Wall-Mounted Hair Dryer Holder with Plug & Geometric Design",
  "slug": "wall-mounted-hair-dryer-holder-with-plug-geometric-design",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Wall-mounted hair dryer holder with plug slot.",
  "description": "Wall-mounted hair dryer holder with plug slot. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 1599,
  "compareAtPrice": 2599,
  "cogs": 1258,
  "sku": "SA-064",
  "images": [
    "https://static.markaz.app/pakistan/products/1445-50-635950-product-1.webp",
    "https://static.markaz.app/pakistan/products/1445-50-635950-product-2.webp",
    "https://static.markaz.app/pakistan/products/1445-50-635950-product-3.webp",
    "https://static.markaz.app/pakistan/products/1445-50-635950-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v64-std",
      "name": "Standard",
      "sku": "SA-064-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Wall-Mounted Hair Dryer Holder with Plug & Geometric Design",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Wall-mounted hair dryer holder with plug slot",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-65",
  "name": "ABS Plastic Bathroom Mirror Cleaner Wiper",
  "slug": "abs-plastic-bathroom-mirror-cleaner-wiper",
  "category": "bathroom",
  "categoryName": "Bathroom",
  "shortDescription": "Wiper for cleaning bathroom mirrors and glass.",
  "description": "Wiper for cleaning bathroom mirrors and glass. A practical everyday solution for Pakistani homes, delivered to your doorstep with Cash on Delivery. Pay only when your parcel arrives, with a 7-day easy return for peace of mind.",
  "price": 999,
  "compareAtPrice": 1599,
  "cogs": 667,
  "sku": "SA-065",
  "images": [
    "https://static.markaz.app/pakistan/products/2221-121-701801-product-3.webp",
    "https://static.markaz.app/pakistan/products/2221-121-701801-product-1.webp",
    "https://static.markaz.app/pakistan/products/2221-121-701801-product-2.webp",
    "https://static.markaz.app/pakistan/products/2221-121-701801-product-5.webp",
    "https://static.markaz.app/pakistan/products/2221-121-701801-product-4.webp"
  ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v65-std",
      "name": "Standard",
      "sku": "SA-065-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x ABS Plastic Bathroom Mirror Cleaner Wiper",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Wiper for cleaning bathroom mirrors and glass",
    "Easy to use at home, no complicated setup",
    "Compact, space-saving design",
    "Cash on Delivery all over Pakistan",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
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
