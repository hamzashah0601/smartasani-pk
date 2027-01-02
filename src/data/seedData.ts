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
    productCount: 53,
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
    productCount: 53,
    displayOrder: 2,
    isPublished: true,
    iconName: 'Home'
  },
  {
    id: 'cat-smart',
    slug: 'smart-home',
    name: 'Smart Home',
    description: 'Motion sensors, wireless touch controls, and automated problem solvers.',
    image: '/images/product_motion_sensor_light_1793262566362.jpg',
    productCount: 53,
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
    productCount: 53,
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
    productCount: 53,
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
    productCount: 53,
    displayOrder: 6,
    isPublished: true,
    iconName: 'Sun'
  },
  {
    id: 'cat-bathroom',
    slug: 'bathroom',
    name: 'Bathroom',
    description: 'Water-saving shower heads, toothpaste dispensers, and silicone mats.',
    image: '/images/banner_home_decor_1793262567058.jpg',
    productCount: 53,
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
    productCount: 53,
    displayOrder: 8,
    isPublished: true,
    iconName: 'Monitor'
  },
  {
    id: 'cat-deals',
    slug: 'deals',
    name: 'Deals',
    description: 'Super value bundles and clearance discounts on trending gadgets.',
    image: '/images/hero_smart_kitchen_1793262564487.jpg',
    productCount: 424,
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
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3445-120-MZ3445200204BT-792677001-product-1.webp#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg",
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/57-5364-31167-product-1.jpg#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-5.webp",
      "https://static.markaz.app/pakistan/products/3147-47-MZ3147200003DAZZIN-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-4.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200027SSMT-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3445-121-MZ3445200219BT-794407001-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/578-116-472976-product-4.jpg",
      "https://static.markaz.app/pakistan/products/578-116-472976-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/578-116-472976-product-2.jpg#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/133-46-315104-product-4.jpg",
      "https://static.markaz.app/pakistan/products/133-46-315104-product-1.webp",
      "https://static.markaz.app/pakistan/products/133-46-315104-product-1.jpg#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/594-377-638304-product-3.webp",
      "https://static.markaz.app/pakistan/products/594-377-638304-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-377-638304-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-377-638304-product-3.webp#sa-view-3"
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
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/360-34342-187978-product-2.jpeg#sa-view-4"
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
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-5.webp",
      "https://static.markaz.app/pakistan/products/1533-120-690814-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-379-693291-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/2361-50-MZ2361200158ADES-761638001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-4.webp",
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1675-50-626615-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-50-690749-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/2885-121-748032-product-5.webp",
      "https://static.markaz.app/pakistan/products/2885-121-748032-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/2885-389-748965-product-5.webp",
      "https://static.markaz.app/pakistan/products/2885-389-748965-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/239-120-698900-product-5.webp",
      "https://static.markaz.app/pakistan/products/239-120-698900-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-6.webp",
      "https://static.markaz.app/pakistan/products/2629-47-MZ2629200042ZZJJOETR-779965001-product-7.webp"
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
      "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3148-47-MZ3148200078PMHEAY-784406001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/594-46-688801-product-3.webp",
      "https://static.markaz.app/pakistan/products/594-46-688801-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-688801-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-46-688801-product-3.webp#sa-view-3"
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
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200161ADES-761653001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/578-116-467200-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-116-467200-product-1.webp",
      "https://static.markaz.app/pakistan/products/578-116-467200-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/578-116-467200-product-2.jpg#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3609-116-MZ3609200006HZAS-783013001-product-2.webp#sa-view-4"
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
      "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-212-MZ2361200153ADES-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/594-0-258173-product-4.png",
      "https://static.markaz.app/pakistan/products/594-0-258173-product-1.png#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-0-258173-product-2.png#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/1445-56-514927-product-5.jpg",
      "https://static.markaz.app/pakistan/products/1445-56-514927-product-1.jpg#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/633-403-438995-product-5.jpg",
      "https://static.markaz.app/pakistan/products/633-403-438995-product-6.jpg"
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
      "https://static.markaz.app/pakistan/products/1675-390-671539-product-3.webp",
      "https://static.markaz.app/pakistan/products/1675-390-671539-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1675-390-671539-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1675-390-671539-product-3.webp#sa-view-3"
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
      "https://static.markaz.app/pakistan/products/2275-377-731486-product-5.webp",
      "https://static.markaz.app/pakistan/products/2275-377-731486-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/674-120-659616-product-5.webp",
      "https://static.markaz.app/pakistan/products/674-120-659616-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-48-MZ2361200219ADES-764806001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1629-120-664102-product-4.webp",
      "https://static.markaz.app/pakistan/products/1629-120-664102-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1629-120-664102-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-121-MZ2361200152ADES-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1533-404-607073-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1533-404-607073-product-1534.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3719-50-MZ3719200004RLMTOL-785710001-product-4.webp#sa-view-3"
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
      "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3192-50-MZ3192200007PEMTPK-763826001-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3157-50-MZ3157200179AAOESE-793949001-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/594-40994-228688-product-2.png",
      "https://static.markaz.app/pakistan/products/594-40994-228688-product-1.png#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-40994-228688-product-3.png#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-40994-228688-product-2.png#sa-view-3"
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
      "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3872-46-MZ3872200021HLMN-792884001-product-1.webp#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/2134-47-706168-product-4.webp",
      "https://static.markaz.app/pakistan/products/2134-47-706168-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2134-47-706168-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/594-47-384736-product-6.jpg",
      "https://static.markaz.app/pakistan/products/594-47-384736-product-7.jpg"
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
      "https://static.markaz.app/pakistan/products/1629-47-621868-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/1629-47-621868-product-2.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/1629-47-621868-product-3.webp#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/1787-380-731358-product-5.webp",
      "https://static.markaz.app/pakistan/products/1787-380-731358-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/2885-47-748252-product-5.webp",
      "https://static.markaz.app/pakistan/products/2885-47-748252-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200093HLMN-794395001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1773-105-708370-product-3.webp",
      "https://static.markaz.app/pakistan/products/1773-105-708370-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1773-105-708370-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1773-105-708370-product-3.webp#sa-view-3"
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
      "https://static.markaz.app/pakistan/products/1257-119-654643-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-119-654643-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2203-408-MZ2203200028BYERPS-770260001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/594-121-373264-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/594-121-373264-product-2.jpg#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/594-377-441835-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/594-377-441835-product-2.jpg#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/691-46-728909-product-4.webp",
      "https://static.markaz.app/pakistan/products/691-46-728909-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/691-46-728909-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776002-product-1.webp",
      "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3759-377-MZ3759200001HITS-786776001-product-2.webp#sa-view-5"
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
      "https://static.markaz.app/pakistan/products/1257-46-661046-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-46-661046-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/271-390-739432-product-5.webp",
      "https://static.markaz.app/pakistan/products/271-390-739432-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3147-121-MZ3147200048DAZZIN-780788001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-241-MZ2361200294ADES-782708001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1472-121-596219-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-121-596219-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-121-596219-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-121-596219-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1472-121-596219-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1472-121-596219-product-3.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/1533-215-621891-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1533-215-621891-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1533-215-621891-product-4.jpeg"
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
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200044HLMN-793748001-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/1257-50-654792-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-50-654792-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1257-46-661169-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-46-661169-product-1.webp#sa-view-1"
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
      "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3192-50-MZ3192200004PEMTPK-762019001-product-6.webp"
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
      "https://static.markaz.app/pakistan/products/1445-50-635950-product-4.webp",
      "https://static.markaz.app/pakistan/products/1445-50-635950-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1445-50-635950-product-2.webp#sa-view-2"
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
      "https://static.markaz.app/pakistan/products/2221-121-701801-product-4.webp",
      "https://static.markaz.app/pakistan/products/2221-121-701801-product-6.webp"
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
},
{
  "id": "prod-66",
  "name": "Ayat Ul Kursi Wall Art Set Gold Frame 3Pc Modern Decor",
  "slug": "ayat-ul-kursi-wall-art-set-gold-frame-3pc-modern-decor",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "3-piece wooden Ayat Ul Kursi wall art set with gold frame and butterfly motifs.",
  "description": "3-piece wooden Ayat Ul Kursi wall art set with gold frame and butterfly motifs. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1248,
  "compareAtPrice": 1848,
  "cogs": 948,
  "sku": "SA-066",
  "images": [
      "https://static.markaz.app/pakistan/products/1433-275-597848-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-597848-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1433-275-597848-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1433-275-597848-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1433-275-597848-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1433-275-597848-product-3.jpeg#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v66-std",
      "name": "Standard",
      "sku": "SA-066-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Ayat Ul Kursi Wall Art Set Gold Frame 3Pc Modern Decor",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "3-piece wooden Ayat Ul Kursi wall art set with gold frame and butterfly motifs.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-67",
  "name": "Islamic Calligraphy Wall Art Set Black Gold 3D MDF 8x8",
  "slug": "islamic-calligraphy-wall-art-set-black-gold-3d-mdf-8x8",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Black and gold 3D Islamic calligraphy wall art set, 3 round MDF pieces 8x8 inches.",
  "description": "Black and gold 3D Islamic calligraphy wall art set, 3 round MDF pieces 8x8 inches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1317,
  "compareAtPrice": 1917,
  "cogs": 1017,
  "sku": "SA-067",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-666909-product-1.webp",
      "https://static.markaz.app/pakistan/products/1261-275-666909-product-2.webp",
      "https://static.markaz.app/pakistan/products/1261-275-666909-product-3.webp",
      "https://static.markaz.app/pakistan/products/1261-275-666909-product-4.webp",
      "https://static.markaz.app/pakistan/products/1261-275-666909-product-5.webp",
      "https://static.markaz.app/pakistan/products/1261-275-666909-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v67-std",
      "name": "Standard",
      "sku": "SA-067-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Islamic Calligraphy Wall Art Set Black Gold 3D MDF 8x8",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Black and gold 3D Islamic calligraphy wall art set, 3 round MDF pieces 8x8 inches.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-68",
  "name": "Ramadan Mubarak Islamic Wall Art Black Wooden Decor 11.5",
  "slug": "ramadan-mubarak-islamic-wall-art-black-wooden-decor-11-5",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Black MDF Ramadan Mubarak wall decor with crescent and calligraphy, 11.5 inches.",
  "description": "Black MDF Ramadan Mubarak wall decor with crescent and calligraphy, 11.5 inches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1317,
  "compareAtPrice": 1917,
  "cogs": 1017,
  "sku": "SA-068",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-498329-product-1262.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-498329-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-498329-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-498329-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-498329-product-5.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-498329-product-1262.jpg#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v68-std",
      "name": "Standard",
      "sku": "SA-068-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Ramadan Mubarak Islamic Wall Art Black Wooden Decor 11.5",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Black MDF Ramadan Mubarak wall decor with crescent and calligraphy, 11.5 inches.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-69",
  "name": "Set of 3 Floral Wall Frames Teal Butterflies MDF Decor",
  "slug": "set-of-3-floral-wall-frames-teal-butterflies-mdf-decor",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Set of 3 teal floral MDF wall frames with golden butterflies.",
  "description": "Set of 3 teal floral MDF wall frames with golden butterflies. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1317,
  "compareAtPrice": 1917,
  "cogs": 1017,
  "sku": "SA-069",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-672113-product-1.webp",
      "https://static.markaz.app/pakistan/products/1261-275-672113-product-2.webp",
      "https://static.markaz.app/pakistan/products/1261-275-672113-product-3.webp",
      "https://static.markaz.app/pakistan/products/1261-275-672113-product-4.webp",
      "https://static.markaz.app/pakistan/products/1261-275-672113-product-5.webp",
      "https://static.markaz.app/pakistan/products/1261-275-672113-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v69-std",
      "name": "Standard",
      "sku": "SA-069-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Set of 3 Floral Wall Frames Teal Butterflies MDF Decor",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Set of 3 teal floral MDF wall frames with golden butterflies.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-70",
  "name": "Multicolor Abstract Wall Art Set of 4 for Home Decor",
  "slug": "multicolor-abstract-wall-art-set-of-4-for-home-decor",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Multicolor abstract wooden wall art set of 4 with motivational quotes.",
  "description": "Multicolor abstract wooden wall art set of 4 with motivational quotes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1248,
  "compareAtPrice": 1848,
  "cogs": 948,
  "sku": "SA-070",
  "images": [
      "https://static.markaz.app/pakistan/products/1433-275-595086-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-595086-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-595086-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-595086-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1433-275-595086-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1433-275-595086-product-3.jpg#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v70-std",
      "name": "Standard",
      "sku": "SA-070-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Multicolor Abstract Wall Art Set of 4 for Home Decor",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Multicolor abstract wooden wall art set of 4 with motivational quotes.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-71",
  "name": "Islamic Verse Design Wall Frame",
  "slug": "islamic-verse-design-wall-frame",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Set of 6 multicolor MDF wood Islamic verse wall frames, each 8 x 11 inches, for living room, bedroom or prayer space.",
  "description": "Set of 6 multicolor MDF wood Islamic verse wall frames, each 8 x 11 inches, for living room, bedroom or prayer space. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1517,
  "compareAtPrice": 2117,
  "cogs": 1217,
  "sku": "SA-071",
  "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200016DOTZ-783639001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200016DOTZ-783639001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200016DOTZ-783639001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200016DOTZ-783639001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200016DOTZ-783639001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200016DOTZ-783639001-product-1.webp#sa-view-5"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v71-std",
      "name": "Standard",
      "sku": "SA-071-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Islamic Verse Design Wall Frame",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Set of 6 multicolor MDF wood Islamic verse wall frames, each 8 x 11 inches, for living room, bedroom or prayer space.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-72",
  "name": "3D Floral Wall Art Set 3 Pcs MDF Brown",
  "slug": "3d-floral-wall-art-set-3-pcs-mdf-brown",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "3-piece laser-cut 3D floral MDF wall art in brown finish, each frame 10.5 x 6 inches, total span about 22 inches wide.",
  "description": "3-piece laser-cut 3D floral MDF wall art in brown finish, each frame 10.5 x 6 inches, total span about 22 inches wide. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1217,
  "compareAtPrice": 1817,
  "cogs": 917,
  "sku": "SA-072",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-493190-product-1262.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-493190-product-1266.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-493190-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-493190-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-493190-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-493190-product-1262.jpg#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v72-std",
      "name": "Standard",
      "sku": "SA-072-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 3D Floral Wall Art Set 3 Pcs MDF Brown",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "3-piece laser-cut 3D floral MDF wall art in brown finish, each frame 10.5 x 6 inches, total span about 22 inches wide.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-73",
  "name": "Islamic Wall Art Set of 2 Bismillah Alhamdulillah Wooden Decor",
  "slug": "islamic-wall-art-set-of-2-bismillah-alhamdulillah-wooden-decor",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Set of 2 MDF wooden pieces 'Start With Bismillah' and 'End With Alhamdulillah' in black and yellow, each 12 x 5 inches.",
  "description": "Set of 2 MDF wooden pieces 'Start With Bismillah' and 'End With Alhamdulillah' in black and yellow, each 12 x 5 inches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1417,
  "compareAtPrice": 2017,
  "cogs": 1117,
  "sku": "SA-073",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-675250-product-1.webp",
      "https://static.markaz.app/pakistan/products/1261-275-675250-product-2.webp",
      "https://static.markaz.app/pakistan/products/1261-275-675250-product-3.webp",
      "https://static.markaz.app/pakistan/products/1261-275-675250-product-4.webp",
      "https://static.markaz.app/pakistan/products/1261-275-675250-product-5.webp",
      "https://static.markaz.app/pakistan/products/1261-275-675250-product-1.webp#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v73-std",
      "name": "Standard",
      "sku": "SA-073-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Islamic Wall Art Set of 2 Bismillah Alhamdulillah Wooden Decor",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Set of 2 MDF wooden pieces 'Start With Bismillah' and 'End With Alhamdulillah' in black and yellow, each 12 x 5 inches.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-74",
  "name": "Set of 6 Motivational Wall Art Frames Modern Design Multicolor",
  "slug": "set-of-6-motivational-wall-art-frames-modern-design-multicolor",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Set of 6 multicolor motivational sticky canvas/photo-tile frames, each 8 x 11 inches, for home or office walls.",
  "description": "Set of 6 multicolor motivational sticky canvas/photo-tile frames, each 8 x 11 inches, for home or office walls. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1608,
  "compareAtPrice": 2208,
  "cogs": 1308,
  "sku": "SA-074",
  "images": [
      "https://static.markaz.app/pakistan/products/1433-275-603560-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-603560-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-603560-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1433-275-603560-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1433-275-603560-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1433-275-603560-product-3.jpg#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v74-std",
      "name": "Standard",
      "sku": "SA-074-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Set of 6 Motivational Wall Art Frames Modern Design Multicolor",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Set of 6 multicolor motivational sticky canvas/photo-tile frames, each 8 x 11 inches, for home or office walls.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-75",
  "name": "Allah Muhammad Wall Frame Set Wooden Islamic Decor",
  "slug": "allah-muhammad-wall-frame-set-wooden-islamic-decor",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "2-piece wooden Allah Muhammad wall frame set with Arabic calligraphy, multicolor, each 8 x 11 inches.",
  "description": "2-piece wooden Allah Muhammad wall frame set with Arabic calligraphy, multicolor, each 8 x 11 inches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1088,
  "compareAtPrice": 1688,
  "cogs": 788,
  "sku": "SA-075",
  "images": [
      "https://static.markaz.app/pakistan/products/1433-275-595085-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1433-275-595085-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1433-275-595085-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1433-275-595085-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1433-275-595085-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/1433-275-595085-product-2.jpeg#sa-view-4"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v75-std",
      "name": "Standard",
      "sku": "SA-075-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Allah Muhammad Wall Frame Set Wooden Islamic Decor",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "2-piece wooden Allah Muhammad wall frame set with Arabic calligraphy, multicolor, each 8 x 11 inches.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-76",
  "name": "Sabr Shukar Calligraphy Wall Art - 4 Pcs Black MDF Decorative Set",
  "slug": "sabr-shukar-calligraphy-wall-art-4-pcs-black-mdf-decorative-set",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "4-piece black MDF Sabr Shukar calligraphy wall art set that adds texture and a trendy look to living rooms and bedrooms.",
  "description": "4-piece black MDF Sabr Shukar calligraphy wall art set that adds texture and a trendy look to living rooms and bedrooms. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1217,
  "compareAtPrice": 1817,
  "cogs": 917,
  "sku": "SA-076",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-473573-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-473573-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-473573-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-473573-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-473573-product-5.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-473573-product-6.jpg"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v76-std",
      "name": "Standard",
      "sku": "SA-076-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Sabr Shukar Calligraphy Wall Art - 4 Pcs Black MDF Decorative Set",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "4-piece black MDF Sabr Shukar calligraphy wall art set that adds texture and a trendy look to living rooms and bedrooms.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-77",
  "name": "Rectangular Shape Floating Wall Shelves",
  "slug": "rectangular-shape-floating-wall-shelves",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "Set of 3 black rectangular floating wall shelves, 4 x 11 inches, for plants, decor pieces and small display items.",
  "description": "Set of 3 black rectangular floating wall shelves, 4 x 11 inches, for plants, decor pieces and small display items. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1267,
  "compareAtPrice": 1867,
  "cogs": 967,
  "sku": "SA-077",
  "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200018DOTZ-783642001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200018DOTZ-783642001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200018DOTZ-783642001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200018DOTZ-783642001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200018DOTZ-783642001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200018DOTZ-783642001-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v77-std",
      "name": "Standard",
      "sku": "SA-077-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rectangular Shape Floating Wall Shelves",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Set of 3 black rectangular floating wall shelves, 4 x 11 inches, for plants, decor pieces and small display items.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-78",
  "name": "3D Bless Home Wooden Wall Art Set Black White MDF",
  "slug": "3d-bless-home-wooden-wall-art-set-black-white-mdf",
  "category": "home-decor",
  "categoryName": "Home Decor",
  "shortDescription": "6-piece black and white MDF 3D wall art spelling 'Bless this HOME and all who enter', overall about 40 x 12 inches.",
  "description": "6-piece black and white MDF 3D wall art spelling 'Bless this HOME and all who enter', overall about 40 x 12 inches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1667,
  "compareAtPrice": 2267,
  "cogs": 1367,
  "sku": "SA-078",
  "images": [
      "https://static.markaz.app/pakistan/products/1261-275-487153-product-1262.jpg",
      "https://static.markaz.app/pakistan/products/1261-275-487153-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1261-275-487153-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1261-275-487153-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1261-275-487153-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/1261-275-487153-product-6.jpeg"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v78-std",
      "name": "Standard",
      "sku": "SA-078-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 3D Bless Home Wooden Wall Art Set Black White MDF",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "6-piece black and white MDF 3D wall art spelling 'Bless this HOME and all who enter', overall about 40 x 12 inches.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-79",
  "name": "Rechargeable Wireless LED Light Set With Remote Control",
  "slug": "rechargeable-wireless-led-light-set-with-remote-control",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "3 rechargeable wireless LED puck lights with remote, USB charging and adhesive pads.",
  "description": "3 rechargeable wireless LED puck lights with remote, USB charging and adhesive pads. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1998,
  "compareAtPrice": 2598,
  "cogs": 1698,
  "sku": "SA-079",
  "images": [
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200028SSMT-product-1.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200028SSMT-product-2.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200028SSMT-product-3.webp",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200028SSMT-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200028SSMT-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2783-408-MZ2783200028SSMT-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v79-std",
      "name": "Standard",
      "sku": "SA-079-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rechargeable Wireless LED Light Set With Remote Control",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "3 rechargeable wireless LED puck lights with remote, USB charging and adhesive pads.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-80",
  "name": "LED Ambient Night Light USB Charging Cable",
  "slug": "led-ambient-night-light-usb-charging-cable",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "USB LED ambient ring night light with soft glow for bedroom and desk.",
  "description": "USB LED ambient ring night light with soft glow for bedroom and desk. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1097,
  "compareAtPrice": 1697,
  "cogs": 797,
  "sku": "SA-080",
  "images": [
      "https://static.markaz.app/pakistan/products/3384-116-MZ3384200067ZFTHBYTU-795554001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3384-116-MZ3384200067ZFTHBYTU-795554001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3384-116-MZ3384200067ZFTHBYTU-795554001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3384-116-MZ3384200067ZFTHBYTU-795554001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3384-116-MZ3384200067ZFTHBYTU-795554001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3384-116-MZ3384200067ZFTHBYTU-795554001-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v80-std",
      "name": "Standard",
      "sku": "SA-080-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x LED Ambient Night Light USB Charging Cable",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "USB LED ambient ring night light with soft glow for bedroom and desk.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-81",
  "name": "Rechargeable Table Lamp",
  "slug": "rechargeable-table-lamp",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Rechargeable ABS table lamp for bedroom, study and desk use.",
  "description": "Rechargeable ABS table lamp for bedroom, study and desk use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2468,
  "compareAtPrice": 3068,
  "cogs": 2168,
  "sku": "SA-081",
  "images": [
      "https://static.markaz.app/pakistan/products/3599-408-MZ3599200019EECESP-783929001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3599-408-MZ3599200019EECESP-783929001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3599-408-MZ3599200019EECESP-783929001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3599-408-MZ3599200019EECESP-783929001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3599-408-MZ3599200019EECESP-783929001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3599-408-MZ3599200019EECESP-783929001-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v81-std",
      "name": "Standard",
      "sku": "SA-081-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rechargeable Table Lamp",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rechargeable ABS table lamp for bedroom, study and desk use.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-82",
  "name": "Zoomable Rechargeable LED Torch Light Black Aluminum Waterproof",
  "slug": "zoomable-rechargeable-led-torch-light-black-aluminum-waterproof",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Zoomable rechargeable LED torch, aluminum body, waterproof design.",
  "description": "Zoomable rechargeable LED torch, aluminum body, waterproof design. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1328,
  "compareAtPrice": 1928,
  "cogs": 1028,
  "sku": "SA-082",
  "images": [
      "https://static.markaz.app/pakistan/products/578-116-447107-product-1.jpg",
      "https://static.markaz.app/pakistan/products/578-116-447107-product-2.jpg",
      "https://static.markaz.app/pakistan/products/578-116-447107-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-116-447107-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/578-116-447107-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/578-116-447107-product-3.jpg#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v82-std",
      "name": "Standard",
      "sku": "SA-082-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Zoomable Rechargeable LED Torch Light Black Aluminum Waterproof",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Zoomable rechargeable LED torch, aluminum body, waterproof design.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-83",
  "name": "Bluetooth LED Night Light with Remote Control",
  "slug": "bluetooth-led-night-light-with-remote-control",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Bluetooth LED night light with speaker, remote and 16 color options.",
  "description": "Bluetooth LED night light with speaker, remote and 16 color options. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1447,
  "compareAtPrice": 2047,
  "cogs": 1147,
  "sku": "SA-083",
  "images": [
      "https://static.markaz.app/pakistan/products/674-408-672772-product-1.webp",
      "https://static.markaz.app/pakistan/products/674-408-672772-product-2.webp",
      "https://static.markaz.app/pakistan/products/674-408-672772-product-4.webp",
      "https://static.markaz.app/pakistan/products/674-408-672772-product-5.webp",
      "https://static.markaz.app/pakistan/products/674-408-672772-product-6.webp",
      "https://static.markaz.app/pakistan/products/674-408-672772-product-7.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v83-std",
      "name": "Standard",
      "sku": "SA-083-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Bluetooth LED Night Light with Remote Control",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Bluetooth LED night light with speaker, remote and 16 color options.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-84",
  "name": "Luxury LED Moon Lamp Star Light \u2013 Elegant Decorative Night Lamp for Bedroom, Living Room & Gift Giving",
  "slug": "luxury-led-moon-lamp-star-light-elegant-decorative-night-lamp-for-bedroom-living",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Star-shaped decorative LED night lamp with golden stand, soft warm/multicolor glow, Type-C charging, 600mAh battery; ABS plastic, 10x10x16cm, for bedroom/living room/gifting.",
  "description": "Star-shaped decorative LED night lamp with golden stand, soft warm/multicolor glow, Type-C charging, 600mAh battery; ABS plastic, 10x10x16cm, for bedroom/living room/gifting. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1567,
  "compareAtPrice": 2167,
  "cogs": 1267,
  "sku": "SA-084",
  "images": [
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200167ADES-761767001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200167ADES-761767001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200167ADES-761767001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200167ADES-761767001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200167ADES-761767001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-116-MZ2361200167ADES-761767001-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v84-std",
      "name": "Standard",
      "sku": "SA-084-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Luxury LED Moon Lamp Star Light \u2013 Elegant Decorative Night Lamp for Bedroom, Living Room & Gift Giving",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Star-shaped decorative LED night lamp with golden stand, soft warm/multicolor glow, Type-C charging, 600mAh battery; ABS plastic, 10x10x16cm, for bedroom/living room/gifting.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-85",
  "name": "Moon & Planet Projector \u2013 USB LED Night Lamp",
  "slug": "moon-planet-projector-usb-led-night-lamp",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "USB LED night lamp/projector in black ABS plastic; package includes 1 night lamp, listed length 11 inches.",
  "description": "USB LED night lamp/projector in black ABS plastic; package includes 1 night lamp, listed length 11 inches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1728,
  "compareAtPrice": 2328,
  "cogs": 1428,
  "sku": "SA-085",
  "images": [
      "https://static.markaz.app/pakistan/products/3428-408-MZ3428200044AAWE-774955001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3428-408-MZ3428200044AAWE-774955001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3428-408-MZ3428200044AAWE-774955001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3428-408-MZ3428200044AAWE-774955001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3428-408-MZ3428200044AAWE-774955001-product-6.webp",
      "https://static.markaz.app/pakistan/products/3428-408-MZ3428200044AAWE-774955001-product-1.webp#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v85-std",
      "name": "Standard",
      "sku": "SA-085-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Moon & Planet Projector \u2013 USB LED Night Lamp",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "USB LED night lamp/projector in black ABS plastic; package includes 1 night lamp, listed length 11 inches.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-86",
  "name": "Rechargeable LED Night Light",
  "slug": "rechargeable-led-night-light",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Rechargeable multicolor LED night light in plastic; package includes 1 LED night light. Page showed only 4 left at verification.",
  "description": "Rechargeable multicolor LED night light in plastic; package includes 1 LED night light. Page showed only 4 left at verification. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1567,
  "compareAtPrice": 2167,
  "cogs": 1267,
  "sku": "SA-086",
  "images": [
      "https://static.markaz.app/pakistan/products/3501-408-MZ3501200072SIES-782452001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3501-408-MZ3501200072SIES-782452001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3501-408-MZ3501200072SIES-782452001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3501-408-MZ3501200072SIES-782452001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3501-408-MZ3501200072SIES-782452001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3501-408-MZ3501200072SIES-782452001-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v86-std",
      "name": "Standard",
      "sku": "SA-086-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rechargeable LED Night Light",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rechargeable multicolor LED night light in plastic; package includes 1 LED night light. Page showed only 4 left at verification.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-87",
  "name": "USB Rechargeable Desk Lamp with LCD Calendar & Eye Protection",
  "slug": "usb-rechargeable-desk-lamp-with-lcd-calendar-eye-protection",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Foldable USB-rechargeable desk lamp with built-in LCD calendar and eye-protection LED lighting for study/work; compact white design.",
  "description": "Foldable USB-rechargeable desk lamp with built-in LCD calendar and eye-protection LED lighting for study/work; compact white design. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2435,
  "compareAtPrice": 3035,
  "cogs": 2135,
  "sku": "SA-087",
  "images": [
      "https://static.markaz.app/pakistan/products/1257-116-656974-product-1.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656974-product-2.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656974-product-3.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656974-product-4.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656974-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656974-product-1.webp#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v87-std",
      "name": "Standard",
      "sku": "SA-087-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x USB Rechargeable Desk Lamp with LCD Calendar & Eye Protection",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Foldable USB-rechargeable desk lamp with built-in LCD calendar and eye-protection LED lighting for study/work; compact white design.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-88",
  "name": "100 LED Solar Motion Sensor Wall Light",
  "slug": "100-led-solar-motion-sensor-wall-light",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Black ABS solar wall light with motion sensor and 100 LEDs; package includes 1 solar sensor lamp for outdoor/wall use.",
  "description": "Black ABS solar wall light with motion sensor and 100 LEDs; package includes 1 solar sensor lamp for outdoor/wall use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1618,
  "compareAtPrice": 2218,
  "cogs": 1318,
  "sku": "SA-088",
  "images": [
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000139WRSR-787100001-product-1.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000139WRSR-787100001-product-3.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000139WRSR-787100001-product-4.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000139WRSR-787100001-product-5.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000139WRSR-787100001-product-6.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000139WRSR-787100001-product-1.webp#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v88-std",
      "name": "Standard",
      "sku": "SA-088-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 100 LED Solar Motion Sensor Wall Light",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Black ABS solar wall light with motion sensor and 100 LEDs; package includes 1 solar sensor lamp for outdoor/wall use.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-89",
  "name": "Solar Motion Sensor Street Light",
  "slug": "solar-motion-sensor-street-light",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Black ABS solar street/wall light with motion sensor; package includes 1 solar sensor lamp.",
  "description": "Black ABS solar street/wall light with motion sensor; package includes 1 solar sensor lamp. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2088,
  "compareAtPrice": 2688,
  "cogs": 1788,
  "sku": "SA-089",
  "images": [
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000135WRSR-774929001-product-1.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000135WRSR-774929001-product-2.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000135WRSR-774929001-product-3.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000135WRSR-774929001-product-5.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000135WRSR-774929001-product-6.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000135WRSR-774929001-product-7.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v89-std",
      "name": "Standard",
      "sku": "SA-089-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Solar Motion Sensor Street Light",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Black ABS solar street/wall light with motion sensor; package includes 1 solar sensor lamp.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-90",
  "name": "Hurry Bolt Solar Lamp 25W Bright White Light",
  "slug": "hurry-bolt-solar-lamp-25w-bright-white-light",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "25W rechargeable solar emergency lamp in black ABS plastic with bright white light; package includes 1 emergency light.",
  "description": "25W rechargeable solar emergency lamp in black ABS plastic with bright white light; package includes 1 emergency light. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2367,
  "compareAtPrice": 2967,
  "cogs": 2067,
  "sku": "SA-090",
  "images": [
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000136WRSR-775205001-product-1.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000136WRSR-775205001-product-2.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000136WRSR-775205001-product-4.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000136WRSR-775205001-product-5.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000136WRSR-775205001-product-6.webp",
      "https://static.markaz.app/pakistan/products/163-116-MZ16300000136WRSR-775205001-product-7.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v90-std",
      "name": "Standard",
      "sku": "SA-090-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Hurry Bolt Solar Lamp 25W Bright White Light",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "25W rechargeable solar emergency lamp in black ABS plastic with bright white light; package includes 1 emergency light.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-91",
  "name": "Rechargeable Emergency Light",
  "slug": "rechargeable-emergency-light",
  "category": "lighting",
  "categoryName": "Lighting",
  "shortDescription": "Rechargeable Type-C emergency LED search light, 400mAh battery.",
  "description": "Rechargeable Type-C emergency LED search light, 400mAh battery. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1368,
  "compareAtPrice": 1968,
  "cogs": 1068,
  "sku": "SA-091",
  "images": [
      "https://static.markaz.app/pakistan/products/4002-116-MZ4002200002AT-788745001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4002-116-MZ4002200002AT-788745001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4002-116-MZ4002200002AT-788745001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4002-116-MZ4002200002AT-788745001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4002-116-MZ4002200002AT-788745001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/4002-116-MZ4002200002AT-788745001-product-2.webp#sa-view-4"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v91-std",
      "name": "Standard",
      "sku": "SA-091-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rechargeable Emergency Light",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rechargeable Type-C emergency LED search light, 400mAh battery.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-92",
  "name": "Black Mesh Desk Organizer with 4 Compartments",
  "slug": "black-mesh-desk-organizer-with-4-compartments",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Black mesh metal desk organizer with 4 compartments for pens and stationery.",
  "description": "Black mesh metal desk organizer with 4 compartments for pens and stationery. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1297,
  "compareAtPrice": 1897,
  "cogs": 997,
  "sku": "SA-092",
  "images": [
      "https://static.markaz.app/pakistan/products/558-398-705532-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-398-705532-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-398-705532-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-398-705532-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-398-705532-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-398-705532-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v92-std",
      "name": "Standard",
      "sku": "SA-092-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Black Mesh Desk Organizer with 4 Compartments",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Black mesh metal desk organizer with 4 compartments for pens and stationery.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-93",
  "name": "Stylish Multi-Drawer Desk Organizer Black Transparent",
  "slug": "stylish-multi-drawer-desk-organizer-black-transparent",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Multi-drawer desk organizer with transparent drawers for office stationery.",
  "description": "Multi-drawer desk organizer with transparent drawers for office stationery. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1184,
  "compareAtPrice": 1784,
  "cogs": 884,
  "sku": "SA-093",
  "images": [
      "https://static.markaz.app/pakistan/products/558-397-456794-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-397-456794-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-397-456794-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-397-456794-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-397-456794-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/558-397-456794-product-2.webp#sa-view-4"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v93-std",
      "name": "Standard",
      "sku": "SA-093-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Stylish Multi-Drawer Desk Organizer Black Transparent",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Multi-drawer desk organizer with transparent drawers for office stationery.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-94",
  "name": "Golden Freestanding Book Organizer for Home Office",
  "slug": "golden-freestanding-book-organizer-for-home-office",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Golden iron freestanding book and document organizer for desk or shelf.",
  "description": "Golden iron freestanding book and document organizer for desk or shelf. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2267,
  "compareAtPrice": 2867,
  "cogs": 1967,
  "sku": "SA-094",
  "images": [
      "https://static.markaz.app/pakistan/products/1445-377-635960-product-1.webp",
      "https://static.markaz.app/pakistan/products/1445-377-635960-product-2.webp",
      "https://static.markaz.app/pakistan/products/1445-377-635960-product-3.webp",
      "https://static.markaz.app/pakistan/products/1445-377-635960-product-4.webp",
      "https://static.markaz.app/pakistan/products/1445-377-635960-product-5.webp",
      "https://static.markaz.app/pakistan/products/1445-377-635960-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v94-std",
      "name": "Standard",
      "sku": "SA-094-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Golden Freestanding Book Organizer for Home Office",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Golden iron freestanding book and document organizer for desk or shelf.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-95",
  "name": "Adjustable Laptop Desk Holder Portable Foldable Stand",
  "slug": "adjustable-laptop-desk-holder-portable-foldable-stand",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Adjustable portable foldable aluminium laptop stand for desk use.",
  "description": "Adjustable portable foldable aluminium laptop stand for desk use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2068,
  "compareAtPrice": 2668,
  "cogs": 1768,
  "sku": "SA-095",
  "images": [
      "https://static.markaz.app/pakistan/products/3247-105-MZ3247200775MEASWD-766552001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3247-105-MZ3247200775MEASWD-766552001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3247-105-MZ3247200775MEASWD-766552001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3247-105-MZ3247200775MEASWD-766552001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3247-105-MZ3247200775MEASWD-766552001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3247-105-MZ3247200775MEASWD-766552001-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v95-std",
      "name": "Standard",
      "sku": "SA-095-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Adjustable Laptop Desk Holder Portable Foldable Stand",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Adjustable portable foldable aluminium laptop stand for desk use.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-96",
  "name": "Portable Mini Printer",
  "slug": "portable-mini-printer",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Compact ABS plastic portable mini printer, 1 piece, for quick notes, labels and small prints at home or office.",
  "description": "Compact ABS plastic portable mini printer, 1 piece, for quick notes, labels and small prints at home or office. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 3301,
  "compareAtPrice": 3901,
  "cogs": 3001,
  "sku": "SA-096",
  "images": [
      "https://static.markaz.app/pakistan/products/3147-397-MZ3147200058DAZZIN-782380001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3147-397-MZ3147200058DAZZIN-782380001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3147-397-MZ3147200058DAZZIN-782380001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3147-397-MZ3147200058DAZZIN-782380001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3147-397-MZ3147200058DAZZIN-782380001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3147-397-MZ3147200058DAZZIN-782380001-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v96-std",
      "name": "Standard",
      "sku": "SA-096-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Portable Mini Printer",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Compact ABS plastic portable mini printer, 1 piece, for quick notes, labels and small prints at home or office.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-97",
  "name": "Large Whiteboard Sticker for Kids Rooms & Offices",
  "slug": "large-whiteboard-sticker-for-kids-rooms-offices",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Large adhesive whiteboard sticker for office planning, teaching and notes; smooth wipe-clean surface, includes free 5 chalks per listing.",
  "description": "Large adhesive whiteboard sticker for office planning, teaching and notes; smooth wipe-clean surface, includes free 5 chalks per listing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1267,
  "compareAtPrice": 1867,
  "cogs": 967,
  "sku": "SA-097",
  "images": [
      "https://static.markaz.app/pakistan/products/558-185-371542-product-1.jpg",
      "https://static.markaz.app/pakistan/products/558-185-371542-product-2.jpg",
      "https://static.markaz.app/pakistan/products/558-185-371542-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-185-371542-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-185-371542-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/558-185-371542-product-2.jpg#sa-view-4"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v97-std",
      "name": "Standard",
      "sku": "SA-097-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Large Whiteboard Sticker for Kids Rooms & Offices",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Large adhesive whiteboard sticker for office planning, teaching and notes; smooth wipe-clean surface, includes free 5 chalks per listing.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-98",
  "name": "Black Metal Pen Holder Pack of 2 for Office & School",
  "slug": "black-metal-pen-holder-pack-of-2-for-office-school",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Pack of 2 round black metal mesh pen holders for pens, pencils, rulers and scissors; compact desk-saving design.",
  "description": "Pack of 2 round black metal mesh pen holders for pens, pencils, rulers and scissors; compact desk-saving design. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 967,
  "compareAtPrice": 1567,
  "cogs": 667,
  "sku": "SA-098",
  "images": [
      "https://static.markaz.app/pakistan/products/558-398-705534-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-3.webp#sa-view-3"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v98-std",
      "name": "Standard",
      "sku": "SA-098-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Black Metal Pen Holder Pack of 2 for Office & School",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Pack of 2 round black metal mesh pen holders for pens, pencils, rulers and scissors; compact desk-saving design.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-99",
  "name": "Ruinzon RZ.817 Large Display Electronic Calculator \u2013 Colorful Keys, Easy Check & Auto Replay Function, Portable Calculator for School, Office, Home & Business",
  "slug": "ruinzon-rz-817-large-display-electronic-calculator-colorful-keys-easy-check-auto",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "12-digit portable calculator with large display, colorful easy-press keys, check/correct and auto replay functions, with slide-on hard case.",
  "description": "12-digit portable calculator with large display, colorful easy-press keys, check/correct and auto replay functions, with slide-on hard case. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2367,
  "compareAtPrice": 2967,
  "cogs": 2067,
  "sku": "SA-099",
  "images": [
      "https://static.markaz.app/pakistan/products/2361-397-MZ2361200164ADES-761755001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2361-397-MZ2361200164ADES-761755001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2361-397-MZ2361200164ADES-761755001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2361-397-MZ2361200164ADES-761755001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2361-397-MZ2361200164ADES-761755001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-397-MZ2361200164ADES-761755001-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v99-std",
      "name": "Standard",
      "sku": "SA-099-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Ruinzon RZ.817 Large Display Electronic Calculator \u2013 Colorful Keys, Easy Check & Auto Replay Function, Portable Calculator for School, Office, Home & Business",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "12-digit portable calculator with large display, colorful easy-press keys, check/correct and auto replay functions, with slide-on hard case.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-100",
  "name": "360 Rotating Desktop Mobile Holder & Tablet Stand ZM-0113H",
  "slug": "360-rotating-desktop-mobile-holder-tablet-stand-zm-0113h",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Black metal 360-degree rotating desktop holder for mobile phones and tablets; compact stand for office desk, calls and video viewing.",
  "description": "Black metal 360-degree rotating desktop holder for mobile phones and tablets; compact stand for office desk, calls and video viewing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1488,
  "compareAtPrice": 2088,
  "cogs": 1188,
  "sku": "SA-100",
  "images": [
      "https://static.markaz.app/pakistan/products/3497-46-MZ3497200923FLCEAS-777920001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3497-46-MZ3497200923FLCEAS-777920001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3497-46-MZ3497200923FLCEAS-777920001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3497-46-MZ3497200923FLCEAS-777920001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3497-46-MZ3497200923FLCEAS-777920001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3497-46-MZ3497200923FLCEAS-777920001-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v100-std",
      "name": "Standard",
      "sku": "SA-100-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 360 Rotating Desktop Mobile Holder & Tablet Stand ZM-0113H",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Black metal 360-degree rotating desktop holder for mobile phones and tablets; compact stand for office desk, calls and video viewing.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-101",
  "name": "Compact And Easy To Use Laptop Table",
  "slug": "compact-and-easy-to-use-laptop-table",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Compact wooden laptop table for working, studying or reading from bed, sofa or desk; 1 piece, easy to use and move.",
  "description": "Compact wooden laptop table for working, studying or reading from bed, sofa or desk; 1 piece, easy to use and move. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 3428,
  "compareAtPrice": 4028,
  "cogs": 3128,
  "sku": "SA-101",
  "images": [
      "https://static.markaz.app/pakistan/products/3148-46-MZ3148200015PMHEAY-762098001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3148-46-MZ3148200015PMHEAY-762098001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3148-46-MZ3148200015PMHEAY-762098001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3148-46-MZ3148200015PMHEAY-762098001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3148-46-MZ3148200015PMHEAY-762098001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3148-46-MZ3148200015PMHEAY-762098001-product-2.webp#sa-view-2"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v101-std",
      "name": "Standard",
      "sku": "SA-101-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Compact And Easy To Use Laptop Table",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Compact wooden laptop table for working, studying or reading from bed, sofa or desk; 1 piece, easy to use and move.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-102",
  "name": "A5 Leather Diary with Buckle Closure",
  "slug": "a5-leather-diary-with-buckle-closure",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "A5 imitation-leather diary/notebook with thickened buckle closure for office notes, planning, meetings and daily journaling.",
  "description": "A5 imitation-leather diary/notebook with thickened buckle closure for office notes, planning, meetings and daily journaling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2295,
  "compareAtPrice": 2895,
  "cogs": 1995,
  "sku": "SA-102",
  "images": [
      "https://static.markaz.app/pakistan/products/1257-397-637608-product-1.webp",
      "https://static.markaz.app/pakistan/products/1257-397-637608-product-2.webp",
      "https://static.markaz.app/pakistan/products/1257-397-637608-product-3.webp",
      "https://static.markaz.app/pakistan/products/1257-397-637608-product-4.webp",
      "https://static.markaz.app/pakistan/products/1257-397-637608-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-397-637608-product-6.webp"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v102-std",
      "name": "Standard",
      "sku": "SA-102-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x A5 Leather Diary with Buckle Closure",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "A5 imitation-leather diary/notebook with thickened buckle closure for office notes, planning, meetings and daily journaling.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-103",
  "name": "Rechargeable Green Laser Pointer for Office School Use",
  "slug": "rechargeable-green-laser-pointer-for-office-school-use",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "Rechargeable green laser pointer in black ABS body for presentations, teaching and office meetings; includes charger and lock key.",
  "description": "Rechargeable green laser pointer in black ABS body for presentations, teaching and office meetings; includes charger and lock key. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 1768,
  "compareAtPrice": 2368,
  "cogs": 1468,
  "sku": "SA-103",
  "images": [
      "https://static.markaz.app/pakistan/products/578-397-515791-product-1.jpg",
      "https://static.markaz.app/pakistan/products/578-397-515791-product-2.jpg",
      "https://static.markaz.app/pakistan/products/578-397-515791-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-397-515791-product-4.jpg",
      "https://static.markaz.app/pakistan/products/578-397-515791-product-5.jpg",
      "https://static.markaz.app/pakistan/products/578-397-515791-product-6.jpg"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v103-std",
      "name": "Standard",
      "sku": "SA-103-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x Rechargeable Green Laser Pointer for Office School Use",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "Rechargeable green laser pointer in black ABS body for presentations, teaching and office meetings; includes charger and lock key.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
{
  "id": "prod-104",
  "name": "2 in 1 Pastel Calculator with LCD Digital Writing Tablet",
  "slug": "2-in-1-pastel-calculator-with-lcd-digital-writing-tablet",
  "category": "office-gadgets",
  "categoryName": "Office Gadgets",
  "shortDescription": "2-in-1 calculator with LCD digital writing tablet for office, school and notes.",
  "description": "2-in-1 calculator with LCD digital writing tablet for office, school and notes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
  "price": 2758,
  "compareAtPrice": 3358,
  "cogs": 2458,
  "sku": "SA-104",
  "images": [
      "https://static.markaz.app/pakistan/products/4297-397-MZ4297200005ANHB-791182001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-397-MZ4297200005ANHB-791182001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4297-397-MZ4297200005ANHB-791182001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4297-397-MZ4297200005ANHB-791182001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4297-397-MZ4297200005ANHB-791182001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4297-397-MZ4297200005ANHB-791182001-product-1.webp#sa-view-1"
    ],
  "stock": 50,
  "lowStockThreshold": 5,
  "variants": [
    {
      "id": "v104-std",
      "name": "Standard",
      "sku": "SA-104-STD",
      "stock": 50
    }
  ],
  "rating": 0,
  "reviewCount": 0,
  "isNewArrival": true,
  "isPublished": true,
  "supplierName": "Markaz",
  "specifications": {
    "Package Includes": "1 x 2 in 1 Pastel Calculator with LCD Digital Writing Tablet",
    "Delivery": "3-5 working days, Cash on Delivery",
    "Returns": "7-day easy return"
  },
  "features": [
    "2-in-1 calculator with LCD digital writing tablet for office, school and notes.",
    "Cash on Delivery all over Pakistan",
    "Free delivery",
    "7-day easy return"
  ],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z"
},
  {
    "id": "prod-105",
    "name": "Black Metal Cutlery Organizer for Kitchen",
    "slug": "black-metal-cutlery-organizer-for-kitchen",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Black metal cutlery organizer for keeping spoons, forks and knives tidy on the kitchen counter.",
    "description": "Black metal cutlery organizer for keeping spoons, forks and knives tidy on the kitchen counter. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1207,
    "compareAtPrice": 1807,
    "cogs": 907,
    "sku": "SA-105",
    "images": [
      "https://static.markaz.app/pakistan/products/1675-390-658885-product-1.webp",
      "https://static.markaz.app/pakistan/products/1675-390-658885-product-2.webp",
      "https://static.markaz.app/pakistan/products/1675-390-658885-product-3.webp",
      "https://static.markaz.app/pakistan/products/1675-390-658885-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1675-390-658885-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1675-390-658885-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v105-std",
        "name": "Standard",
        "sku": "SA-105-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Metal Cutlery Organizer for Kitchen",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Black metal cutlery organizer for keeping spoons, forks and knives tidy on the kitchen counter.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-106",
    "name": "Black Kitchen Measuring Set with Stainless Steel Cutters",
    "slug": "black-kitchen-measuring-set-with-stainless-steel-cutters",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Black kitchen measuring set with stainless steel cutters for accurate baking and cooking measurements.",
    "description": "Black kitchen measuring set with stainless steel cutters for accurate baking and cooking measurements. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1092,
    "compareAtPrice": 1692,
    "cogs": 792,
    "sku": "SA-106",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-299396-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299396-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299396-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299396-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299396-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-299396-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v106-std",
        "name": "Standard",
        "sku": "SA-106-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Kitchen Measuring Set with Stainless Steel Cutters",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Black kitchen measuring set with stainless steel cutters for accurate baking and cooking measurements.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-107",
    "name": "Premium Transparent Food Storage Container",
    "slug": "premium-transparent-food-storage-container",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Premium transparent food storage container for keeping dry food and leftovers fresh and visible.",
    "description": "Premium transparent food storage container for keeping dry food and leftovers fresh and visible. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1187,
    "compareAtPrice": 1787,
    "cogs": 887,
    "sku": "SA-107",
    "images": [
      "https://static.markaz.app/pakistan/products/3895-175-MZ3895200006KK-792874001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3895-175-MZ3895200006KK-792874002-product-1.webp",
      "https://static.markaz.app/pakistan/products/3895-175-MZ3895200006KK-792874002-product-2.webp",
      "https://static.markaz.app/pakistan/products/3895-175-MZ3895200006KK-792874002-product-3.webp",
      "https://static.markaz.app/pakistan/products/3895-175-MZ3895200006KK-792874001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3895-175-MZ3895200006KK-792874002-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v107-std",
        "name": "Standard",
        "sku": "SA-107-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Transparent Food Storage Container",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Premium transparent food storage container for keeping dry food and leftovers fresh and visible.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-108",
    "name": "6 Pcs Kitchen Silicone Stretch Lids Reusable Food Covers Flexible Bowl Container Lids Airtight Fresh Food Storage Covers",
    "slug": "6-pcs-kitchen-silicone-stretch-lids-reusable-food-covers-flexible-bowl-container-lids-airt",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Set of 6 reusable silicone stretch lids that seal bowls and containers airtight to keep food fresh.",
    "description": "Set of 6 reusable silicone stretch lids that seal bowls and containers airtight to keep food fresh. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1167,
    "compareAtPrice": 1767,
    "cogs": 867,
    "sku": "SA-108",
    "images": [
      "https://static.markaz.app/pakistan/products/2361-47-MZ2361200183ADES-762471001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2361-47-MZ2361200183ADES-762471001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2361-47-MZ2361200183ADES-762471001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2361-47-MZ2361200183ADES-762471001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2361-47-MZ2361200183ADES-762471001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2361-47-MZ2361200183ADES-762471001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v108-std",
        "name": "Standard",
        "sku": "SA-108-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 6 Pcs Kitchen Silicone Stretch Lids Reusable Food Covers Flexible Bowl Container Lids Airtight Fresh Food Storage Covers",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Set of 6 reusable silicone stretch lids that seal bowls and containers airtight to keep food fresh.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-109",
    "name": "Silicone Ice Cube Tray Set of 2 Multicolor Collapsible Containers",
    "slug": "silicone-ice-cube-tray-set-of-2-multicolor-collapsible-containers",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Set of 2 multicolor collapsible silicone ice cube trays for easy ice making and freezer storage.",
    "description": "Set of 2 multicolor collapsible silicone ice cube trays for easy ice making and freezer storage. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1327,
    "compareAtPrice": 1927,
    "cogs": 1027,
    "sku": "SA-109",
    "images": [
      "https://static.markaz.app/pakistan/products/511-47-731492-product-512.webp",
      "https://static.markaz.app/pakistan/products/511-47-731492-product-2.webp",
      "https://static.markaz.app/pakistan/products/511-47-731492-product-3.webp",
      "https://static.markaz.app/pakistan/products/511-47-731492-product-4.webp",
      "https://static.markaz.app/pakistan/products/511-47-731492-product-512.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/511-47-731492-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v109-std",
        "name": "Standard",
        "sku": "SA-109-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Ice Cube Tray Set of 2 Multicolor Collapsible Containers",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Set of 2 multicolor collapsible silicone ice cube trays for easy ice making and freezer storage.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-110",
    "name": "Golden Geometric Iron Vase for Home Decor",
    "slug": "golden-geometric-iron-vase-for-home-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Golden geometric iron vase, a modern decorative piece for flowers on tables and shelves.",
    "description": "Golden geometric iron vase, a modern decorative piece for flowers on tables and shelves. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1467,
    "compareAtPrice": 2067,
    "cogs": 1167,
    "sku": "SA-110",
    "images": [
      "https://static.markaz.app/pakistan/products/1445-184-614197-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-614197-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1445-184-614197-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1445-184-614197-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-614197-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1445-184-614197-product-2.jpeg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v110-std",
        "name": "Standard",
        "sku": "SA-110-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Geometric Iron Vase for Home Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Golden geometric iron vase, a modern decorative piece for flowers on tables and shelves.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-111",
    "name": "Golden Musical Note Candle Holder for Home Decor",
    "slug": "golden-musical-note-candle-holder-for-home-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Golden musical-note candle holder (Golden variant added) for warm ambient home decor.",
    "description": "Golden musical-note candle holder (Golden variant added) for warm ambient home decor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1348,
    "compareAtPrice": 1948,
    "cogs": 1048,
    "sku": "SA-111",
    "images": [
      "https://static.markaz.app/pakistan/products/1445-184-515306-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-515306-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-515306-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-515306-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/1445-184-515306-product-2.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/1445-184-515306-product-3.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v111-std",
        "name": "Standard",
        "sku": "SA-111-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Musical Note Candle Holder for Home Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Golden musical-note candle holder (Golden variant added) for warm ambient home decor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-112",
    "name": "Artificial Plant Leaves bail with 10 ft LED Fairy Lights Battery Operated and 7 ft Bail Leaf Lights",
    "slug": "artificial-plant-leaves-bail-with-10-ft-led-fairy-lights-battery-operated-and-7-ft-bail-le",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "7 ft artificial leaf bail with 10 ft battery-operated LED fairy lights for cozy room decoration.",
    "description": "7 ft artificial leaf bail with 10 ft battery-operated LED fairy lights for cozy room decoration. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1027,
    "compareAtPrice": 1627,
    "cogs": 727,
    "sku": "SA-112",
    "images": [
      "https://static.markaz.app/pakistan/products/2702-184-738748-product-1.webp",
      "https://static.markaz.app/pakistan/products/2702-184-738748-product-2.webp",
      "https://static.markaz.app/pakistan/products/2702-184-MZ2702200001IY-738748001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2702-184-MZ2702200001IY-738748001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2702-184-738748-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2702-184-738748-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v112-std",
        "name": "Standard",
        "sku": "SA-112-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Artificial Plant Leaves bail with 10 ft LED Fairy Lights Battery Operated and 7 ft Bail Leaf Lights",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "7 ft artificial leaf bail with 10 ft battery-operated LED fairy lights for cozy room decoration.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-113",
    "name": "Rechargeable Tree Design Table Lamp for Home Decor",
    "slug": "rechargeable-tree-design-table-lamp-for-home-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Rechargeable MDF tree-design table lamp that casts warm patterned light for cozy home decor.",
    "description": "Rechargeable MDF tree-design table lamp that casts warm patterned light for cozy home decor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1267,
    "compareAtPrice": 1867,
    "cogs": 967,
    "sku": "SA-113",
    "images": [
      "https://static.markaz.app/pakistan/products/1261-408-443004-product-1262.webp",
      "https://static.markaz.app/pakistan/products/1261-408-443004-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1261-408-443004-product-3.png",
      "https://static.markaz.app/pakistan/products/1261-408-443004-product-4.png",
      "https://static.markaz.app/pakistan/products/1261-408-443004-product-5.png",
      "https://static.markaz.app/pakistan/products/1261-408-443004-product-6.png"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v113-std",
        "name": "Standard",
        "sku": "SA-113-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Rechargeable Tree Design Table Lamp for Home Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Rechargeable MDF tree-design table lamp that casts warm patterned light for cozy home decor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-114",
    "name": "MDF Wood Wall Planters Black Brown Modern Home Decor",
    "slug": "mdf-wood-wall-planters-black-brown-modern-home-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Pack of 2 MDF wood wall planters in black/brown modern design; plants not included.",
    "description": "Pack of 2 MDF wood wall planters in black/brown modern design; plants not included. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1267,
    "compareAtPrice": 1867,
    "cogs": 967,
    "sku": "SA-114",
    "images": [
      "https://static.markaz.app/pakistan/products/1261-417-630254-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1261-417-630254-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1261-417-630254-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1261-417-630254-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/1261-417-630254-product-6.jpeg",
      "https://static.markaz.app/pakistan/products/1261-417-630254-product-7.jpeg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v114-std",
        "name": "Standard",
        "sku": "SA-114-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x MDF Wood Wall Planters Black Brown Modern Home Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Pack of 2 MDF wood wall planters in black/brown modern design; plants not included.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-115",
    "name": "High Quality Smart Fingerprint Lock Keyless Security Lock",
    "slug": "high-quality-smart-fingerprint-lock-keyless-security-lock",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Keyless smart fingerprint lock for secure, convenient home and office access.",
    "description": "Keyless smart fingerprint lock for secure, convenient home and office access. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 3498,
    "compareAtPrice": 4098,
    "cogs": 3198,
    "sku": "SA-115",
    "images": [
      "https://static.markaz.app/pakistan/products/3735-46-MZ3735200025LYCT-795608001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3735-46-MZ3735200025LYCT-795608001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3735-46-MZ3735200025LYCT-795608001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3735-46-MZ3735200025LYCT-795608001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3735-46-MZ3735200025LYCT-795608001-product-6.webp",
      "https://static.markaz.app/pakistan/products/3735-46-MZ3735200025LYCT-795608001-product-7.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v115-std",
        "name": "Standard",
        "sku": "SA-115-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x High Quality Smart Fingerprint Lock Keyless Security Lock",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Keyless smart fingerprint lock for secure, convenient home and office access.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-116",
    "name": "Rechargeable Portable LED Camping Light Bulb",
    "slug": "rechargeable-portable-led-camping-light-bulb",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Rechargeable portable LED camping light bulb for camping, emergencies and load-shedding.",
    "description": "Rechargeable portable LED camping light bulb for camping, emergencies and load-shedding. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1267,
    "compareAtPrice": 1867,
    "cogs": 967,
    "sku": "SA-116",
    "images": [
      "https://static.markaz.app/pakistan/products/4297-116-MZ4297200038ANHB-793309001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-116-MZ4297200038ANHB-793309001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4297-116-MZ4297200038ANHB-793309001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4297-116-MZ4297200038ANHB-793309001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4297-116-MZ4297200038ANHB-793309001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4297-116-MZ4297200038ANHB-793309001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v116-std",
        "name": "Standard",
        "sku": "SA-116-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Rechargeable Portable LED Camping Light Bulb",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Rechargeable portable LED camping light bulb for camping, emergencies and load-shedding.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-117",
    "name": "Crystal Diamond Table Lamp with 16 Color RGB Touch Control USB Charging",
    "slug": "crystal-diamond-table-lamp-with-16-color-rgb-touch-control-usb-charging",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Crystal diamond table lamp with 16 RGB colors, touch control and USB charging.",
    "description": "Crystal diamond table lamp with 16 RGB colors, touch control and USB charging. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 2368,
    "compareAtPrice": 2968,
    "cogs": 2068,
    "sku": "SA-117",
    "images": [
      "https://static.markaz.app/pakistan/products/578-116-292029-product-1.webp",
      "https://static.markaz.app/pakistan/products/578-116-292029-product-2.webp",
      "https://static.markaz.app/pakistan/products/578-116-292029-product-3.webp",
      "https://static.markaz.app/pakistan/products/578-116-292029-product-4.webp",
      "https://static.markaz.app/pakistan/products/578-116-292029-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/578-116-292029-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v117-std",
        "name": "Standard",
        "sku": "SA-117-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Crystal Diamond Table Lamp with 16 Color RGB Touch Control USB Charging",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Crystal diamond table lamp with 16 RGB colors, touch control and USB charging.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-118",
    "name": "AC DC Bulb 5 Watt Rechargeable Emergency Bulb With Battery",
    "slug": "ac-dc-bulb-5-watt-rechargeable-emergency-bulb-with-battery",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "5W rechargeable AC/DC emergency bulb with built-in battery that stays on during power cuts.",
    "description": "5W rechargeable AC/DC emergency bulb with built-in battery that stays on during power cuts. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1997,
    "compareAtPrice": 2597,
    "cogs": 1697,
    "sku": "SA-118",
    "images": [
      "https://static.markaz.app/pakistan/products/3872-116-MZ3872200059HLMN-793950001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3872-116-MZ3872200059HLMN-793950001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3872-116-MZ3872200059HLMN-793950001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3872-116-MZ3872200059HLMN-793950001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3872-116-MZ3872200059HLMN-793950001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3872-116-MZ3872200059HLMN-793950001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v118-std",
        "name": "Standard",
        "sku": "SA-118-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x AC DC Bulb 5 Watt Rechargeable Emergency Bulb With Battery",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "5W rechargeable AC/DC emergency bulb with built-in battery that stays on during power cuts.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-119",
    "name": "Smart 12V Battery Charger with Pulse Charging & LCD Display",
    "slug": "smart-12v-battery-charger-with-pulse-charging-lcd-display",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Smart 12V battery charger with pulse charging and LCD display for car and bike batteries.",
    "description": "Smart 12V battery charger with pulse charging and LCD display for car and bike batteries. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 2908,
    "compareAtPrice": 3508,
    "cogs": 2608,
    "sku": "SA-119",
    "images": [
      "https://static.markaz.app/pakistan/products/578-90-373050-product-1.jpg",
      "https://static.markaz.app/pakistan/products/578-90-373050-product-2.jpg",
      "https://static.markaz.app/pakistan/products/578-90-373050-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-90-373050-product-4.jpg",
      "https://static.markaz.app/pakistan/products/578-90-373050-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/578-90-373050-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v119-std",
        "name": "Standard",
        "sku": "SA-119-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Smart 12V Battery Charger with Pulse Charging & LCD Display",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Smart 12V battery charger with pulse charging and LCD display for car and bike batteries.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-120",
    "name": "3/4 Shelf | Multi-Layer Shoe Organizer Stand",
    "slug": "3-4-shelf-multi-layer-shoe-organizer-stand",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Multi-layer shoe organizer stand (3 shelf, grey variant added) for tidy shoe storage.",
    "description": "Multi-layer shoe organizer stand (3 shelf, grey variant added) for tidy shoe storage. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 2447,
    "compareAtPrice": 3047,
    "cogs": 2147,
    "sku": "SA-120",
    "images": [
      "https://static.markaz.app/pakistan/products/4616-377-MZ4616200002ALKMPCRP-793146001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4616-377-MZ4616200003ALKMPCRP-794292001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4616-377-MZ4616200003ALKMPCRP-794292001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4616-377-MZ4616200002ALKMPCRP-793146001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4616-377-MZ4616200003ALKMPCRP-794292001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4616-377-MZ4616200003ALKMPCRP-794292001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v120-std",
        "name": "Standard",
        "sku": "SA-120-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 3/4 Shelf | Multi-Layer Shoe Organizer Stand",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Multi-layer shoe organizer stand (3 shelf, grey variant added) for tidy shoe storage.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-121",
    "name": "7 Compartment Jeans Organizer Gray Foldable Storage",
    "slug": "7-compartment-jeans-organizer-gray-foldable-storage",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Foldable grey 7-compartment organizer for jeans and clothes in wardrobes and drawers.",
    "description": "Foldable grey 7-compartment organizer for jeans and clothes in wardrobes and drawers. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 998,
    "compareAtPrice": 1598,
    "cogs": 698,
    "sku": "SA-121",
    "images": [
      "https://static.markaz.app/pakistan/products/571-40378-221712-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221712-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221712-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221712-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221712-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221712-product-1.jpeg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v121-std",
        "name": "Standard",
        "sku": "SA-121-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 7 Compartment Jeans Organizer Gray Foldable Storage",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Foldable grey 7-compartment organizer for jeans and clothes in wardrobes and drawers.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-122",
    "name": "Transparent Handbag Organizer for Home Closet Storage",
    "slug": "transparent-handbag-organizer-for-home-closet-storage",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "6-layer transparent hanging handbag organizer for closet storage and protection.",
    "description": "6-layer transparent hanging handbag organizer for closet storage and protection. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1148,
    "compareAtPrice": 1748,
    "cogs": 848,
    "sku": "SA-122",
    "images": [
      "https://static.markaz.app/pakistan/products/133-46-309122-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/133-46-309122-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/133-46-309122-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/133-46-309122-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/133-46-309122-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/133-46-309122-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v122-std",
        "name": "Standard",
        "sku": "SA-122-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Transparent Handbag Organizer for Home Closet Storage",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "6-layer transparent hanging handbag organizer for closet storage and protection.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-123",
    "name": "16 Pocket Hanging Organizer Multicolor Non-Woven",
    "slug": "16-pocket-hanging-organizer-multicolor-non-woven",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Multicolor non-woven 16-pocket hanging organizer for small items behind doors or in wardrobes.",
    "description": "Multicolor non-woven 16-pocket hanging organizer for small items behind doors or in wardrobes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 957,
    "compareAtPrice": 1557,
    "cogs": 657,
    "sku": "SA-123",
    "images": [
      "https://static.markaz.app/pakistan/products/594-377-441829-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-377-441829-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-377-441829-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-377-441829-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-377-441829-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-377-441829-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v123-std",
        "name": "Standard",
        "sku": "SA-123-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 16 Pocket Hanging Organizer Multicolor Non-Woven",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Multicolor non-woven 16-pocket hanging organizer for small items behind doors or in wardrobes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-124",
    "name": "Portable Travel Cable Organizer Box Mini Toolkit",
    "slug": "portable-travel-cable-organizer-box-mini-toolkit",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Portable travel cable organizer box / mini toolkit with 60W fast-charge cable storage.",
    "description": "Portable travel cable organizer box / mini toolkit with 60W fast-charge cable storage. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1567,
    "compareAtPrice": 2167,
    "cogs": 1267,
    "sku": "SA-124",
    "images": [
      "https://static.markaz.app/pakistan/products/3497-90-MZ3497200732FLCEAS-777667001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3497-90-MZ3497200732FLCEAS-777667001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3497-90-MZ3497200732FLCEAS-777667001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3497-90-MZ3497200732FLCEAS-777667001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3497-90-MZ3497200732FLCEAS-777667001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3497-90-MZ3497200732FLCEAS-777667001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v124-std",
        "name": "Standard",
        "sku": "SA-124-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Portable Travel Cable Organizer Box Mini Toolkit",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Portable travel cable organizer box / mini toolkit with 60W fast-charge cable storage.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-125",
    "name": "NSG F9 2500W Electric Water Heater Immersion Rod - Auto Temp",
    "slug": "nsg-f9-2500w-electric-water-heater-immersion-rod-auto-temp",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "2500W electric immersion rod water heater with auto temperature control.",
    "description": "2500W electric immersion rod water heater with auto temperature control. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1298,
    "compareAtPrice": 1898,
    "cogs": 998,
    "sku": "SA-125",
    "images": [
      "https://static.markaz.app/pakistan/products/4809-46-MZ4809200007MT-794742001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4809-46-MZ4809200007MT-794742001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4809-46-MZ4809200007MT-794742001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4809-46-MZ4809200007MT-794742001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4809-46-MZ4809200007MT-794742001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4809-46-MZ4809200007MT-794742001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v125-std",
        "name": "Standard",
        "sku": "SA-125-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x NSG F9 2500W Electric Water Heater Immersion Rod - Auto Temp",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "2500W electric immersion rod water heater with auto temperature control.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-126",
    "name": "Professional T9 Electric Hair Clipper Men's Beard Trimmer",
    "slug": "professional-t9-electric-hair-clipper-men-s-beard-trimmer",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Professional T9 electric hair clipper and beard trimmer for home grooming.",
    "description": "Professional T9 electric hair clipper and beard trimmer for home grooming. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1638,
    "compareAtPrice": 2238,
    "cogs": 1338,
    "sku": "SA-126",
    "images": [
      "https://static.markaz.app/pakistan/products/3497-49-MZ3497200533FLCEAS-777335001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3497-49-MZ3497200533FLCEAS-777335001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3497-49-MZ3497200533FLCEAS-777335001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3497-49-MZ3497200533FLCEAS-777335001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3497-49-MZ3497200533FLCEAS-777335001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3497-49-MZ3497200533FLCEAS-777335001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v126-std",
        "name": "Standard",
        "sku": "SA-126-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Professional T9 Electric Hair Clipper Men's Beard Trimmer",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Professional T9 electric hair clipper and beard trimmer for home grooming.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-127",
    "name": "Electric Period Cramp Heating Belt Pink Large ABS",
    "slug": "electric-period-cramp-heating-belt-pink-large-abs",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Electric heating belt for period cramp relief with adjustable warmth.",
    "description": "Electric heating belt for period cramp relief with adjustable warmth. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 2467,
    "compareAtPrice": 3067,
    "cogs": 2167,
    "sku": "SA-127",
    "images": [
      "https://static.markaz.app/pakistan/products/1773-223-720675-product-1.webp",
      "https://static.markaz.app/pakistan/products/1773-223-720675-product-2.webp",
      "https://static.markaz.app/pakistan/products/1773-223-720675-product-3.webp",
      "https://static.markaz.app/pakistan/products/1773-223-720675-product-4.webp",
      "https://static.markaz.app/pakistan/products/1773-223-720675-product-5.webp",
      "https://static.markaz.app/pakistan/products/1773-223-720675-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v127-std",
        "name": "Standard",
        "sku": "SA-127-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Electric Period Cramp Heating Belt Pink Large ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Electric heating belt for period cramp relief with adjustable warmth.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-128",
    "name": "Electric Foot Grinder White Blue Cordless ABS",
    "slug": "electric-foot-grinder-white-blue-cordless-abs",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Cordless electric foot grinder for removing dead skin and calluses.",
    "description": "Cordless electric foot grinder for removing dead skin and calluses. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1563,
    "compareAtPrice": 2163,
    "cogs": 1263,
    "sku": "SA-128",
    "images": [
      "https://static.markaz.app/pakistan/products/578-343-484459-product-1.jpg",
      "https://static.markaz.app/pakistan/products/578-343-484459-product-2.jpg",
      "https://static.markaz.app/pakistan/products/578-343-484459-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-343-484459-product-4.jpg",
      "https://static.markaz.app/pakistan/products/578-343-484459-product-5.jpg",
      "https://static.markaz.app/pakistan/products/578-343-484459-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v128-std",
        "name": "Standard",
        "sku": "SA-128-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Electric Foot Grinder White Blue Cordless ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Cordless electric foot grinder for removing dead skin and calluses.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-129",
    "name": "RAF Electric Stove 1000W Hot Plate Electric Cooking Burner",
    "slug": "raf-electric-stove-1000w-hot-plate-electric-cooking-burner",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "1000W RAF electric hot plate stove for cooking anywhere with a power socket.",
    "description": "1000W RAF electric hot plate stove for cooking anywhere with a power socket. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 2667,
    "compareAtPrice": 3267,
    "cogs": 2367,
    "sku": "SA-129",
    "images": [
      "https://static.markaz.app/pakistan/products/2629-120-MZ2629200036ZZJJOETR-764310001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2629-120-MZ2629200036ZZJJOETR-764310001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2629-120-MZ2629200036ZZJJOETR-764310001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2629-120-MZ2629200036ZZJJOETR-764310001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2629-120-MZ2629200036ZZJJOETR-764310001-product-6.webp",
      "https://static.markaz.app/pakistan/products/2629-120-MZ2629200036ZZJJOETR-764310001-product-7.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v129-std",
        "name": "Standard",
        "sku": "SA-129-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x RAF Electric Stove 1000W Hot Plate Electric Cooking Burner",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "1000W RAF electric hot plate stove for cooking anywhere with a power socket.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-130",
    "name": "Copper String Lights for Home & Events, No Plug, Warm LED, 3AA Battery",
    "slug": "copper-string-lights-for-home-events-no-plug-warm-led-3aa-battery",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "5m 50-light warm white copper string lights, battery operated for home and events.",
    "description": "5m 50-light warm white copper string lights, battery operated for home and events. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1408,
    "compareAtPrice": 2008,
    "cogs": 1108,
    "sku": "SA-130",
    "images": [
      "https://static.markaz.app/pakistan/products/1257-116-656049-product-1.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656049-product-2.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656049-product-3.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656049-product-4.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656049-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656049-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v130-std",
        "name": "Standard",
        "sku": "SA-130-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Copper String Lights for Home & Events, No Plug, Warm LED, 3AA Battery",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "5m 50-light warm white copper string lights, battery operated for home and events.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-131",
    "name": "Cotton Ball LED Light String for Home & Party Decor",
    "slug": "cotton-ball-led-light-string-for-home-party-decor",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "3m 20-light cotton ball LED string for home and party decoration.",
    "description": "3m 20-light cotton ball LED string for home and party decoration. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1879,
    "compareAtPrice": 2479,
    "cogs": 1579,
    "sku": "SA-131",
    "images": [
      "https://static.markaz.app/pakistan/products/1257-116-656060-product-1.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656060-product-2.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656060-product-3.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656060-product-4.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656060-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-116-656060-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v131-std",
        "name": "Standard",
        "sku": "SA-131-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Cotton Ball LED Light String for Home & Party Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "3m 20-light cotton ball LED string for home and party decoration.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-132",
    "name": "Foldable LED BULB.COOL WHITE 45 W",
    "slug": "foldable-led-bulb-cool-white-45-w",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "45W foldable cool white LED bulb for bright, wide-angle room lighting.",
    "description": "45W foldable cool white LED bulb for bright, wide-angle room lighting. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1863,
    "compareAtPrice": 2463,
    "cogs": 1563,
    "sku": "SA-132",
    "images": [
      "https://static.markaz.app/pakistan/products/3273-116-MZ3273200025ALHNSE-768101001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3273-116-MZ3273200025ALHNSE-768101001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3273-116-MZ3273200025ALHNSE-768101001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3273-116-MZ3273200025ALHNSE-768101001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3273-116-MZ3273200025ALHNSE-768101001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3273-116-MZ3273200025ALHNSE-768101001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v132-std",
        "name": "Standard",
        "sku": "SA-132-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Foldable LED BULB.COOL WHITE 45 W",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "45W foldable cool white LED bulb for bright, wide-angle room lighting.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-133",
    "name": "Double Solar Tungsten Wall Light",
    "slug": "double-solar-tungsten-wall-light",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Double solar tungsten wall light for outdoor walls, gates and gardens.",
    "description": "Double solar tungsten wall light for outdoor walls, gates and gardens. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1908,
    "compareAtPrice": 2508,
    "cogs": 1608,
    "sku": "SA-133",
    "images": [
      "https://static.markaz.app/pakistan/products/57-116-302315-product-1.jpg",
      "https://static.markaz.app/pakistan/products/57-116-302315-product-2.jpg",
      "https://static.markaz.app/pakistan/products/57-116-302315-product-3.jpg",
      "https://static.markaz.app/pakistan/products/57-116-302315-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/57-116-302315-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/57-116-302315-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v133-std",
        "name": "Standard",
        "sku": "SA-133-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Double Solar Tungsten Wall Light",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Double solar tungsten wall light for outdoor walls, gates and gardens.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-134",
    "name": "Rechargeable Mushroom Night Light with Sensor",
    "slug": "rechargeable-mushroom-night-light-with-sensor",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Rechargeable mushroom night light with sensor for soft bedside glow.",
    "description": "Rechargeable mushroom night light with sensor for soft bedside glow. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 957,
    "compareAtPrice": 1557,
    "cogs": 657,
    "sku": "SA-134",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-116-557053-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-116-557053-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-116-557053-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-116-557053-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-116-557053-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-116-557053-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v134-std",
        "name": "Standard",
        "sku": "SA-134-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Rechargeable Mushroom Night Light with Sensor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Rechargeable mushroom night light with sensor for soft bedside glow.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-135",
    "name": "Silicone Bath Massage Mat | Anti-Slip Foot Scrubber",
    "slug": "silicone-bath-massage-mat-anti-slip-foot-scrubber",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Silicone anti-slip bath mat with massage/foot-scrubber texture for safer showering.",
    "description": "Silicone anti-slip bath mat with massage/foot-scrubber texture for safer showering. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1017,
    "compareAtPrice": 1617,
    "cogs": 717,
    "sku": "SA-135",
    "images": [
      "https://static.markaz.app/pakistan/products/3157-241-MZ3157200165AAOESE-792492001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3157-241-MZ3157200165AAOESE-792492001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3157-241-MZ3157200165AAOESE-792492001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3157-241-MZ3157200165AAOESE-792492001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3157-241-MZ3157200165AAOESE-792492001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3157-241-MZ3157200165AAOESE-792492001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v135-std",
        "name": "Standard",
        "sku": "SA-135-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Bath Massage Mat | Anti-Slip Foot Scrubber",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Silicone anti-slip bath mat with massage/foot-scrubber texture for safer showering.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-136",
    "name": "Black Wall-Mounted Bathroom Organizer with Drainage Design",
    "slug": "black-wall-mounted-bathroom-organizer-with-drainage-design",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Wall-mounted black bathroom organizer with drainage holes to keep toiletries dry and tidy.",
    "description": "Wall-mounted black bathroom organizer with drainage holes to keep toiletries dry and tidy. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1196,
    "compareAtPrice": 1796,
    "cogs": 896,
    "sku": "SA-136",
    "images": [
      "https://static.markaz.app/pakistan/products/1675-50-626617-product-1.webp",
      "https://static.markaz.app/pakistan/products/1675-50-626617-product-2.webp",
      "https://static.markaz.app/pakistan/products/1675-50-626617-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1675-50-626617-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1675-50-626617-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/1675-50-626617-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v136-std",
        "name": "Standard",
        "sku": "SA-136-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Wall-Mounted Bathroom Organizer with Drainage Design",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Wall-mounted black bathroom organizer with drainage holes to keep toiletries dry and tidy.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-137",
    "name": "Anti-Slip Bases For Stability On Bathroom Surfaces Soap Dispenser",
    "slug": "anti-slip-bases-for-stability-on-bathroom-surfaces-soap-dispenser",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Soap dispenser with anti-slip base for stable use on wet bathroom surfaces.",
    "description": "Soap dispenser with anti-slip base for stable use on wet bathroom surfaces. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1088,
    "compareAtPrice": 1688,
    "cogs": 788,
    "sku": "SA-137",
    "images": [
      "https://static.markaz.app/pakistan/products/2910-50-749004-product-1.webp",
      "https://static.markaz.app/pakistan/products/2910-50-749004-product-2.webp",
      "https://static.markaz.app/pakistan/products/2910-50-749004-product-3.webp",
      "https://static.markaz.app/pakistan/products/2910-50-749004-product-4.webp",
      "https://static.markaz.app/pakistan/products/2910-50-749004-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2910-50-749004-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v137-std",
        "name": "Standard",
        "sku": "SA-137-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Anti-Slip Bases For Stability On Bathroom Surfaces Soap Dispenser",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Soap dispenser with anti-slip base for stable use on wet bathroom surfaces.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-138",
    "name": "Rotatable Bathroom Cleaning Brush with Flexible Bristles",
    "slug": "rotatable-bathroom-cleaning-brush-with-flexible-bristles",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Rotatable cleaning brush with flexible bristles for tiles, corners, and bathroom surfaces.",
    "description": "Rotatable cleaning brush with flexible bristles for tiles, corners, and bathroom surfaces. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1047,
    "compareAtPrice": 1647,
    "cogs": 747,
    "sku": "SA-138",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-426857-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426857-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426857-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-46-426857-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426857-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426857-product-5.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v138-std",
        "name": "Standard",
        "sku": "SA-138-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Rotatable Bathroom Cleaning Brush with Flexible Bristles",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Rotatable cleaning brush with flexible bristles for tiles, corners, and bathroom surfaces.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-139",
    "name": "Anti slip water Absorbent Matt",
    "slug": "anti-slip-water-absorbent-matt",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Anti-slip water-absorbent bathroom mat that helps keep floors dry after showering.",
    "description": "Anti-slip water-absorbent bathroom mat that helps keep floors dry after showering. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1168,
    "compareAtPrice": 1768,
    "cogs": 868,
    "sku": "SA-139",
    "images": [
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200060ANHB-795267001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200060ANHB-795267001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200060ANHB-795267001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200060ANHB-795267001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200060ANHB-795267001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200060ANHB-795267001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v139-std",
        "name": "Standard",
        "sku": "SA-139-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Anti slip water Absorbent Matt",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Anti-slip water-absorbent bathroom mat that helps keep floors dry after showering.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-140",
    "name": "USB 3.0 Hub 4 Port Multi Splitter Adapter",
    "slug": "usb-3-0-hub-4-port-multi-splitter-adapter",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "4-port USB 3.0 hub splitter to connect multiple devices to a laptop or PC.",
    "description": "4-port USB 3.0 hub splitter to connect multiple devices to a laptop or PC. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1617,
    "compareAtPrice": 2217,
    "cogs": 1317,
    "sku": "SA-140",
    "images": [
      "https://static.markaz.app/pakistan/products/3229-105-MZ3229200037DYDSHB-782797001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3229-105-MZ3229200037DYDSHB-782797001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3229-105-MZ3229200037DYDSHB-782797001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3229-105-MZ3229200037DYDSHB-782797001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3229-105-MZ3229200037DYDSHB-782797001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3229-105-MZ3229200037DYDSHB-782797001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v140-std",
        "name": "Standard",
        "sku": "SA-140-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB 3.0 Hub 4 Port Multi Splitter Adapter",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "4-port USB 3.0 hub splitter to connect multiple devices to a laptop or PC.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-141",
    "name": "AOC KM160 Wired Keyboard Mouse Set Black",
    "slug": "aoc-km160-wired-keyboard-mouse-set-black",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "AOC wired keyboard and mouse set in black for office and home desk setups.",
    "description": "AOC wired keyboard and mouse set in black for office and home desk setups. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1985,
    "compareAtPrice": 2585,
    "cogs": 1685,
    "sku": "SA-141",
    "images": [
      "https://static.markaz.app/pakistan/products/1257-105-649672-product-1.webp",
      "https://static.markaz.app/pakistan/products/1257-105-649672-product-2.webp",
      "https://static.markaz.app/pakistan/products/1257-105-649672-product-3.webp",
      "https://static.markaz.app/pakistan/products/1257-105-649672-product-4.webp",
      "https://static.markaz.app/pakistan/products/1257-105-649672-product-5.webp",
      "https://static.markaz.app/pakistan/products/1257-105-649672-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v141-std",
        "name": "Standard",
        "sku": "SA-141-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x AOC KM160 Wired Keyboard Mouse Set Black",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "AOC wired keyboard and mouse set in black for office and home desk setups.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-142",
    "name": "P9 Pro Max Wireless Bluetooth Headphones Premium",
    "slug": "p9-pro-max-wireless-bluetooth-headphones-premium",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Premium wireless Bluetooth over-ear headphones for calls, music, and office use.",
    "description": "Premium wireless Bluetooth over-ear headphones for calls, music, and office use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1818,
    "compareAtPrice": 2418,
    "cogs": 1518,
    "sku": "SA-142",
    "images": [
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200001MRLB-791316001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200001MRLB-791316001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200001MRLB-791316001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200001MRLB-791316001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200001MRLB-791316001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200001MRLB-791316001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v142-std",
        "name": "Standard",
        "sku": "SA-142-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x P9 Pro Max Wireless Bluetooth Headphones Premium",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Premium wireless Bluetooth over-ear headphones for calls, music, and office use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-143",
    "name": "M10 Wireless Earbuds Touch Control LED Power Display",
    "slug": "m10-wireless-earbuds-touch-control-led-power-display",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Wireless earbuds with touch controls and LED power display charging case.",
    "description": "Wireless earbuds with touch controls and LED power display charging case. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1618,
    "compareAtPrice": 2218,
    "cogs": 1318,
    "sku": "SA-143",
    "images": [
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200007MRLB-792194001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200007MRLB-792194001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200007MRLB-792194001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200007MRLB-792194001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200007MRLB-792194001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4328-86-MZ4328200007MRLB-792194001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v143-std",
        "name": "Standard",
        "sku": "SA-143-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x M10 Wireless Earbuds Touch Control LED Power Display",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Wireless earbuds with touch controls and LED power display charging case.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-144",
    "name": "Dual Type-C Fast Charging MAX 240W Foldable Phone Stand Data Cable",
    "slug": "dual-type-c-fast-charging-max-240w-foldable-phone-stand-data-cable",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Dual Type-C fast-charging data cable with foldable phone stand design.",
    "description": "Dual Type-C fast-charging data cable with foldable phone stand design. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 2067,
    "compareAtPrice": 2667,
    "cogs": 1767,
    "sku": "SA-144",
    "images": [
      "https://static.markaz.app/pakistan/products/2551-90-737129-product-1.webp",
      "https://static.markaz.app/pakistan/products/2551-90-737129-product-2.webp",
      "https://static.markaz.app/pakistan/products/2551-90-737129-product-3.webp",
      "https://static.markaz.app/pakistan/products/2551-90-737129-product-4.webp",
      "https://static.markaz.app/pakistan/products/2551-90-737129-product-5.webp",
      "https://static.markaz.app/pakistan/products/2551-90-737129-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v144-std",
        "name": "Standard",
        "sku": "SA-144-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Dual Type-C Fast Charging MAX 240W Foldable Phone Stand Data Cable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Dual Type-C fast-charging data cable with foldable phone stand design.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-26T00:00:00Z",
    "updatedAt": "2026-12-26T00:00:00Z"
  },
  {
    "id": "prod-145",
    "name": "Waterproof Dish Washing Rubber Gloves Pair for Kitchen",
    "slug": "waterproof-dish-washing-rubber-gloves-pair-for-kitchen",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Waterproof rubber gloves that protect your hands while washing dishes and doing wet kitchen cleaning.",
    "description": "Waterproof rubber gloves that protect your hands while washing dishes and doing wet kitchen cleaning. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 848,
    "compareAtPrice": 1448,
    "cogs": 548,
    "sku": "SA-145",
    "images": [
      "https://static.markaz.app/pakistan/products/4795-47-MZ4795200001UGSEPK-794655001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4795-47-MZ4795200001UGSEPK-794655001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4795-47-MZ4795200001UGSEPK-794655001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4795-47-MZ4795200001UGSEPK-794655001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4795-47-MZ4795200001UGSEPK-794655001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4795-47-MZ4795200001UGSEPK-794655001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v145-std",
        "name": "Standard",
        "sku": "SA-145-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Waterproof Dish Washing Rubber Gloves Pair for Kitchen",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Waterproof rubber gloves that protect your hands while washing dishes and doing wet kitchen cleaning.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-146",
    "name": "3-in-1 Multi Function Kitchen Tool with Wooden Handle",
    "slug": "3-in-1-multi-function-kitchen-tool-with-wooden-handle",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A wooden-handled 3-in-1 kitchen tool that combines multiple everyday food-prep functions in one handy gadget.",
    "description": "A wooden-handled 3-in-1 kitchen tool that combines multiple everyday food-prep functions in one handy gadget. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-146",
    "images": [
      "https://static.markaz.app/pakistan/products/3147-389-MZ3147200024DAZZIN-763745001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3147-389-MZ3147200024DAZZIN-763745001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3147-389-MZ3147200024DAZZIN-763745001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3147-389-MZ3147200024DAZZIN-763745001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3147-389-MZ3147200024DAZZIN-763745002-product-1.webp",
      "https://static.markaz.app/pakistan/products/3147-389-MZ3147200024DAZZIN-763745002-product-2.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v146-std",
        "name": "Standard",
        "sku": "SA-146-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 3-in-1 Multi Function Kitchen Tool with Wooden Handle",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A wooden-handled 3-in-1 kitchen tool that combines multiple everyday food-prep functions in one handy gadget.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-147",
    "name": "Red & White 4-in-1 Bottle Opener ABS Plastic",
    "slug": "red-white-4-in-1-bottle-opener-abs-plastic",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A red and white ABS plastic 4-in-1 opener for easily opening bottles, jars, and cans in the kitchen.",
    "description": "A red and white ABS plastic 4-in-1 opener for easily opening bottles, jars, and cans in the kitchen. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-147",
    "images": [
      "https://static.markaz.app/pakistan/products/594-379-530357-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-379-530357-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-379-530357-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-379-530357-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-379-530357-product-5.jpg",
      "https://static.markaz.app/pakistan/products/594-379-530357-product-1.jpg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v147-std",
        "name": "Standard",
        "sku": "SA-147-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Red & White 4-in-1 Bottle Opener ABS Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A red and white ABS plastic 4-in-1 opener for easily opening bottles, jars, and cans in the kitchen.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-148",
    "name": "Silver Wired Dishwashing Cloth for Kitchen Cleaning",
    "slug": "silver-wired-dishwashing-cloth-for-kitchen-cleaning",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A silver wired dishwashing cloth that scrubs stubborn grease and stains off pots, pans, and dishes.",
    "description": "A silver wired dishwashing cloth that scrubs stubborn grease and stains off pots, pans, and dishes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-148",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-381-519654-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1472-381-519654-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1472-381-519654-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1472-381-519654-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1472-381-519654-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-381-519654-product-1.jpg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v148-std",
        "name": "Standard",
        "sku": "SA-148-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silver Wired Dishwashing Cloth for Kitchen Cleaning",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A silver wired dishwashing cloth that scrubs stubborn grease and stains off pots, pans, and dishes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-149",
    "name": "2 in 1 Stainless Steel Peeler Pink Gray",
    "slug": "2-in-1-stainless-steel-peeler-pink-gray",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A pink and gray 2-in-1 stainless steel peeler for quickly peeling and shredding fruits and vegetables.",
    "description": "A pink and gray 2-in-1 stainless steel peeler for quickly peeling and shredding fruits and vegetables. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-149",
    "images": [
      "https://static.markaz.app/pakistan/products/594-0-258172-product-1.png",
      "https://static.markaz.app/pakistan/products/594-0-258172-product-2.png",
      "https://static.markaz.app/pakistan/products/594-0-258172-product-3.png",
      "https://static.markaz.app/pakistan/products/594-0-258172-product-4.png",
      "https://static.markaz.app/pakistan/products/594-0-258172-product-1.png#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-0-258172-product-2.png#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v149-std",
        "name": "Standard",
        "sku": "SA-149-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 2 in 1 Stainless Steel Peeler Pink Gray",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pink and gray 2-in-1 stainless steel peeler for quickly peeling and shredding fruits and vegetables.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-150",
    "name": "Golden Calligraphy Acrylic Mirrors Set of 4",
    "slug": "golden-calligraphy-acrylic-mirrors-set-of-4",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A set of four golden calligraphy acrylic mirrors that adds an elegant Islamic touch to any wall.",
    "description": "A set of four golden calligraphy acrylic mirrors that adds an elegant Islamic touch to any wall. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 848,
    "compareAtPrice": 1448,
    "cogs": 548,
    "sku": "SA-150",
    "images": [
      "https://static.markaz.app/pakistan/products/1361-275-613507-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-613507-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-613507-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-613507-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-613507-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-613507-product-6.jpeg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v150-std",
        "name": "Standard",
        "sku": "SA-150-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Calligraphy Acrylic Mirrors Set of 4",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A set of four golden calligraphy acrylic mirrors that adds an elegant Islamic touch to any wall.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-151",
    "name": "Golden Mirror Vase for Home Decor Pakistan",
    "slug": "golden-mirror-vase-for-home-decor-pakistan",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A golden mirror vase that brings a stylish, reflective accent to shelves, tables, and entryways.",
    "description": "A golden mirror vase that brings a stylish, reflective accent to shelves, tables, and entryways. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-151",
    "images": [
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v151-std",
        "name": "Standard",
        "sku": "SA-151-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Mirror Vase for Home Decor Pakistan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A golden mirror vase that brings a stylish, reflective accent to shelves, tables, and entryways.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-152",
    "name": "Butterfly Design Wall Frame",
    "slug": "butterfly-design-wall-frame",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A black wooden butterfly wall frame set that adds a playful decorative focal point to living rooms and bedrooms.",
    "description": "A black wooden butterfly wall frame set that adds a playful decorative focal point to living rooms and bedrooms. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-152",
    "images": [
      "https://static.markaz.app/pakistan/products/2134-275-733402-product-1.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733402-product-2.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733402-product-3.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733402-product-4.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733402-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2134-275-733402-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v152-std",
        "name": "Standard",
        "sku": "SA-152-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Butterfly Design Wall Frame",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black wooden butterfly wall frame set that adds a playful decorative focal point to living rooms and bedrooms.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-153",
    "name": "Golden Wall Mirrors for Home Office Decor",
    "slug": "golden-wall-mirrors-for-home-office-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Golden peel-and-stick wall mirrors that brighten home or office walls with a luxe geometric shine.",
    "description": "Golden peel-and-stick wall mirrors that brighten home or office walls with a luxe geometric shine. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-153",
    "images": [
      "https://static.markaz.app/pakistan/products/936-275-356944-product-1.jpg",
      "https://static.markaz.app/pakistan/products/936-275-356944-product-2.jpg",
      "https://static.markaz.app/pakistan/products/936-275-356944-product-3.jpg",
      "https://static.markaz.app/pakistan/products/936-275-356944-product-4.jpg",
      "https://static.markaz.app/pakistan/products/936-275-356944-product-5.jpg",
      "https://static.markaz.app/pakistan/products/936-275-356944-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v153-std",
        "name": "Standard",
        "sku": "SA-153-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Wall Mirrors for Home Office Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Golden peel-and-stick wall mirrors that brighten home or office walls with a luxe geometric shine.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-154",
    "name": "Vibrant Wall Stickers for Home Decor Pakistan",
    "slug": "vibrant-wall-stickers-for-home-decor-pakistan",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Vibrant wall stickers that instantly refresh plain walls with colorful, easy-to-apply decor.",
    "description": "Vibrant wall stickers that instantly refresh plain walls with colorful, easy-to-apply decor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 848,
    "compareAtPrice": 1448,
    "cogs": 548,
    "sku": "SA-154",
    "images": [
      "https://static.markaz.app/pakistan/products/532-42420-232686-product-1.jpg",
      "https://static.markaz.app/pakistan/products/532-42420-232686-product-2.jpg",
      "https://static.markaz.app/pakistan/products/532-42420-232686-product-3.jpg",
      "https://static.markaz.app/pakistan/products/532-42420-232686-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/532-42420-232686-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/532-42420-232686-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v154-std",
        "name": "Standard",
        "sku": "SA-154-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Vibrant Wall Stickers for Home Decor Pakistan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Vibrant wall stickers that instantly refresh plain walls with colorful, easy-to-apply decor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-155",
    "name": "USB Rechargeable LED Light 5V Portable ABS Multi Color",
    "slug": "usb-rechargeable-led-light-5v-portable-abs-multi-color",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A portable 5V USB rechargeable LED light in ABS multi-color that adds handy extra lighting anywhere at home.",
    "description": "A portable 5V USB rechargeable LED light in ABS multi-color that adds handy extra lighting anywhere at home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 848,
    "compareAtPrice": 1448,
    "cogs": 548,
    "sku": "SA-155",
    "images": [
      "https://static.markaz.app/pakistan/products/221-116-133475-product-1.jpg",
      "https://static.markaz.app/pakistan/products/221-116-133475-product-2.jpg",
      "https://static.markaz.app/pakistan/products/221-116-133475-product-3.jpg",
      "https://static.markaz.app/pakistan/products/221-116-133475-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/221-116-133475-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/221-116-133475-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v155-std",
        "name": "Standard",
        "sku": "SA-155-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB Rechargeable LED Light 5V Portable ABS Multi Color",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A portable 5V USB rechargeable LED light in ABS multi-color that adds handy extra lighting anywhere at home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-156",
    "name": "Smart Soap Holder for Bathroom Durable Plastic Smart Drainage",
    "slug": "smart-soap-holder-for-bathroom-durable-plastic-smart-drainage",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A durable plastic smart-drainage soap holder that keeps bathroom soap dry, clean, and within easy reach.",
    "description": "A durable plastic smart-drainage soap holder that keeps bathroom soap dry, clean, and within easy reach. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 933,
    "compareAtPrice": 1533,
    "cogs": 633,
    "sku": "SA-156",
    "images": [
      "https://static.markaz.app/pakistan/products/594-0-258179-product-1.png",
      "https://static.markaz.app/pakistan/products/594-0-258179-product-2.png",
      "https://static.markaz.app/pakistan/products/594-0-258179-product-3.png",
      "https://static.markaz.app/pakistan/products/594-0-258179-product-4.png",
      "https://static.markaz.app/pakistan/products/594-0-258179-product-5.png",
      "https://static.markaz.app/pakistan/products/594-0-258179-product-6.png"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v156-std",
        "name": "Standard",
        "sku": "SA-156-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Smart Soap Holder for Bathroom Durable Plastic Smart Drainage",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A durable plastic smart-drainage soap holder that keeps bathroom soap dry, clean, and within easy reach.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-157",
    "name": "Universal Controller Stand Holder",
    "slug": "universal-controller-stand-holder",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A wall-mounted universal holder that neatly secures power strips, chargers, and controllers off the floor.",
    "description": "A wall-mounted universal holder that neatly secures power strips, chargers, and controllers off the floor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-157",
    "images": [
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200013ANHB-791260001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200013ANHB-791260001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200013ANHB-791260001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200013ANHB-791260001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200013ANHB-791260001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200013ANHB-791260001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v157-std",
        "name": "Standard",
        "sku": "SA-157-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Universal Controller Stand Holder",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A wall-mounted universal holder that neatly secures power strips, chargers, and controllers off the floor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-158",
    "name": "6-in-1 Wireless Charger & Card Holder Black",
    "slug": "6-in-1-wireless-charger-card-holder-black",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A black 6-in-1 wireless charger and card holder that powers your devices while keeping cards organized.",
    "description": "A black 6-in-1 wireless charger and card holder that powers your devices while keeping cards organized. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-158",
    "images": [
      "https://static.markaz.app/pakistan/products/2674-90-750827-product-1.webp",
      "https://static.markaz.app/pakistan/products/2674-90-750827-product-2.webp",
      "https://static.markaz.app/pakistan/products/2674-90-750827-product-3.webp",
      "https://static.markaz.app/pakistan/products/2674-90-750827-product-4.webp",
      "https://static.markaz.app/pakistan/products/2674-90-750827-product-5.webp",
      "https://static.markaz.app/pakistan/products/2674-90-750827-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v158-std",
        "name": "Standard",
        "sku": "SA-158-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 6-in-1 Wireless Charger & Card Holder Black",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black 6-in-1 wireless charger and card holder that powers your devices while keeping cards organized.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-159",
    "name": "LED USB Light",
    "slug": "led-usb-light",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A compact LED USB light that plugs in for instant bright lighting at desks, bedsides, and power banks.",
    "description": "A compact LED USB light that plugs in for instant bright lighting at desks, bedsides, and power banks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-159",
    "images": [
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200035UKSE-779245001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200035UKSE-779245001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200035UKSE-779245001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200035UKSE-779245001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200035UKSE-779245001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200035UKSE-779245001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v159-std",
        "name": "Standard",
        "sku": "SA-159-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x LED USB Light",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact LED USB light that plugs in for instant bright lighting at desks, bedsides, and power banks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-160",
    "name": "Transparent Closet Organizer for Wardrobe Drawer Storage",
    "slug": "transparent-closet-organizer-for-wardrobe-drawer-storage",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A transparent closet organizer that keeps wardrobe and drawer items visible, sorted, and easy to grab.",
    "description": "A transparent closet organizer that keeps wardrobe and drawer items visible, sorted, and easy to grab. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-160",
    "images": [
      "https://static.markaz.app/pakistan/products/133-377-570001-product-1.png",
      "https://static.markaz.app/pakistan/products/133-377-570001-product-2.png",
      "https://static.markaz.app/pakistan/products/133-377-570001-product-3.png",
      "https://static.markaz.app/pakistan/products/133-377-570001-product-1.png#sa-view-1",
      "https://static.markaz.app/pakistan/products/133-377-570001-product-2.png#sa-view-2",
      "https://static.markaz.app/pakistan/products/133-377-570001-product-3.png#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v160-std",
        "name": "Standard",
        "sku": "SA-160-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Transparent Closet Organizer for Wardrobe Drawer Storage",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A transparent closet organizer that keeps wardrobe and drawer items visible, sorted, and easy to grab.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-161",
    "name": "Black Metal Mug Hanger for Kitchen Under Shelf",
    "slug": "black-metal-mug-hanger-for-kitchen-under-shelf",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A black metal under-shelf mug hanger that frees cabinet space by hanging cups neatly in a row.",
    "description": "A black metal under-shelf mug hanger that frees cabinet space by hanging cups neatly in a row. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-161",
    "images": [
      "https://static.markaz.app/pakistan/products/1675-390-585274-product-1.webp",
      "https://static.markaz.app/pakistan/products/1675-390-585274-product-2.webp",
      "https://static.markaz.app/pakistan/products/1675-390-585274-product-3.webp",
      "https://static.markaz.app/pakistan/products/1675-390-585274-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1675-390-585274-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1675-390-585274-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v161-std",
        "name": "Standard",
        "sku": "SA-161-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Metal Mug Hanger for Kitchen Under Shelf",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black metal under-shelf mug hanger that frees cabinet space by hanging cups neatly in a row.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-162",
    "name": "Transparent Shoe Organizer 6 Compartment Dustproof Non Woven",
    "slug": "transparent-shoe-organizer-6-compartment-dustproof-non-woven",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A dustproof transparent 6-compartment shoe organizer that stores footwear neatly while keeping pairs visible.",
    "description": "A dustproof transparent 6-compartment shoe organizer that stores footwear neatly while keeping pairs visible. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-162",
    "images": [
      "https://static.markaz.app/pakistan/products/571-46-296354-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/571-46-296354-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/571-46-296354-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/571-46-296354-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/571-46-296354-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/571-46-296354-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v162-std",
        "name": "Standard",
        "sku": "SA-162-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Transparent Shoe Organizer 6 Compartment Dustproof Non Woven",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A dustproof transparent 6-compartment shoe organizer that stores footwear neatly while keeping pairs visible.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-163",
    "name": "Red Foldable Carpet & Car Cleaning Brush with Storage Box",
    "slug": "red-foldable-carpet-car-cleaning-brush-with-storage-box",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A red foldable carpet and car cleaning brush with a built-in storage box for tidy, space-saving cleaning.",
    "description": "A red foldable carpet and car cleaning brush with a built-in storage box for tidy, space-saving cleaning. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 977,
    "compareAtPrice": 1577,
    "cogs": 677,
    "sku": "SA-163",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-299385-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299385-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299385-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299385-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299385-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-299385-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v163-std",
        "name": "Standard",
        "sku": "SA-163-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Red Foldable Carpet & Car Cleaning Brush with Storage Box",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A red foldable carpet and car cleaning brush with a built-in storage box for tidy, space-saving cleaning.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-164",
    "name": "3 Pcs Wall Mounted Mop Organizer Holder Mop Broom Holder",
    "slug": "3-pcs-wall-mounted-mop-organizer-holder-mop-broom-holder",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A set of three wall-mounted holders that organizes mops and brooms off the floor and out of the way.",
    "description": "A set of three wall-mounted holders that organizes mops and brooms off the floor and out of the way. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 901,
    "compareAtPrice": 1501,
    "cogs": 601,
    "sku": "SA-164",
    "images": [
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200040ROPK-761797001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200040ROPK-761797001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200040ROPK-761797001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200040ROPK-761797001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200040ROPK-761797001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200040ROPK-761797001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v164-std",
        "name": "Standard",
        "sku": "SA-164-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 3 Pcs Wall Mounted Mop Organizer Holder Mop Broom Holder",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A set of three wall-mounted holders that organizes mops and brooms off the floor and out of the way.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-165",
    "name": "Mini Body Massager Battery Operated Multicolor ABS",
    "slug": "mini-body-massager-battery-operated-multicolor-abs",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A battery-operated mini body massager in multicolor ABS for soothing everyday aches anywhere.",
    "description": "A battery-operated mini body massager in multicolor ABS for soothing everyday aches anywhere. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1118,
    "compareAtPrice": 1718,
    "cogs": 818,
    "sku": "SA-165",
    "images": [
      "https://static.markaz.app/pakistan/products/1013-215-668672-product-1.webp",
      "https://static.markaz.app/pakistan/products/1013-215-668672-product-2.webp",
      "https://static.markaz.app/pakistan/products/1013-215-668672-product-3.webp",
      "https://static.markaz.app/pakistan/products/1013-215-668672-product-4.webp",
      "https://static.markaz.app/pakistan/products/1013-215-668672-product-5.webp",
      "https://static.markaz.app/pakistan/products/1013-215-668672-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v165-std",
        "name": "Standard",
        "sku": "SA-165-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Body Massager Battery Operated Multicolor ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A battery-operated mini body massager in multicolor ABS for soothing everyday aches anywhere.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-166",
    "name": "Portable Super bright Mini flashlight Black Metal USB Rechargeable",
    "slug": "portable-super-bright-mini-flashlight-black-metal-usb-rechargeable",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A super-bright black metal mini flashlight with USB recharging for pockets, bags, and emergencies.",
    "description": "A super-bright black metal mini flashlight with USB recharging for pockets, bags, and emergencies. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1016,
    "compareAtPrice": 1616,
    "cogs": 716,
    "sku": "SA-166",
    "images": [
      "https://static.markaz.app/pakistan/products/1773-121-706058-product-2.webp",
      "https://static.markaz.app/pakistan/products/1773-121-706058-product-3.webp",
      "https://static.markaz.app/pakistan/products/1773-121-706058-product-4.webp",
      "https://static.markaz.app/pakistan/products/1773-121-706058-product-5.webp",
      "https://static.markaz.app/pakistan/products/1773-121-706058-product-6.webp",
      "https://static.markaz.app/pakistan/products/1773-121-706058-product-7.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v166-std",
        "name": "Standard",
        "sku": "SA-166-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Portable Super bright Mini flashlight Black Metal USB Rechargeable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A super-bright black metal mini flashlight with USB recharging for pockets, bags, and emergencies.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-167",
    "name": "Rechargeable High Power LED Headlamp Black",
    "slug": "rechargeable-high-power-led-headlamp-black",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A rechargeable high-power LED headlamp that keeps both hands free for work, travel, and power cuts.",
    "description": "A rechargeable high-power LED headlamp that keeps both hands free for work, travel, and power cuts. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1088,
    "compareAtPrice": 1688,
    "cogs": 788,
    "sku": "SA-167",
    "images": [
      "https://static.markaz.app/pakistan/products/674-116-672775-product-2.webp",
      "https://static.markaz.app/pakistan/products/674-116-672775-product-3.webp",
      "https://static.markaz.app/pakistan/products/674-116-672775-product-4.webp",
      "https://static.markaz.app/pakistan/products/674-116-672775-product-5.webp",
      "https://static.markaz.app/pakistan/products/674-116-672775-product-6.webp",
      "https://static.markaz.app/pakistan/products/674-116-672775-product-7.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v167-std",
        "name": "Standard",
        "sku": "SA-167-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Rechargeable High Power LED Headlamp Black",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A rechargeable high-power LED headlamp that keeps both hands free for work, travel, and power cuts.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-168",
    "name": "360 USB Portable Hands Free Neck Fan Mini Cooling Random",
    "slug": "360-usb-portable-hands-free-neck-fan-mini-cooling-random",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A 360-degree USB portable hands-free neck fan for personal cooling at home, work, or on the go.",
    "description": "A 360-degree USB portable hands-free neck fan for personal cooling at home, work, or on the go. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1197,
    "compareAtPrice": 1797,
    "cogs": 897,
    "sku": "SA-168",
    "images": [
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200112HLMN-794444001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200112HLMN-794444001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200112HLMN-794444001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200112HLMN-794444001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200112HLMN-794444001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3872-121-MZ3872200112HLMN-794444001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v168-std",
        "name": "Standard",
        "sku": "SA-168-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 360 USB Portable Hands Free Neck Fan Mini Cooling Random",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 360-degree USB portable hands-free neck fan for personal cooling at home, work, or on the go.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-169",
    "name": "8 In 1 Led Screwdriver",
    "slug": "8-in-1-led-screwdriver",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "An 8-in-1 LED screwdriver set that lights up tight, dark repair spots while you work.",
    "description": "An 8-in-1 LED screwdriver set that lights up tight, dark repair spots while you work. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1028,
    "compareAtPrice": 1628,
    "cogs": 728,
    "sku": "SA-169",
    "images": [
      "https://static.markaz.app/pakistan/products/57-125-302301-product-1.jpg",
      "https://static.markaz.app/pakistan/products/57-125-302301-product-2.jpg",
      "https://static.markaz.app/pakistan/products/57-125-302301-product-3.jpg",
      "https://static.markaz.app/pakistan/products/57-125-302301-product-4.jpg",
      "https://static.markaz.app/pakistan/products/57-125-302301-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/57-125-302301-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v169-std",
        "name": "Standard",
        "sku": "SA-169-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 8 In 1 Led Screwdriver",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An 8-in-1 LED screwdriver set that lights up tight, dark repair spots while you work.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-170",
    "name": "Chilli Milli Micro LED Fairy Lights Battery Operated",
    "slug": "chilli-milli-micro-led-fairy-lights-battery-operated",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Battery-operated micro LED fairy lights that add a warm festive glow to rooms, jars, and events.",
    "description": "Battery-operated micro LED fairy lights that add a warm festive glow to rooms, jars, and events. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-170",
    "images": [
      "https://static.markaz.app/pakistan/products/594-184-299380-product-1.png",
      "https://static.markaz.app/pakistan/products/594-184-299380-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-184-299380-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-184-299380-product-1.png#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-184-299380-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-184-299380-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v170-std",
        "name": "Standard",
        "sku": "SA-170-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Chilli Milli Micro LED Fairy Lights Battery Operated",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Battery-operated micro LED fairy lights that add a warm festive glow to rooms, jars, and events.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-171",
    "name": "Mini Bunny LED Keychain Lights Multicolor ABS",
    "slug": "mini-bunny-led-keychain-lights-multicolor-abs",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A cute multicolor mini bunny LED keychain light for keys, bags, and quick nighttime visibility.",
    "description": "A cute multicolor mini bunny LED keychain light for keys, bags, and quick nighttime visibility. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 928,
    "compareAtPrice": 1528,
    "cogs": 628,
    "sku": "SA-171",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-408-671852-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671852-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671852-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671852-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671852-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671852-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v171-std",
        "name": "Standard",
        "sku": "SA-171-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Bunny LED Keychain Lights Multicolor ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A cute multicolor mini bunny LED keychain light for keys, bags, and quick nighttime visibility.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-172",
    "name": "COB LED Keychain Light 30W Rechargeable Black",
    "slug": "cob-led-keychain-light-30w-rechargeable-black",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A rechargeable 30W COB LED keychain light that delivers powerful pocket-sized brightness anywhere.",
    "description": "A rechargeable 30W COB LED keychain light that delivers powerful pocket-sized brightness anywhere. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1003,
    "compareAtPrice": 1603,
    "cogs": 703,
    "sku": "SA-172",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-116-665896-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-116-665896-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-116-665896-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-116-665896-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-116-665896-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-116-665896-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v172-std",
        "name": "Standard",
        "sku": "SA-172-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x COB LED Keychain Light 30W Rechargeable Black",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A rechargeable 30W COB LED keychain light that delivers powerful pocket-sized brightness anywhere.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-173",
    "name": "LED Balloons Pull Tab Light Festive Party Decor Pack of 5",
    "slug": "led-balloons-pull-tab-light-festive-party-decor-pack-of-5",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A pack of five pull-tab LED balloons that light up parties and festive decor with colorful glow.",
    "description": "A pack of five pull-tab LED balloons that light up parties and festive decor with colorful glow. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-173",
    "images": [
      "https://static.markaz.app/pakistan/products/558-394-680147-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-394-680147-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-394-680147-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-394-680147-product-4.webp",
      "https://static.markaz.app/pakistan/products/558-394-680147-product-5.webp",
      "https://static.markaz.app/pakistan/products/558-394-680147-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v173-std",
        "name": "Standard",
        "sku": "SA-173-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x LED Balloons Pull Tab Light Festive Party Decor Pack of 5",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of five pull-tab LED balloons that light up parties and festive decor with colorful glow.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-174",
    "name": "Wheel Sensor Lights Red Blue Green ABS Durable",
    "slug": "wheel-sensor-lights-red-blue-green-abs-durable",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Durable red, blue, and green ABS wheel sensor lights that glow in motion for safer, fun night rides.",
    "description": "Durable red, blue, and green ABS wheel sensor lights that glow in motion for safer, fun night rides. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 1017,
    "compareAtPrice": 1617,
    "cogs": 717,
    "sku": "SA-174",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-402-398057-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-402-398057-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-402-398057-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-402-398057-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1155-402-398057-product-5.jpg",
      "https://static.markaz.app/pakistan/products/1155-402-398057-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v174-std",
        "name": "Standard",
        "sku": "SA-174-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Wheel Sensor Lights Red Blue Green ABS Durable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Durable red, blue, and green ABS wheel sensor lights that glow in motion for safer, fun night rides.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-175",
    "name": "Pink Travel Toothbrush Holder for Bathroom Organization",
    "slug": "pink-travel-toothbrush-holder-for-bathroom-organization",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A pink travel toothbrush holder that keeps toothbrushes organized and protected at home or on the go.",
    "description": "A pink travel toothbrush holder that keeps toothbrushes organized and protected at home or on the go. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-175",
    "images": [
      "https://static.markaz.app/pakistan/products/575-50-486254-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/575-50-486254-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/575-50-486254-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/575-50-486254-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/575-50-486254-product-6.jpeg",
      "https://static.markaz.app/pakistan/products/575-50-486254-product-7.jpeg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v175-std",
        "name": "Standard",
        "sku": "SA-175-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pink Travel Toothbrush Holder for Bathroom Organization",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pink travel toothbrush holder that keeps toothbrushes organized and protected at home or on the go.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-176",
    "name": "Anti Soap Softening Holder with Drain Water Design",
    "slug": "anti-soap-softening-holder-with-drain-water-design",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A wall-mounted soap holder with a drainage design that keeps soap dry and stops it from softening.",
    "description": "A wall-mounted soap holder with a drainage design that keeps soap dry and stops it from softening. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-176",
    "images": [
      "https://static.markaz.app/pakistan/products/594-50-673570-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-50-673570-product-2.webp",
      "https://static.markaz.app/pakistan/products/594-50-673570-product-3.webp",
      "https://static.markaz.app/pakistan/products/594-50-673570-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-50-673570-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-50-673570-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v176-std",
        "name": "Standard",
        "sku": "SA-176-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Anti Soap Softening Holder with Drain Water Design",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A wall-mounted soap holder with a drainage design that keeps soap dry and stops it from softening.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-177",
    "name": "Stainless Steel Wall Hooks for Kitchen Bathroom Office",
    "slug": "stainless-steel-wall-hooks-for-kitchen-bathroom-office",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Stainless steel wall hooks for hanging towels and accessories in the bathroom, kitchen, or office.",
    "description": "Stainless steel wall hooks for hanging towels and accessories in the bathroom, kitchen, or office. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 995,
    "compareAtPrice": 1595,
    "cogs": 695,
    "sku": "SA-177",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-508200-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-508200-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-508200-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-508200-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-508200-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-508200-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v177-std",
        "name": "Standard",
        "sku": "SA-177-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Wall Hooks for Kitchen Bathroom Office",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Stainless steel wall hooks for hanging towels and accessories in the bathroom, kitchen, or office.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-178",
    "name": "Star Shaped Silicone Drain Strainer for Kitchen Sink",
    "slug": "star-shaped-silicone-drain-strainer-for-kitchen-sink",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A star-shaped silicone drain strainer that catches hair and debris to keep sink and bathroom drains clear.",
    "description": "A star-shaped silicone drain strainer that catches hair and debris to keep sink and bathroom drains clear. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 933,
    "compareAtPrice": 1533,
    "cogs": 633,
    "sku": "SA-178",
    "images": [
      "https://static.markaz.app/pakistan/products/594-50-265507-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-50-265507-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-50-265507-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-50-265507-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-50-265507-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-50-265507-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v178-std",
        "name": "Standard",
        "sku": "SA-178-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Star Shaped Silicone Drain Strainer for Kitchen Sink",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A star-shaped silicone drain strainer that catches hair and debris to keep sink and bathroom drains clear.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-179",
    "name": "Water Faucet Extender for Kitchen Safety & Style",
    "slug": "water-faucet-extender-for-kitchen-safety-style",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A faucet extender that brings the water stream closer, making hand washing easier and safer.",
    "description": "A faucet extender that brings the water stream closer, making hand washing easier and safer. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 920,
    "compareAtPrice": 1520,
    "cogs": 620,
    "sku": "SA-179",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-422891-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-422891-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-422891-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-422891-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-47-422891-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-47-422891-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v179-std",
        "name": "Standard",
        "sku": "SA-179-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Water Faucet Extender for Kitchen Safety & Style",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A faucet extender that brings the water stream closer, making hand washing easier and safer.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-180",
    "name": "Silicone AirPods Case Multi Color Protection",
    "slug": "silicone-airpods-case-multi-color-protection",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A multicolor silicone protective case that guards AirPods against scratches and drops at work or on the move.",
    "description": "A multicolor silicone protective case that guards AirPods against scratches and drops at work or on the move. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-180",
    "images": [
      "https://static.markaz.app/pakistan/products/704-97-668918-product-1.webp",
      "https://static.markaz.app/pakistan/products/704-97-668918-product-2.webp",
      "https://static.markaz.app/pakistan/products/704-97-668918-product-4.webp",
      "https://static.markaz.app/pakistan/products/704-97-668918-product-5.webp",
      "https://static.markaz.app/pakistan/products/704-97-668918-product-6.webp",
      "https://static.markaz.app/pakistan/products/704-97-668918-product-7.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v180-std",
        "name": "Standard",
        "sku": "SA-180-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone AirPods Case Multi Color Protection",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multicolor silicone protective case that guards AirPods against scratches and drops at work or on the move.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-181",
    "name": "65w Fast Data Cable Set for Android, Type C with Storage Box",
    "slug": "65w-fast-data-cable-set-for-android-type-c-with-storage-box",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A 65W fast-charging Type-C data cable set with a storage box, ideal for desk and travel use.",
    "description": "A 65W fast-charging Type-C data cable set with a storage box, ideal for desk and travel use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 957,
    "compareAtPrice": 1557,
    "cogs": 657,
    "sku": "SA-181",
    "images": [
      "https://static.markaz.app/pakistan/products/4731-90-MZ4731200002THPE-794961001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4731-90-MZ4731200002THPE-794961001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4731-90-MZ4731200002THPE-794961001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4731-90-MZ4731200002THPE-794961001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4731-90-MZ4731200002THPE-794961001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4731-90-MZ4731200002THPE-794961001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v181-std",
        "name": "Standard",
        "sku": "SA-181-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 65w Fast Data Cable Set for Android, Type C with Storage Box",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 65W fast-charging Type-C data cable set with a storage box, ideal for desk and travel use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-182",
    "name": "Gel Pen Set for Students & Professionals in Pakistan",
    "slug": "gel-pen-set-for-students-professionals-in-pakistan",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A smooth-writing gel pen set suited to students and professionals for everyday office notes.",
    "description": "A smooth-writing gel pen set suited to students and professionals for everyday office notes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 912,
    "compareAtPrice": 1512,
    "cogs": 612,
    "sku": "SA-182",
    "images": [
      "https://static.markaz.app/pakistan/products/558-397-540556-product-1.jpg",
      "https://static.markaz.app/pakistan/products/558-397-540556-product-2.jpg",
      "https://static.markaz.app/pakistan/products/558-397-540556-product-3.jpg",
      "https://static.markaz.app/pakistan/products/558-397-540556-product-4.jpg",
      "https://static.markaz.app/pakistan/products/558-397-540556-product-5.jpg",
      "https://static.markaz.app/pakistan/products/558-397-540556-product-1.jpg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v182-std",
        "name": "Standard",
        "sku": "SA-182-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Gel Pen Set for Students & Professionals in Pakistan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A smooth-writing gel pen set suited to students and professionals for everyday office notes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-183",
    "name": "Mini Desktop Trash Bin with Lid",
    "slug": "mini-desktop-trash-bin-with-lid",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A compact lidded desktop trash bin that keeps a work desk tidy without taking up space.",
    "description": "A compact lidded desktop trash bin that keeps a work desk tidy without taking up space. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-183",
    "images": [
      "https://static.markaz.app/pakistan/products/2885-46-748162-product-1.webp",
      "https://static.markaz.app/pakistan/products/2885-46-748162-product-2.webp",
      "https://static.markaz.app/pakistan/products/2885-46-748162-product-3.webp",
      "https://static.markaz.app/pakistan/products/2885-46-748162-product-4.webp",
      "https://static.markaz.app/pakistan/products/2885-46-748162-product-5.webp",
      "https://static.markaz.app/pakistan/products/2885-46-748162-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v183-std",
        "name": "Standard",
        "sku": "SA-183-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Desktop Trash Bin with Lid",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact lidded desktop trash bin that keeps a work desk tidy without taking up space.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-184",
    "name": "Neon Sticky Notes for Students Teachers Office Workers",
    "slug": "neon-sticky-notes-for-students-teachers-office-workers",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Bright neon sticky notes for reminders, bookmarks, and quick notes at the office or in class.",
    "description": "Bright neon sticky notes for reminders, bookmarks, and quick notes at the office or in class. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-184",
    "images": [
      "https://static.markaz.app/pakistan/products/691-185-272162-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/691-185-272162-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/691-185-272162-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/691-185-272162-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/691-185-272162-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/691-185-272162-product-1.jpeg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v184-std",
        "name": "Standard",
        "sku": "SA-184-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Neon Sticky Notes for Students Teachers Office Workers",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Bright neon sticky notes for reminders, bookmarks, and quick notes at the office or in class.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-27T00:00:00Z",
    "updatedAt": "2026-12-27T00:00:00Z"
  },
  {
    "id": "prod-185",
    "name": "Egg Cracker Opener Tool Egg Breaker",
    "slug": "egg-cracker-opener-tool-egg-breaker",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A handheld tool that cracks eggs cleanly and helps separate them without shell pieces.",
    "description": "A handheld tool that cracks eggs cleanly and helps separate them without shell pieces. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-185",
    "images": [
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200043HLMN-793746001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200043HLMN-793746001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200043HLMN-793746001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200043HLMN-793746001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200043HLMN-793746001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3872-47-MZ3872200043HLMN-793746001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v185-std",
        "name": "Standard",
        "sku": "SA-185-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Egg Cracker Opener Tool Egg Breaker",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A handheld tool that cracks eggs cleanly and helps separate them without shell pieces.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-186",
    "name": "Premium Stainless Steel Pizza Cutter Black Handle",
    "slug": "premium-stainless-steel-pizza-cutter-black-handle",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A stainless steel rolling pizza cutter with a black handle for slicing pizza easily.",
    "description": "A stainless steel rolling pizza cutter with a black handle for slicing pizza easily. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-186",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-379-666790-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-379-666790-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-379-666790-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-379-666790-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-379-666790-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-379-666790-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v186-std",
        "name": "Standard",
        "sku": "SA-186-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Stainless Steel Pizza Cutter Black Handle",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A stainless steel rolling pizza cutter with a black handle for slicing pizza easily.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-187",
    "name": "Silicone Garlic Cutter Orange Finger Size",
    "slug": "silicone-garlic-cutter-orange-finger-size",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A finger-sized silicone garlic cutter that helps slice garlic safely and quickly.",
    "description": "A finger-sized silicone garlic cutter that helps slice garlic safely and quickly. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 888,
    "compareAtPrice": 1488,
    "cogs": 588,
    "sku": "SA-187",
    "images": [
      "https://static.markaz.app/pakistan/products/691-47-455903-product-1.jpg",
      "https://static.markaz.app/pakistan/products/691-47-455903-product-2.jpg",
      "https://static.markaz.app/pakistan/products/691-47-455903-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/691-47-455903-product-2.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/691-47-455903-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/691-47-455903-product-2.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v187-std",
        "name": "Standard",
        "sku": "SA-187-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Garlic Cutter Orange Finger Size",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A finger-sized silicone garlic cutter that helps slice garlic safely and quickly.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-188",
    "name": "Black Egg Flipper Spatula for Home Cooking",
    "slug": "black-egg-flipper-spatula-for-home-cooking",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A black spatula designed for flipping eggs and other delicate foods while cooking.",
    "description": "A black spatula designed for flipping eggs and other delicate foods while cooking. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-188",
    "images": [
      "https://static.markaz.app/pakistan/products/691-379-466747-product-1.jpg",
      "https://static.markaz.app/pakistan/products/691-379-466747-product-2.jpg",
      "https://static.markaz.app/pakistan/products/691-379-466747-product-3.jpg",
      "https://static.markaz.app/pakistan/products/691-379-466747-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/691-379-466747-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/691-379-466747-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v188-std",
        "name": "Standard",
        "sku": "SA-188-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Egg Flipper Spatula for Home Cooking",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black spatula designed for flipping eggs and other delicate foods while cooking.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-189",
    "name": "Stainless Steel Potato Masher with Comfortable Handle",
    "slug": "stainless-steel-potato-masher-with-comfortable-handle",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A stainless steel masher with a comfortable handle for mashing potatoes and vegetables.",
    "description": "A stainless steel masher with a comfortable handle for mashing potatoes and vegetables. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 817,
    "compareAtPrice": 1417,
    "cogs": 517,
    "sku": "SA-189",
    "images": [
      "https://static.markaz.app/pakistan/products/4697-47-MZ4697200002LUXORA-793927001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4697-47-MZ4697200002LUXORA-793927001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4697-47-MZ4697200002LUXORA-793927001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4697-47-MZ4697200002LUXORA-793927001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4697-47-MZ4697200002LUXORA-793927001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4697-47-MZ4697200002LUXORA-793927001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v189-std",
        "name": "Standard",
        "sku": "SA-189-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Potato Masher with Comfortable Handle",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A stainless steel masher with a comfortable handle for mashing potatoes and vegetables.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-190",
    "name": "Artificial Flowers (AP0102)",
    "slug": "artificial-flowers-ap0102",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Artificial flowers for adding lasting color to vases, tables, and home displays.",
    "description": "Artificial flowers for adding lasting color to vases, tables, and home displays. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 998,
    "compareAtPrice": 1598,
    "cogs": 698,
    "sku": "SA-190",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200142DOTZ-795019001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200142DOTZ-795019001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200142DOTZ-795019001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200142DOTZ-795019001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200142DOTZ-795019001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200142DOTZ-795019001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v190-std",
        "name": "Standard",
        "sku": "SA-190-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Artificial Flowers (AP0102)",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Artificial flowers for adding lasting color to vases, tables, and home displays.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-191",
    "name": "Decorative Glass Storage Jar with Cream Felt Cover",
    "slug": "decorative-glass-storage-jar-with-cream-felt-cover",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A decorative glass jar with a cream felt cover for stylish small-item storage.",
    "description": "A decorative glass jar with a cream felt cover for stylish small-item storage. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-191",
    "images": [
      "https://static.markaz.app/pakistan/products/3610-184-MZ3610200008ZXSE-793359001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3610-184-MZ3610200008ZXSE-793359001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3610-184-MZ3610200008ZXSE-793359001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3610-184-MZ3610200008ZXSE-793359001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3610-184-MZ3610200008ZXSE-793359001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3610-184-MZ3610200008ZXSE-793359001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v191-std",
        "name": "Standard",
        "sku": "SA-191-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Decorative Glass Storage Jar with Cream Felt Cover",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A decorative glass jar with a cream felt cover for stylish small-item storage.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-192",
    "name": "Flower Design Flower Wall Decor",
    "slug": "flower-design-flower-wall-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A flower-design wall decoration that adds a floral accent to any room.",
    "description": "A flower-design wall decoration that adds a floral accent to any room. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-192",
    "images": [
      "https://static.markaz.app/pakistan/products/2134-275-733403-product-1.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733403-product-2.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733403-product-3.webp",
      "https://static.markaz.app/pakistan/products/2134-275-733403-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2134-275-733403-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2134-275-733403-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v192-std",
        "name": "Standard",
        "sku": "SA-192-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Flower Design Flower Wall Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A flower-design wall decoration that adds a floral accent to any room.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-193",
    "name": "Crescent Moon Star Serving Tray for Iftar & Ramadan",
    "slug": "crescent-moon-star-serving-tray-for-iftar-ramadan",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A crescent moon and star serving tray made for Ramadan and Iftar presentation.",
    "description": "A crescent moon and star serving tray made for Ramadan and Iftar presentation. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 957,
    "compareAtPrice": 1557,
    "cogs": 657,
    "sku": "SA-193",
    "images": [
      "https://static.markaz.app/pakistan/products/594-384-709708-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-384-709708-product-2.webp",
      "https://static.markaz.app/pakistan/products/594-384-709708-product-3.webp",
      "https://static.markaz.app/pakistan/products/594-384-709708-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-384-709708-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-384-709708-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v193-std",
        "name": "Standard",
        "sku": "SA-193-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Crescent Moon Star Serving Tray for Iftar & Ramadan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A crescent moon and star serving tray made for Ramadan and Iftar presentation.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-194",
    "name": "100pcs 3D Glow in the Dark Star Stickers for Walls",
    "slug": "100pcs-3d-glow-in-the-dark-star-stickers-for-walls",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Glow-in-the-dark star stickers that create a starry effect on walls and ceilings.",
    "description": "Glow-in-the-dark star stickers that create a starry effect on walls and ceilings. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-194",
    "images": [
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200044ANHB-793352001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200044ANHB-793352001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200044ANHB-793352001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200044ANHB-793352001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200044ANHB-793352001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/4297-275-MZ4297200044ANHB-793352001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v194-std",
        "name": "Standard",
        "sku": "SA-194-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 100pcs 3D Glow in the Dark Star Stickers for Walls",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Glow-in-the-dark star stickers that create a starry effect on walls and ceilings.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-195",
    "name": "Child Safety Lock for Cabinet Drawer and Fridge Safety Lock",
    "slug": "child-safety-lock-for-cabinet-drawer-and-fridge-safety-lock",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A child safety lock for cabinets, drawers, and fridges to help keep contents secure.",
    "description": "A child safety lock for cabinets, drawers, and fridges to help keep contents secure. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-195",
    "images": [
      "https://static.markaz.app/pakistan/products/4106-46-MZ4106200009ALANCASE-792638001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4106-46-MZ4106200009ALANCASE-792638001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4106-46-MZ4106200009ALANCASE-792638001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4106-46-MZ4106200009ALANCASE-792638001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/4106-46-MZ4106200009ALANCASE-792638001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/4106-46-MZ4106200009ALANCASE-792638001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v195-std",
        "name": "Standard",
        "sku": "SA-195-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Child Safety Lock for Cabinet Drawer and Fridge Safety Lock",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A child safety lock for cabinets, drawers, and fridges to help keep contents secure.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-196",
    "name": "Double Draft Door Window Seal Mat 36-39\" Washable Winter Summer",
    "slug": "double-draft-door-window-seal-mat-36-39-washable-winter-summer",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A washable double draft seal that helps block air gaps under doors and windows.",
    "description": "A washable double draft seal that helps block air gaps under doors and windows. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-196",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-299355-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299355-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299355-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299355-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-299355-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-46-299355-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v196-std",
        "name": "Standard",
        "sku": "SA-196-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Double Draft Door Window Seal Mat 36-39\" Washable Winter Summer",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A washable double draft seal that helps block air gaps under doors and windows.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-197",
    "name": "Modern Black Metal Mosquito Coil Stand for Home Patio",
    "slug": "modern-black-metal-mosquito-coil-stand-for-home-patio",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A black metal stand that holds mosquito coils safely at home or on a patio.",
    "description": "A black metal stand that holds mosquito coils safely at home or on a patio. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 916,
    "compareAtPrice": 1516,
    "cogs": 616,
    "sku": "SA-197",
    "images": [
      "https://static.markaz.app/pakistan/products/1675-46-641042-product-1.webp",
      "https://static.markaz.app/pakistan/products/1675-46-641042-product-2.webp",
      "https://static.markaz.app/pakistan/products/1675-46-641042-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1675-46-641042-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1675-46-641042-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/1675-46-641042-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v197-std",
        "name": "Standard",
        "sku": "SA-197-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Modern Black Metal Mosquito Coil Stand for Home Patio",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black metal stand that holds mosquito coils safely at home or on a patio.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-198",
    "name": "USB Type-C OTG Adapter Cable | USB-C Male to USB-A Female Converter",
    "slug": "usb-type-c-otg-adapter-cable-usb-c-male-to-usb-a-female-converter",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A USB-C to USB-A OTG adapter for connecting USB accessories to compatible devices.",
    "description": "A USB-C to USB-A OTG adapter for connecting USB accessories to compatible devices. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 893,
    "compareAtPrice": 1493,
    "cogs": 593,
    "sku": "SA-198",
    "images": [
      "https://static.markaz.app/pakistan/products/2948-90-756749-product-1.webp",
      "https://static.markaz.app/pakistan/products/2948-90-756749-product-2.webp",
      "https://static.markaz.app/pakistan/products/2948-90-756749-product-3.webp",
      "https://static.markaz.app/pakistan/products/2948-90-756749-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2948-90-756749-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2948-90-756749-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v198-std",
        "name": "Standard",
        "sku": "SA-198-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB Type-C OTG Adapter Cable | USB-C Male to USB-A Female Converter",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A USB-C to USB-A OTG adapter for connecting USB accessories to compatible devices.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-199",
    "name": "Phone Silicone Suction Cup Holder",
    "slug": "phone-silicone-suction-cup-holder",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A silicone suction holder that mounts a phone to smooth surfaces for hands-free use.",
    "description": "A silicone suction holder that mounts a phone to smooth surfaces for hands-free use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-199",
    "images": [
      "https://static.markaz.app/pakistan/products/2948-97-758785-product-1.webp",
      "https://static.markaz.app/pakistan/products/2948-97-758785-product-2.webp",
      "https://static.markaz.app/pakistan/products/2948-97-758785-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2948-97-758785-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2948-97-758785-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2948-97-758785-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v199-std",
        "name": "Standard",
        "sku": "SA-199-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Phone Silicone Suction Cup Holder",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A silicone suction holder that mounts a phone to smooth surfaces for hands-free use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-200",
    "name": "Foldable 8 Pcs Egg Tray Holder Storage Box Fridge Organizer",
    "slug": "foldable-8-pcs-egg-tray-holder-storage-box-fridge-organizer",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A foldable tray that stores eight eggs neatly and safely in the fridge.",
    "description": "A foldable tray that stores eight eggs neatly and safely in the fridge. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 817,
    "compareAtPrice": 1417,
    "cogs": 517,
    "sku": "SA-200",
    "images": [
      "https://static.markaz.app/pakistan/products/3872-382-MZ3872200048HLMN-793908001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3872-382-MZ3872200048HLMN-793908001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3872-382-MZ3872200048HLMN-793908001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3872-382-MZ3872200048HLMN-793908001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3872-382-MZ3872200048HLMN-793908001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3872-382-MZ3872200048HLMN-793908001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v200-std",
        "name": "Standard",
        "sku": "SA-200-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Foldable 8 Pcs Egg Tray Holder Storage Box Fridge Organizer",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A foldable tray that stores eight eggs neatly and safely in the fridge.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-201",
    "name": "Children's Dinosaur Travel Bags Non-Woven Zipper Closure",
    "slug": "children-s-dinosaur-travel-bags-non-woven-zipper-closure",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A dinosaur-print non-woven travel bag with a zipper for children's clothes and essentials.",
    "description": "A dinosaur-print non-woven travel bag with a zipper for children's clothes and essentials. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 957,
    "compareAtPrice": 1557,
    "cogs": 657,
    "sku": "SA-201",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-240-662336-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-240-662336-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-240-662336-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-240-662336-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1472-240-662336-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1472-240-662336-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v201-std",
        "name": "Standard",
        "sku": "SA-201-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Children's Dinosaur Travel Bags Non-Woven Zipper Closure",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A dinosaur-print non-woven travel bag with a zipper for children's clothes and essentials.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-202",
    "name": "Stylish Hanging Kitchen Storage Basket with Two Openings",
    "slug": "stylish-hanging-kitchen-storage-basket-with-two-openings",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A hanging storage basket with two openings for organizing kitchen produce and supplies.",
    "description": "A hanging storage basket with two openings for organizing kitchen produce and supplies. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-202",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-575913-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/594-46-575913-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/594-46-575913-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-575913-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-575913-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-46-575913-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v202-std",
        "name": "Standard",
        "sku": "SA-202-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stylish Hanging Kitchen Storage Basket with Two Openings",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A hanging storage basket with two openings for organizing kitchen produce and supplies.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-203",
    "name": "Pink Daisy Storage Bag 15kg Transparent Front",
    "slug": "pink-daisy-storage-bag-15kg-transparent-front",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A pink daisy storage bag with a transparent front for clothes and household items.",
    "description": "A pink daisy storage bag with a transparent front for clothes and household items. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-203",
    "images": [
      "https://static.markaz.app/pakistan/products/78-377-624098-product-1.jpg",
      "https://static.markaz.app/pakistan/products/78-377-624098-product-2.jpg",
      "https://static.markaz.app/pakistan/products/78-377-624098-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/78-377-624098-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/78-377-624098-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/78-377-624098-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v203-std",
        "name": "Standard",
        "sku": "SA-203-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pink Daisy Storage Bag 15kg Transparent Front",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pink daisy storage bag with a transparent front for clothes and household items.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-204",
    "name": "Waterproof Phone Pouch Multicolor Plastic Durable",
    "slug": "waterproof-phone-pouch-multicolor-plastic-durable",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A waterproof pouch that protects a phone from water during travel and outdoor use.",
    "description": "A waterproof pouch that protects a phone from water during travel and outdoor use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 907,
    "compareAtPrice": 1507,
    "cogs": 607,
    "sku": "SA-204",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-97-611906-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-97-611906-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-97-611906-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-97-611906-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1472-97-611906-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1472-97-611906-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v204-std",
        "name": "Standard",
        "sku": "SA-204-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Waterproof Phone Pouch Multicolor Plastic Durable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A waterproof pouch that protects a phone from water during travel and outdoor use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-205",
    "name": "Stainless Steel Blackhead Remover Tool for Skin Care",
    "slug": "stainless-steel-blackhead-remover-tool-for-skin-care",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A stainless steel skincare tool for removing blackheads and clearing pores.",
    "description": "A stainless steel skincare tool for removing blackheads and clearing pores. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-205",
    "images": [
      "https://static.markaz.app/pakistan/products/1338-343-539633-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1338-343-539633-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1338-343-539633-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1338-343-539633-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1338-343-539633-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/1338-343-539633-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v205-std",
        "name": "Standard",
        "sku": "SA-205-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Blackhead Remover Tool for Skin Care",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A stainless steel skincare tool for removing blackheads and clearing pores.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-206",
    "name": "Premium Stainless Steel Nose Hair Trimmer Silver",
    "slug": "premium-stainless-steel-nose-hair-trimmer-silver",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A stainless steel nose hair trimmer for neat and precise grooming.",
    "description": "A stainless steel nose hair trimmer for neat and precise grooming. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-206",
    "images": [
      "https://static.markaz.app/pakistan/products/1338-241-457550-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-457550-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-457550-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-457550-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1338-241-457550-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1338-241-457550-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v206-std",
        "name": "Standard",
        "sku": "SA-206-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Stainless Steel Nose Hair Trimmer Silver",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A stainless steel nose hair trimmer for neat and precise grooming.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-207",
    "name": "Handheld Cleaning Brush with Soap Dispenser",
    "slug": "handheld-cleaning-brush-with-soap-dispenser",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A handheld cleaning brush with a built-in soap dispenser for washing dishes and surfaces.",
    "description": "A handheld cleaning brush with a built-in soap dispenser for washing dishes and surfaces. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 843,
    "compareAtPrice": 1443,
    "cogs": 543,
    "sku": "SA-207",
    "images": [
      "https://static.markaz.app/pakistan/products/3610-47-MZ3610200006ZXSE-793327001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3610-47-MZ3610200006ZXSE-793327001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3610-47-MZ3610200006ZXSE-793327001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3610-47-MZ3610200006ZXSE-793327001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3610-47-MZ3610200006ZXSE-793327001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3610-47-MZ3610200006ZXSE-793327001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v207-std",
        "name": "Standard",
        "sku": "SA-207-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Handheld Cleaning Brush with Soap Dispenser",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A handheld cleaning brush with a built-in soap dispenser for washing dishes and surfaces.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-208",
    "name": "Slower Hair Regrowth Face Threading Remover Tool",
    "slug": "slower-hair-regrowth-face-threading-remover-tool",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A face threading tool for removing unwanted facial hair at home.",
    "description": "A face threading tool for removing unwanted facial hair at home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 858,
    "compareAtPrice": 1458,
    "cogs": 558,
    "sku": "SA-208",
    "images": [
      "https://static.markaz.app/pakistan/products/801-282-378752-product-1.webp",
      "https://static.markaz.app/pakistan/products/801-282-378752-product-2.webp",
      "https://static.markaz.app/pakistan/products/801-282-378752-product-3.webp",
      "https://static.markaz.app/pakistan/products/801-282-378752-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/801-282-378752-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/801-282-378752-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v208-std",
        "name": "Standard",
        "sku": "SA-208-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Slower Hair Regrowth Face Threading Remover Tool",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A face threading tool for removing unwanted facial hair at home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-209",
    "name": "6 Pcs Ear Cleaning Tool Kit Ear Pick Tools Wax Removal Kit",
    "slug": "6-pcs-ear-cleaning-tool-kit-ear-pick-tools-wax-removal-kit",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A six-piece ear cleaning kit with picks for removing ear wax.",
    "description": "A six-piece ear cleaning kit with picks for removing ear wax. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-209",
    "images": [
      "https://static.markaz.app/pakistan/products/3102-343-MZ3102200088ROPK-767826001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3102-343-MZ3102200088ROPK-767826001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3102-343-MZ3102200088ROPK-767826001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3102-343-MZ3102200088ROPK-767826001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3102-343-MZ3102200088ROPK-767826001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3102-343-MZ3102200088ROPK-767826001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v209-std",
        "name": "Standard",
        "sku": "SA-209-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 6 Pcs Ear Cleaning Tool Kit Ear Pick Tools Wax Removal Kit",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A six-piece ear cleaning kit with picks for removing ear wax.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-210",
    "name": "LED Rectangle Anti-Fog Light for Motorcycles",
    "slug": "led-rectangle-anti-fog-light-for-motorcycles",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A rectangular LED anti-fog light that improves motorcycle visibility in poor weather.",
    "description": "A rectangular LED anti-fog light that improves motorcycle visibility in poor weather. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-210",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-51-MZ1155200286SEHB-781200001-product-1.webp",
      "https://static.markaz.app/pakistan/products/1155-51-MZ1155200286SEHB-781200001-product-2.webp",
      "https://static.markaz.app/pakistan/products/1155-51-MZ1155200286SEHB-781200001-product-3.webp",
      "https://static.markaz.app/pakistan/products/1155-51-MZ1155200286SEHB-781200001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-51-MZ1155200286SEHB-781200001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-51-MZ1155200286SEHB-781200001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v210-std",
        "name": "Standard",
        "sku": "SA-210-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x LED Rectangle Anti-Fog Light for Motorcycles",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A rectangular LED anti-fog light that improves motorcycle visibility in poor weather.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-211",
    "name": "Premium LED Strobe Light for Motorcycles 7 Colors USB Rechargeable Water Resistant",
    "slug": "premium-led-strobe-light-for-motorcycles-7-colors-usb-rechargeable-water-resistant",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A USB-rechargeable seven-color LED strobe light for motorcycles.",
    "description": "A USB-rechargeable seven-color LED strobe light for motorcycles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-211",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-3.jpeg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v211-std",
        "name": "Standard",
        "sku": "SA-211-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium LED Strobe Light for Motorcycles 7 Colors USB Rechargeable Water Resistant",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A USB-rechargeable seven-color LED strobe light for motorcycles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-212",
    "name": "Compact LED Bike Safety Light Red Strap Paste Mode",
    "slug": "compact-led-bike-safety-light-red-strap-paste-mode",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A compact red LED bike safety light with a strap for visibility on the road.",
    "description": "A compact red LED bike safety light with a strap for visibility on the road. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-212",
    "images": [
      "https://static.markaz.app/pakistan/products/691-192-601040-product-1.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-2.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-3.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v212-std",
        "name": "Standard",
        "sku": "SA-212-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Compact LED Bike Safety Light Red Strap Paste Mode",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact red LED bike safety light with a strap for visibility on the road.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-213",
    "name": "Ultra-Slim Bike & Gadget LED Light Kit for All Bikes",
    "slug": "ultra-slim-bike-gadget-led-light-kit-for-all-bikes",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "An ultra-slim LED light kit for adding bright lighting to bikes and gadgets.",
    "description": "An ultra-slim LED light kit for adding bright lighting to bikes and gadgets. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-213",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200280SEHB-781194001-product-1.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200280SEHB-781194001-product-3.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200280SEHB-781194001-product-4.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200280SEHB-781194001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200280SEHB-781194001-product-3.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200280SEHB-781194001-product-4.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v213-std",
        "name": "Standard",
        "sku": "SA-213-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Ultra-Slim Bike & Gadget LED Light Kit for All Bikes",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An ultra-slim LED light kit for adding bright lighting to bikes and gadgets.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-214",
    "name": "Red Mini Bike Indicator Lights 4Pc Plastic Set",
    "slug": "red-mini-bike-indicator-lights-4pc-plastic-set",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A four-piece set of red mini indicator lights for bikes.",
    "description": "A four-piece set of red mini indicator lights for bikes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-214",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-389248-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-389248-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-389248-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-389248-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-389248-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-389248-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v214-std",
        "name": "Standard",
        "sku": "SA-214-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Red Mini Bike Indicator Lights 4Pc Plastic Set",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A four-piece set of red mini indicator lights for bikes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-215",
    "name": "Hair Dryer Cap Bath Towel , 1 pc",
    "slug": "hair-dryer-cap-bath-towel-1-pc",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A hair dryer cap towel that helps dry and wrap wet hair after bathing.",
    "description": "A hair dryer cap towel that helps dry and wrap wet hair after bathing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 848,
    "compareAtPrice": 1448,
    "cogs": 548,
    "sku": "SA-215",
    "images": [
      "https://static.markaz.app/pakistan/products/3174-50-MZ3174200009OESP-787911001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3174-50-MZ3174200009OESP-787911001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3174-50-MZ3174200009OESP-787911001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3174-50-MZ3174200009OESP-787911001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3174-50-MZ3174200009OESP-787911001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3174-50-MZ3174200009OESP-787911001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v215-std",
        "name": "Standard",
        "sku": "SA-215-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Hair Dryer Cap Bath Towel , 1 pc",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A hair dryer cap towel that helps dry and wrap wet hair after bathing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-216",
    "name": "360-Degree Fan Faucet with Water Saving BPA Free",
    "slug": "360-degree-fan-faucet-with-water-saving-bpa-free",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A 360-degree fan faucet attachment designed to save water and spread the flow.",
    "description": "A 360-degree fan faucet attachment designed to save water and spread the flow. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 867,
    "compareAtPrice": 1467,
    "cogs": 567,
    "sku": "SA-216",
    "images": [
      "https://static.markaz.app/pakistan/products/1787-47-681281-product-1.webp",
      "https://static.markaz.app/pakistan/products/1787-47-681281-product-2.webp",
      "https://static.markaz.app/pakistan/products/1787-47-681281-product-3.webp",
      "https://static.markaz.app/pakistan/products/1787-47-681281-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1787-47-681281-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1787-47-681281-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v216-std",
        "name": "Standard",
        "sku": "SA-216-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 360-Degree Fan Faucet with Water Saving BPA Free",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 360-degree fan faucet attachment designed to save water and spread the flow.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-217",
    "name": "Multicolor Portable Soap Holder 2 Pcs for Effortless Bathroom Organization",
    "slug": "multicolor-portable-soap-holder-2-pcs-for-effortless-bathroom-organization",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A two-piece portable soap holder set for keeping soap organized in the bathroom.",
    "description": "A two-piece portable soap holder set for keeping soap organized in the bathroom. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 993,
    "compareAtPrice": 1593,
    "cogs": 693,
    "sku": "SA-217",
    "images": [
      "https://static.markaz.app/pakistan/products/268-50-744919-product-1.webp",
      "https://static.markaz.app/pakistan/products/268-50-744919-product-2.webp",
      "https://static.markaz.app/pakistan/products/268-50-744919-product-3.webp",
      "https://static.markaz.app/pakistan/products/268-50-744919-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/268-50-744919-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/268-50-744919-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v217-std",
        "name": "Standard",
        "sku": "SA-217-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multicolor Portable Soap Holder 2 Pcs for Effortless Bathroom Organization",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A two-piece portable soap holder set for keeping soap organized in the bathroom.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-218",
    "name": "Wooden 6-Roller Foot Massager for Pain Relief and Relaxation",
    "slug": "wooden-6-roller-foot-massager-for-pain-relief-and-relaxation",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A wooden six-roller foot massager for relaxing tired feet.",
    "description": "A wooden six-roller foot massager for relaxing tired feet. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 797,
    "compareAtPrice": 1397,
    "cogs": 497,
    "sku": "SA-218",
    "images": [
      "https://static.markaz.app/pakistan/products/4324-223-MZ4324200013MHSC-793863001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4324-223-MZ4324200013MHSC-793863001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4324-223-MZ4324200013MHSC-793863001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4324-223-MZ4324200013MHSC-793863001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4324-223-MZ4324200013MHSC-793863001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4324-223-MZ4324200013MHSC-793863001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v218-std",
        "name": "Standard",
        "sku": "SA-218-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Wooden 6-Roller Foot Massager for Pain Relief and Relaxation",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A wooden six-roller foot massager for relaxing tired feet.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-219",
    "name": "Multicolor Jersey Toilet Seat Covers for 1 Seater",
    "slug": "multicolor-jersey-toilet-seat-covers-for-1-seater",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A multicolor jersey toilet seat cover for added comfort and hygiene.",
    "description": "A multicolor jersey toilet seat cover for added comfort and hygiene. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-219",
    "images": [
      "https://static.markaz.app/pakistan/products/2221-57-698759-product-1.webp",
      "https://static.markaz.app/pakistan/products/2221-57-698759-product-2.webp",
      "https://static.markaz.app/pakistan/products/2221-57-698759-product-3.webp",
      "https://static.markaz.app/pakistan/products/2221-57-698759-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2221-57-698759-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2221-57-698759-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v219-std",
        "name": "Standard",
        "sku": "SA-219-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multicolor Jersey Toilet Seat Covers for 1 Seater",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multicolor jersey toilet seat cover for added comfort and hygiene.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-220",
    "name": "Plastic Mouse Trap for Home Office Rodent Control",
    "slug": "plastic-mouse-trap-for-home-office-rodent-control",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A plastic mouse trap for rodent control at home or in the office.",
    "description": "A plastic mouse trap for rodent control at home or in the office. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-220",
    "images": [
      "https://static.markaz.app/pakistan/products/1629-46-545484-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1629-46-545484-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1629-46-545484-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1629-46-545484-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1629-46-545484-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1629-46-545484-product-3.jpeg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v220-std",
        "name": "Standard",
        "sku": "SA-220-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Plastic Mouse Trap for Home Office Rodent Control",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A plastic mouse trap for rodent control at home or in the office.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-221",
    "name": "Glass Viper Cleaner for Windows Mirrors Office Glass",
    "slug": "glass-viper-cleaner-for-windows-mirrors-office-glass",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A glass cleaner tool for windows, mirrors, and office glass.",
    "description": "A glass cleaner tool for windows, mirrors, and office glass. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 944,
    "compareAtPrice": 1544,
    "cogs": 644,
    "sku": "SA-221",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-299341-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299341-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-299341-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-299341-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-46-299341-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-46-299341-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v221-std",
        "name": "Standard",
        "sku": "SA-221-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Glass Viper Cleaner for Windows Mirrors Office Glass",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A glass cleaner tool for windows, mirrors, and office glass.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-222",
    "name": "3 Pcs Fine Point Paint Brushes Set for Art School Office Supplies",
    "slug": "3-pcs-fine-point-paint-brushes-set-for-art-school-office-supplies",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A three-piece fine-point paint brush set for art, school, and office use.",
    "description": "A three-piece fine-point paint brush set for art, school, and office use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 880,
    "compareAtPrice": 1480,
    "cogs": 580,
    "sku": "SA-222",
    "images": [
      "https://static.markaz.app/pakistan/products/558-185-301922-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/558-185-301922-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/558-185-301922-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-185-301922-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-185-301922-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/558-185-301922-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v222-std",
        "name": "Standard",
        "sku": "SA-222-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 3 Pcs Fine Point Paint Brushes Set for Art School Office Supplies",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A three-piece fine-point paint brush set for art, school, and office use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-223",
    "name": "4-in-1 Bubble Stamp Ball Pen with Light Ballpoint",
    "slug": "4-in-1-bubble-stamp-ball-pen-with-light-ballpoint",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A four-in-one ball pen with a bubble stamp and built-in light.",
    "description": "A four-in-one ball pen with a bubble stamp and built-in light. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 867,
    "compareAtPrice": 1467,
    "cogs": 567,
    "sku": "SA-223",
    "images": [
      "https://static.markaz.app/pakistan/products/1165-398-693429-product-1.webp",
      "https://static.markaz.app/pakistan/products/1165-398-693429-product-2.webp",
      "https://static.markaz.app/pakistan/products/1165-398-693429-product-3.webp",
      "https://static.markaz.app/pakistan/products/1165-398-693429-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1165-398-693429-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1165-398-693429-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v223-std",
        "name": "Standard",
        "sku": "SA-223-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 4-in-1 Bubble Stamp Ball Pen with Light Ballpoint",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A four-in-one ball pen with a bubble stamp and built-in light.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-224",
    "name": "Classic Handcrafted Leather Wallet with ID Window",
    "slug": "classic-handcrafted-leather-wallet-with-id-window",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A handcrafted leather wallet with an ID window for cards and everyday essentials.",
    "description": "A handcrafted leather wallet with an ID window for cards and everyday essentials. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-224",
    "images": [
      "https://static.markaz.app/pakistan/products/2335-147-732505-product-1.webp",
      "https://static.markaz.app/pakistan/products/2335-147-732505-product-2.webp",
      "https://static.markaz.app/pakistan/products/2335-147-732505-product-3.webp",
      "https://static.markaz.app/pakistan/products/2335-147-732505-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2335-147-732505-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2335-147-732505-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v224-std",
        "name": "Standard",
        "sku": "SA-224-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Classic Handcrafted Leather Wallet with ID Window",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A handcrafted leather wallet with an ID window for cards and everyday essentials.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-28T00:00:00Z",
    "updatedAt": "2026-12-28T00:00:00Z"
  },
  {
    "id": "prod-225",
    "name": "5-in-1 Vegetable Slicer Cutter Peeler Grater 2 Pcs",
    "slug": "5-in-1-vegetable-slicer-cutter-peeler-grater-2-pcs",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A multi-function slicer, cutter, peeler and grater set for everyday vegetable prep.",
    "description": "A multi-function slicer, cutter, peeler and grater set for everyday vegetable prep. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-225",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-379-671866-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-379-671866-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-379-671866-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-379-671866-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-379-671866-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-379-671866-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v225-std",
        "name": "Standard",
        "sku": "SA-225-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 5-in-1 Vegetable Slicer Cutter Peeler Grater 2 Pcs",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multi-function slicer, cutter, peeler and grater set for everyday vegetable prep.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-226",
    "name": "Mini Slice Shredder Plastic Peeler",
    "slug": "mini-slice-shredder-plastic-peeler",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A compact plastic peeler and shredder for vegetables.",
    "description": "A compact plastic peeler and shredder for vegetables. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 849,
    "compareAtPrice": 1449,
    "cogs": 549,
    "sku": "SA-226",
    "images": [
      "https://static.markaz.app/pakistan/products/57-25097-134924-product-1.jpg",
      "https://static.markaz.app/pakistan/products/57-25097-134924-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/57-25097-134924-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/57-25097-134924-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/57-25097-134924-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/57-25097-134924-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v226-std",
        "name": "Standard",
        "sku": "SA-226-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Slice Shredder Plastic Peeler",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact plastic peeler and shredder for vegetables.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-227",
    "name": "Steel Wire Kitchen Gloves Silver Stranded Cleaning",
    "slug": "steel-wire-kitchen-gloves-silver-stranded-cleaning",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Steel-wire stranded gloves for kitchen cleaning tasks.",
    "description": "Steel-wire stranded gloves for kitchen cleaning tasks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 985,
    "compareAtPrice": 1585,
    "cogs": 685,
    "sku": "SA-227",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-426835-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426835-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426835-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426835-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426835-product-5.jpg",
      "https://static.markaz.app/pakistan/products/594-46-426835-product-1.jpg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v227-std",
        "name": "Standard",
        "sku": "SA-227-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Steel Wire Kitchen Gloves Silver Stranded Cleaning",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Steel-wire stranded gloves for kitchen cleaning tasks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-228",
    "name": "Measuring Cups & Spoons Pack of 10 Black Plastic",
    "slug": "measuring-cups-spoons-pack-of-10-black-plastic",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A pack of 10 black plastic measuring cups and spoons for accurate cooking measures.",
    "description": "A pack of 10 black plastic measuring cups and spoons for accurate cooking measures. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 944,
    "compareAtPrice": 1544,
    "cogs": 644,
    "sku": "SA-228",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-299362-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299362-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299362-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299362-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-299362-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-47-299362-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v228-std",
        "name": "Standard",
        "sku": "SA-228-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Measuring Cups & Spoons Pack of 10 Black Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of 10 black plastic measuring cups and spoons for accurate cooking measures.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-229",
    "name": "Garlic & Ginger Grater with Hand Protector Green",
    "slug": "garlic-ginger-grater-with-hand-protector-green",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A garlic and ginger grater with a hand protector for safe grating.",
    "description": "A garlic and ginger grater with a hand protector for safe grating. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-229",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-271134-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271134-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271134-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271134-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271134-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-271134-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v229-std",
        "name": "Standard",
        "sku": "SA-229-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Garlic & Ginger Grater with Hand Protector Green",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A garlic and ginger grater with a hand protector for safe grating.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-230",
    "name": "Subhanallah Calligraphy Art Arabic Wall Decor",
    "slug": "subhanallah-calligraphy-art-arabic-wall-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Arabic calligraphy wall decor for home walls.",
    "description": "Arabic calligraphy wall decor for home walls. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 998,
    "compareAtPrice": 1598,
    "cogs": 698,
    "sku": "SA-230",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200273DOTZ-796750001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200273DOTZ-796750001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200273DOTZ-796750001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200273DOTZ-796750001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200273DOTZ-796750001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200273DOTZ-796750001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v230-std",
        "name": "Standard",
        "sku": "SA-230-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Subhanallah Calligraphy Art Arabic Wall Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Arabic calligraphy wall decor for home walls.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-231",
    "name": "Flower Design Flower Wall Decor",
    "slug": "flower-design-flower-wall-decor-231",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A flower-design wall decor piece for home decoration.",
    "description": "A flower-design wall decor piece for home decoration. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-231",
    "images": [
      "https://static.markaz.app/pakistan/products/2275-275-733412-product-1.webp",
      "https://static.markaz.app/pakistan/products/2275-275-733412-product-2.webp",
      "https://static.markaz.app/pakistan/products/2275-275-733412-product-3.webp",
      "https://static.markaz.app/pakistan/products/2275-275-733412-product-4.webp",
      "https://static.markaz.app/pakistan/products/2275-275-733412-product-5.webp",
      "https://static.markaz.app/pakistan/products/2275-275-733412-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v231-std",
        "name": "Standard",
        "sku": "SA-231-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Flower Design Flower Wall Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A flower-design wall decor piece for home decoration.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-232",
    "name": "Mini Faux Flower",
    "slug": "mini-faux-flower",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A mini artificial flower for home decoration.",
    "description": "A mini artificial flower for home decoration. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-232",
    "images": [
      "https://static.markaz.app/pakistan/products/2634-184-MZ2634200010MXSP-786059001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2634-184-MZ2634200010MXSP-786059001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2634-184-MZ2634200010MXSP-786059001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2634-184-MZ2634200010MXSP-786059001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2634-184-MZ2634200010MXSP-786059001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2634-184-MZ2634200010MXSP-786059001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v232-std",
        "name": "Standard",
        "sku": "SA-232-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Faux Flower",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A mini artificial flower for home decoration.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-233",
    "name": "Flower Design Wall Frame",
    "slug": "flower-design-wall-frame",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A flower-design wall frame for home decoration.",
    "description": "A flower-design wall frame for home decoration. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-233",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200061DOTZ-785575001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200061DOTZ-785575001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200061DOTZ-785575001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200061DOTZ-785575001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200061DOTZ-785575001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200061DOTZ-785575001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v233-std",
        "name": "Standard",
        "sku": "SA-233-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Flower Design Wall Frame",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A flower-design wall frame for home decoration.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-234",
    "name": "Mosque Design Wall Frame",
    "slug": "mosque-design-wall-frame",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A mosque-design wall frame for home decoration.",
    "description": "A mosque-design wall frame for home decoration. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-234",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200135DOTZ-787676001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200135DOTZ-787676001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200135DOTZ-787676001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200135DOTZ-787676001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200135DOTZ-787676001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200135DOTZ-787676001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v234-std",
        "name": "Standard",
        "sku": "SA-234-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mosque Design Wall Frame",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A mosque-design wall frame for home decoration.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-235",
    "name": "60W Multifunction Data Cable Set Fast Charging Cable Kit with Storage Case",
    "slug": "60w-multifunction-data-cable-set-fast-charging-cable-kit-with-storage-case",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A 60W multifunction fast-charging data cable kit with a storage case.",
    "description": "A 60W multifunction fast-charging data cable kit with a storage case. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-235",
    "images": [
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200159OKS-762343001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200159OKS-762343001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200159OKS-762343001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200159OKS-762343001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200159OKS-762343001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200159OKS-762343001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v235-std",
        "name": "Standard",
        "sku": "SA-235-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 60W Multifunction Data Cable Set Fast Charging Cable Kit with Storage Case",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 60W multifunction fast-charging data cable kit with a storage case.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-236",
    "name": "Child Safety Latch Refrigerator Door Safety Lock",
    "slug": "child-safety-latch-refrigerator-door-safety-lock",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A child safety latch lock for refrigerator doors.",
    "description": "A child safety latch lock for refrigerator doors. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 953,
    "compareAtPrice": 1553,
    "cogs": 653,
    "sku": "SA-236",
    "images": [
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200031ANHB-792626001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200031ANHB-792626001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200031ANHB-792626001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200031ANHB-792626001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200031ANHB-792626001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/4297-46-MZ4297200031ANHB-792626001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v236-std",
        "name": "Standard",
        "sku": "SA-236-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Child Safety Latch Refrigerator Door Safety Lock",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A child safety latch lock for refrigerator doors.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-237",
    "name": "Pack of 4 Silicone Door Knob Wall Protector",
    "slug": "pack-of-4-silicone-door-knob-wall-protector",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A pack of 4 silicone door knob wall protectors.",
    "description": "A pack of 4 silicone door knob wall protectors. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-237",
    "images": [
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200198AAOESE-796511001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200198AAOESE-796511001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200198AAOESE-796511001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200198AAOESE-796511001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200198AAOESE-796511001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200198AAOESE-796511001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v237-std",
        "name": "Standard",
        "sku": "SA-237-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pack of 4 Silicone Door Knob Wall Protector",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of 4 silicone door knob wall protectors.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-238",
    "name": "Smart Watch Magnetic USB Charging Cable",
    "slug": "smart-watch-magnetic-usb-charging-cable",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A magnetic USB charging cable for smart watches.",
    "description": "A magnetic USB charging cable for smart watches. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-238",
    "images": [
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200174OKS-769352001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200174OKS-769352001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200174OKS-769352001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200174OKS-769352001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200174OKS-769352001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2674-90-MZ2674200174OKS-769352001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v238-std",
        "name": "Standard",
        "sku": "SA-238-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Smart Watch Magnetic USB Charging Cable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A magnetic USB charging cable for smart watches.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-239",
    "name": "Tecno Smart Earphone",
    "slug": "tecno-smart-earphone",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Tecno smart earphones for everyday listening.",
    "description": "Tecno smart earphones for everyday listening. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 953,
    "compareAtPrice": 1553,
    "cogs": 653,
    "sku": "SA-239",
    "images": [
      "https://static.markaz.app/pakistan/products/578-86-387990-product-1.jpg",
      "https://static.markaz.app/pakistan/products/578-86-387990-product-2.jpg",
      "https://static.markaz.app/pakistan/products/578-86-387990-product-3.jpg",
      "https://static.markaz.app/pakistan/products/578-86-387990-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/578-86-387990-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/578-86-387990-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v239-std",
        "name": "Standard",
        "sku": "SA-239-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Tecno Smart Earphone",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Tecno smart earphones for everyday listening.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-240",
    "name": "Panda Design Folding Storage Bags (Random Color)",
    "slug": "panda-design-folding-storage-bags-random-color",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Panda-design folding storage bags in a random colour.",
    "description": "Panda-design folding storage bags in a random colour. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-240",
    "images": [
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200027ROPK-product-1.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200027ROPK-product-2.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200027ROPK-product-3.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200027ROPK-product-4.webp",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200027ROPK-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3102-377-MZ3102200027ROPK-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v240-std",
        "name": "Standard",
        "sku": "SA-240-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Panda Design Folding Storage Bags (Random Color)",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Panda-design folding storage bags in a random colour.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-241",
    "name": "Transparent 6-Pocket Handbag Organizer for Home Closet",
    "slug": "transparent-6-pocket-handbag-organizer-for-home-closet",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A transparent 6-pocket handbag organizer for closet storage.",
    "description": "A transparent 6-pocket handbag organizer for closet storage. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-241",
    "images": [
      "https://static.markaz.app/pakistan/products/571-40378-221714-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221714-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221714-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/571-40378-221714-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/571-40378-221714-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/571-40378-221714-product-3.jpeg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v241-std",
        "name": "Standard",
        "sku": "SA-241-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Transparent 6-Pocket Handbag Organizer for Home Closet",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A transparent 6-pocket handbag organizer for closet storage.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-242",
    "name": "Stylish Shoe Storage Bag Grey 12-Grid Durable",
    "slug": "stylish-shoe-storage-bag-grey-12-grid-durable",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A grey 12-grid shoe storage bag for keeping shoes organised.",
    "description": "A grey 12-grid shoe storage bag for keeping shoes organised. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-242",
    "images": [
      "https://static.markaz.app/pakistan/products/133-377-569935-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/133-377-569935-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/133-377-569935-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/133-377-569935-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/133-377-569935-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/133-377-569935-product-2.jpeg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v242-std",
        "name": "Standard",
        "sku": "SA-242-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stylish Shoe Storage Bag Grey 12-Grid Durable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A grey 12-grid shoe storage bag for keeping shoes organised.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-243",
    "name": "Premium Non-Woven Storage Bag 25KG Dust Proof Water Resistant",
    "slug": "premium-non-woven-storage-bag-25kg-dust-proof-water-resistant",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A 25KG non-woven storage bag that is dust-proof and water resistant.",
    "description": "A 25KG non-woven storage bag that is dust-proof and water resistant. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-243",
    "images": [
      "https://static.markaz.app/pakistan/products/360-34340-187972-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/360-34340-187972-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/360-34340-187972-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/360-34340-187972-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/360-34340-187972-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/360-34340-187972-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v243-std",
        "name": "Standard",
        "sku": "SA-243-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Non-Woven Storage Bag 25KG Dust Proof Water Resistant",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 25KG non-woven storage bag that is dust-proof and water resistant.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-244",
    "name": "Adjustable Storage Basket for Fridge Plastic Basket",
    "slug": "adjustable-storage-basket-for-fridge-plastic-basket",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "An adjustable plastic storage basket for fridge organisation.",
    "description": "An adjustable plastic storage basket for fridge organisation. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-244",
    "images": [
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200001NREEAL-795860001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200001NREEAL-795860001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200001NREEAL-795860001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200001NREEAL-795860001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200001NREEAL-795860001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200001NREEAL-795860001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v244-std",
        "name": "Standard",
        "sku": "SA-244-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Adjustable Storage Basket for Fridge Plastic Basket",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An adjustable plastic storage basket for fridge organisation.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-245",
    "name": "Premium Quality Nail Cutter Nail Clippers",
    "slug": "premium-quality-nail-cutter-nail-clippers",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Premium quality nail clippers for everyday grooming.",
    "description": "Premium quality nail clippers for everyday grooming. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 927,
    "compareAtPrice": 1527,
    "cogs": 627,
    "sku": "SA-245",
    "images": [
      "https://static.markaz.app/pakistan/products/4758-258-MZ4758200017AP-795083001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4758-258-MZ4758200017AP-795083001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4758-258-MZ4758200017AP-795083001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4758-258-MZ4758200017AP-795083001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4758-258-MZ4758200017AP-795083001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4758-258-MZ4758200017AP-795083001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v245-std",
        "name": "Standard",
        "sku": "SA-245-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Quality Nail Cutter Nail Clippers",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Premium quality nail clippers for everyday grooming.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-246",
    "name": "Stylish Eyebrow Razors for Sensitive Skin",
    "slug": "stylish-eyebrow-razors-for-sensitive-skin",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Eyebrow razors made for sensitive skin.",
    "description": "Eyebrow razors made for sensitive skin. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-246",
    "images": [
      "https://static.markaz.app/pakistan/products/199-0-250037-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/199-0-250037-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/199-0-250037-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/199-0-250037-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/199-0-250037-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/199-0-250037-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v246-std",
        "name": "Standard",
        "sku": "SA-246-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stylish Eyebrow Razors for Sensitive Skin",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Eyebrow razors made for sensitive skin.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-247",
    "name": "Premium Quality Dead Skin Removal Foot Filer",
    "slug": "premium-quality-dead-skin-removal-foot-filer",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A foot filer for removing dead skin.",
    "description": "A foot filer for removing dead skin. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 888,
    "compareAtPrice": 1488,
    "cogs": 588,
    "sku": "SA-247",
    "images": [
      "https://static.markaz.app/pakistan/products/1338-241-467345-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-467345-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-467345-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-467345-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1338-241-467345-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1338-241-467345-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v247-std",
        "name": "Standard",
        "sku": "SA-247-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Quality Dead Skin Removal Foot Filer",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A foot filer for removing dead skin.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-248",
    "name": "Silicone Scalp Massager Shampoo Brush",
    "slug": "silicone-scalp-massager-shampoo-brush",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A silicone scalp massager shampoo brush for hair washing.",
    "description": "A silicone scalp massager shampoo brush for hair washing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-248",
    "images": [
      "https://static.markaz.app/pakistan/products/3610-55-MZ3610200011ZXSE-796429001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3610-55-MZ3610200011ZXSE-796429001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3610-55-MZ3610200011ZXSE-796429001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3610-55-MZ3610200011ZXSE-796429001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3610-55-MZ3610200011ZXSE-796429001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3610-55-MZ3610200011ZXSE-796429001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v248-std",
        "name": "Standard",
        "sku": "SA-248-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Scalp Massager Shampoo Brush",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A silicone scalp massager shampoo brush for hair washing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-249",
    "name": "Pink Fan Brush Set for Makeup Application",
    "slug": "pink-fan-brush-set-for-makeup-application",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A pink fan brush set for makeup application.",
    "description": "A pink fan brush set for makeup application. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-249",
    "images": [
      "https://static.markaz.app/pakistan/products/691-56-393353-product-1.jpg",
      "https://static.markaz.app/pakistan/products/691-56-393353-product-2.jpg",
      "https://static.markaz.app/pakistan/products/691-56-393353-product-3.jpg",
      "https://static.markaz.app/pakistan/products/691-56-393353-product-4.jpg",
      "https://static.markaz.app/pakistan/products/691-56-393353-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/691-56-393353-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v249-std",
        "name": "Standard",
        "sku": "SA-249-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pink Fan Brush Set for Makeup Application",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pink fan brush set for makeup application.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-250",
    "name": "LED Light USB Powered Portable",
    "slug": "led-light-usb-powered-portable",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A portable USB-powered LED light for desk and home use.",
    "description": "A portable USB-powered LED light for desk and home use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 847,
    "compareAtPrice": 1447,
    "cogs": 547,
    "sku": "SA-250",
    "images": [
      "https://static.markaz.app/pakistan/products/2674-116-756915-product-1.webp",
      "https://static.markaz.app/pakistan/products/2674-116-756915-product-2.webp",
      "https://static.markaz.app/pakistan/products/2674-116-756915-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2674-116-756915-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2674-116-756915-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2674-116-756915-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v250-std",
        "name": "Standard",
        "sku": "SA-250-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x LED Light USB Powered Portable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A portable USB-powered LED light for desk and home use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-251",
    "name": "Premium LED Strip Lights for Motorcycles White",
    "slug": "premium-led-strip-lights-for-motorcycles-white",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "White LED strip lights for motorcycles.",
    "description": "White LED strip lights for motorcycles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 818,
    "compareAtPrice": 1418,
    "cogs": 518,
    "sku": "SA-251",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-393536-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-393536-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-393536-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-393536-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-393536-product-5.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-393536-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v251-std",
        "name": "Standard",
        "sku": "SA-251-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium LED Strip Lights for Motorcycles White",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "White LED strip lights for motorcycles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-252",
    "name": "Green Flashing Module Lights 12V for Bikes Home",
    "slug": "green-flashing-module-lights-12v-for-bikes-home",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Green 12V flashing module lights for bikes and home.",
    "description": "Green 12V flashing module lights for bikes and home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-252",
    "images": [
      "https://static.markaz.app/pakistan/products/532-39562-217300-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/532-39562-217300-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/532-39562-217300-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/532-39562-217300-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/532-39562-217300-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/532-39562-217300-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v252-std",
        "name": "Standard",
        "sku": "SA-252-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Green Flashing Module Lights 12V for Bikes Home",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Green 12V flashing module lights for bikes and home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-253",
    "name": "2 PCs Universal 3-LED White Flasher Light for Motorcycles",
    "slug": "2-pcs-universal-3-led-white-flasher-light-for-motorcycles",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A pair of universal 3-LED white flasher lights for motorcycles.",
    "description": "A pair of universal 3-LED white flasher lights for motorcycles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-253",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200287SEHB-781201001-product-1.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200287SEHB-781201001-product-2.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200287SEHB-781201001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200287SEHB-781201001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200287SEHB-781201001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200287SEHB-781201001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v253-std",
        "name": "Standard",
        "sku": "SA-253-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 2 PCs Universal 3-LED White Flasher Light for Motorcycles",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pair of universal 3-LED white flasher lights for motorcycles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-254",
    "name": "LED USB Light",
    "slug": "led-usb-light-254",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A USB LED light for portable lighting.",
    "description": "A USB LED light for portable lighting. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 888,
    "compareAtPrice": 1488,
    "cogs": 588,
    "sku": "SA-254",
    "images": [
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200030UKSE-779240001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200030UKSE-779240001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200030UKSE-779240001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200030UKSE-779240001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200030UKSE-779240001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3515-116-MZ3515200030UKSE-779240001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v254-std",
        "name": "Standard",
        "sku": "SA-254-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x LED USB Light",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A USB LED light for portable lighting.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-255",
    "name": "Floral Wall Hooks 5Pcs No Drill Waterproof",
    "slug": "floral-wall-hooks-5pcs-no-drill-waterproof",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A pack of 5 floral no-drill waterproof wall hooks.",
    "description": "A pack of 5 floral no-drill waterproof wall hooks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-255",
    "images": [
      "https://static.markaz.app/pakistan/products/1787-125-680124-product-1.webp",
      "https://static.markaz.app/pakistan/products/1787-125-680124-product-2.webp",
      "https://static.markaz.app/pakistan/products/1787-125-680124-product-3.webp",
      "https://static.markaz.app/pakistan/products/1787-125-680124-product-4.webp",
      "https://static.markaz.app/pakistan/products/1787-125-680124-product-5.webp",
      "https://static.markaz.app/pakistan/products/1787-125-680124-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v255-std",
        "name": "Standard",
        "sku": "SA-255-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Floral Wall Hooks 5Pcs No Drill Waterproof",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of 5 floral no-drill waterproof wall hooks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-256",
    "name": "5-Hook Door Organizer Dark Brown Plastic",
    "slug": "5-hook-door-organizer-dark-brown-plastic",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A dark brown plastic 5-hook door organizer.",
    "description": "A dark brown plastic 5-hook door organizer. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 880,
    "compareAtPrice": 1480,
    "cogs": 580,
    "sku": "SA-256",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-271135-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271135-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271135-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271135-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-271135-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-271135-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v256-std",
        "name": "Standard",
        "sku": "SA-256-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 5-Hook Door Organizer Dark Brown Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A dark brown plastic 5-hook door organizer.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-257",
    "name": "Double Sided Self Adhesive Hooks White Plastic",
    "slug": "double-sided-self-adhesive-hooks-white-plastic",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Double-sided self-adhesive white plastic hooks.",
    "description": "Double-sided self-adhesive white plastic hooks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-257",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-46-709928-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-46-709928-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-46-709928-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-46-709928-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-46-709928-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-46-709928-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v257-std",
        "name": "Standard",
        "sku": "SA-257-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Double Sided Self Adhesive Hooks White Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Double-sided self-adhesive white plastic hooks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-258",
    "name": "Silicone Dishwashing Gloves with Bristles 1 Pair Pink",
    "slug": "silicone-dishwashing-gloves-with-bristles-1-pair-pink",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A pair of pink silicone dishwashing gloves with bristles.",
    "description": "A pair of pink silicone dishwashing gloves with bristles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-258",
    "images": [
      "https://static.markaz.app/pakistan/products/4563-381-MZ4563200006KLOEHB-794633001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4563-381-MZ4563200006KLOEHB-794633001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4563-381-MZ4563200006KLOEHB-794633001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4563-381-MZ4563200006KLOEHB-794633001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4563-381-MZ4563200006KLOEHB-794633001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4563-381-MZ4563200006KLOEHB-794633001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v258-std",
        "name": "Standard",
        "sku": "SA-258-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Dishwashing Gloves with Bristles 1 Pair Pink",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pair of pink silicone dishwashing gloves with bristles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-259",
    "name": "Compact Grey Cleaning Brush for Home Car",
    "slug": "compact-grey-cleaning-brush-for-home-car",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A compact grey cleaning brush for home and car use.",
    "description": "A compact grey cleaning brush for home and car use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 870,
    "compareAtPrice": 1470,
    "cogs": 570,
    "sku": "SA-259",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-417247-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-417247-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-417247-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-417247-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-417247-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-417247-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v259-std",
        "name": "Standard",
        "sku": "SA-259-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Compact Grey Cleaning Brush for Home Car",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact grey cleaning brush for home and car use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-260",
    "name": "Vibrant Gel Pen for Students & Creatives",
    "slug": "vibrant-gel-pen-for-students-creatives",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A vibrant gel pen for students and creatives.",
    "description": "A vibrant gel pen for students and creatives. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 880,
    "compareAtPrice": 1480,
    "cogs": 580,
    "sku": "SA-260",
    "images": [
      "https://static.markaz.app/pakistan/products/558-397-503067-product-1.jpg",
      "https://static.markaz.app/pakistan/products/558-397-503067-product-2.jpg",
      "https://static.markaz.app/pakistan/products/558-397-503067-product-3.jpg",
      "https://static.markaz.app/pakistan/products/558-397-503067-product-4.jpg",
      "https://static.markaz.app/pakistan/products/558-397-503067-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-397-503067-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v260-std",
        "name": "Standard",
        "sku": "SA-260-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Vibrant Gel Pen for Students & Creatives",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A vibrant gel pen for students and creatives.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-261",
    "name": "Blue Feather Ball Pen Wedding Gift Pen",
    "slug": "blue-feather-ball-pen-wedding-gift-pen",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A blue feather ball pen suitable as a wedding gift pen.",
    "description": "A blue feather ball pen suitable as a wedding gift pen. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 927,
    "compareAtPrice": 1527,
    "cogs": 627,
    "sku": "SA-261",
    "images": [
      "https://static.markaz.app/pakistan/products/558-397-680150-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-397-680150-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-397-680150-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-397-680150-product-4.webp",
      "https://static.markaz.app/pakistan/products/558-397-680150-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-397-680150-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v261-std",
        "name": "Standard",
        "sku": "SA-261-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Blue Feather Ball Pen Wedding Gift Pen",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A blue feather ball pen suitable as a wedding gift pen.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-262",
    "name": "UV Light Pen for Fake Currency Detection",
    "slug": "uv-light-pen-for-fake-currency-detection",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A UV light pen for fake currency detection.",
    "description": "A UV light pen for fake currency detection. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 871,
    "compareAtPrice": 1471,
    "cogs": 571,
    "sku": "SA-262",
    "images": [
      "https://static.markaz.app/pakistan/products/558-397-527046-product-1.jpg",
      "https://static.markaz.app/pakistan/products/558-397-527046-product-2.jpg",
      "https://static.markaz.app/pakistan/products/558-397-527046-product-3.jpg",
      "https://static.markaz.app/pakistan/products/558-397-527046-product-4.jpg",
      "https://static.markaz.app/pakistan/products/558-397-527046-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-397-527046-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v262-std",
        "name": "Standard",
        "sku": "SA-262-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x UV Light Pen for Fake Currency Detection",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A UV light pen for fake currency detection.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-263",
    "name": "Shark Fountain Pen Gold ABS Smooth Gel Ink",
    "slug": "shark-fountain-pen-gold-abs-smooth-gel-ink",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A gold shark fountain pen with smooth gel ink.",
    "description": "A gold shark fountain pen with smooth gel ink. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 877,
    "compareAtPrice": 1477,
    "cogs": 577,
    "sku": "SA-263",
    "images": [
      "https://static.markaz.app/pakistan/products/558-397-681032-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-397-681032-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-397-681032-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-397-681032-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-397-681032-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-397-681032-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v263-std",
        "name": "Standard",
        "sku": "SA-263-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Shark Fountain Pen Gold ABS Smooth Gel Ink",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A gold shark fountain pen with smooth gel ink.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-264",
    "name": "Magic Scratch Rainbow Notebooks for Kids Teens",
    "slug": "magic-scratch-rainbow-notebooks-for-kids-teens",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Magic scratch rainbow notebooks for kids and teens.",
    "description": "Magic scratch rainbow notebooks for kids and teens. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-264",
    "images": [
      "https://static.markaz.app/pakistan/products/605-312-298290-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-312-298290-product-2.jpg",
      "https://static.markaz.app/pakistan/products/605-312-298290-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-312-298290-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-312-298290-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-312-298290-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v264-std",
        "name": "Standard",
        "sku": "SA-264-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Magic Scratch Rainbow Notebooks for Kids Teens",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Magic scratch rainbow notebooks for kids and teens.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-29T00:00:00Z",
    "updatedAt": "2026-12-29T00:00:00Z"
  },
  {
    "id": "prod-265",
    "name": "Stainless Steel Hand Mixer Silver Modern",
    "slug": "stainless-steel-hand-mixer-silver-modern",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Manual stainless steel hand mixer whisk for everyday kitchen mixing.",
    "description": "Manual stainless steel hand mixer whisk for everyday kitchen mixing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 985,
    "compareAtPrice": 1585,
    "cogs": 685,
    "sku": "SA-265",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-517433-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-517433-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-517433-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-517433-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-517433-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-517433-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v265-std",
        "name": "Standard",
        "sku": "SA-265-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Hand Mixer Silver Modern",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Manual stainless steel hand mixer whisk for everyday kitchen mixing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-266",
    "name": "Stainless Steel Kitchen Tongs Silver",
    "slug": "stainless-steel-kitchen-tongs-silver",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Compact stainless steel tongs for serving and cooking.",
    "description": "Compact stainless steel tongs for serving and cooking. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-266",
    "images": [
      "https://static.markaz.app/pakistan/products/1629-379-622319-product-1.webp",
      "https://static.markaz.app/pakistan/products/1629-379-622319-product-2.webp",
      "https://static.markaz.app/pakistan/products/1629-379-622319-product-3.webp",
      "https://static.markaz.app/pakistan/products/1629-379-622319-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1629-379-622319-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1629-379-622319-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v266-std",
        "name": "Standard",
        "sku": "SA-266-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Kitchen Tongs Silver",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Compact stainless steel tongs for serving and cooking.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-267",
    "name": "Stainless Steel Spice Ball And Tea Infuser Strainer",
    "slug": "stainless-steel-spice-ball-and-tea-infuser-strainer",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Stainless spice ball and tea infuser strainer for brewing and seasoning.",
    "description": "Stainless spice ball and tea infuser strainer for brewing and seasoning. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 887,
    "compareAtPrice": 1487,
    "cogs": 587,
    "sku": "SA-267",
    "images": [
      "https://static.markaz.app/pakistan/products/3157-47-MZ3157200199AAOESE-796529001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3157-47-MZ3157200199AAOESE-796529001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3157-47-MZ3157200199AAOESE-796529001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3157-47-MZ3157200199AAOESE-796529001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3157-47-MZ3157200199AAOESE-796529001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3157-47-MZ3157200199AAOESE-796529001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v267-std",
        "name": "Standard",
        "sku": "SA-267-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Spice Ball And Tea Infuser Strainer",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Stainless spice ball and tea infuser strainer for brewing and seasoning.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-268",
    "name": "Hygienic Bottle Brush Set Grey Silicone 2 Pcs",
    "slug": "hygienic-bottle-brush-set-grey-silicone-2-pcs",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Two-piece silicone bottle brush set for hygienic bottle cleaning.",
    "description": "Two-piece silicone bottle brush set for hygienic bottle cleaning. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 880,
    "compareAtPrice": 1480,
    "cogs": 580,
    "sku": "SA-268",
    "images": [
      "https://static.markaz.app/pakistan/products/594-381-402220-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-381-402220-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-381-402220-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-381-402220-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-381-402220-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-381-402220-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v268-std",
        "name": "Standard",
        "sku": "SA-268-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Hygienic Bottle Brush Set Grey Silicone 2 Pcs",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Two-piece silicone bottle brush set for hygienic bottle cleaning.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-269",
    "name": "Heat Resistant Mat For Hot Pans",
    "slug": "heat-resistant-mat-for-hot-pans",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Heat resistant mat that protects counters from hot pans.",
    "description": "Heat resistant mat that protects counters from hot pans. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-269",
    "images": [
      "https://static.markaz.app/pakistan/products/57-47-412434-product-1.jpg",
      "https://static.markaz.app/pakistan/products/57-47-412434-product-2.jpg",
      "https://static.markaz.app/pakistan/products/57-47-412434-product-3.jpg",
      "https://static.markaz.app/pakistan/products/57-47-412434-product-4.jpg",
      "https://static.markaz.app/pakistan/products/57-47-412434-product-5.jpg",
      "https://static.markaz.app/pakistan/products/57-47-412434-product-1.jpg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v269-std",
        "name": "Standard",
        "sku": "SA-269-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Heat Resistant Mat For Hot Pans",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Heat resistant mat that protects counters from hot pans.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-270",
    "name": "Golden Mirror Vase for Home Decor",
    "slug": "golden-mirror-vase-for-home-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Golden mirror vase for decorative home styling.",
    "description": "Golden mirror vase for decorative home styling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-270",
    "images": [
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/1445-184-527520-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v270-std",
        "name": "Standard",
        "sku": "SA-270-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Mirror Vase for Home Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Golden mirror vase for decorative home styling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-271",
    "name": "Table Decoration Stand",
    "slug": "table-decoration-stand",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Decorative table stand for festive home display.",
    "description": "Decorative table stand for festive home display. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-271",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200350DOTZ-797243001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200350DOTZ-797243001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200350DOTZ-797243001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200350DOTZ-797243001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200350DOTZ-797243001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200350DOTZ-797243001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v271-std",
        "name": "Standard",
        "sku": "SA-271-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Table Decoration Stand",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Decorative table stand for festive home display.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-272",
    "name": "Ruby Plastic Tissue Roll Stand",
    "slug": "ruby-plastic-tissue-roll-stand",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Plastic tissue roll stand for neat tabletop placement.",
    "description": "Plastic tissue roll stand for neat tabletop placement. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 893,
    "compareAtPrice": 1493,
    "cogs": 593,
    "sku": "SA-272",
    "images": [
      "https://static.markaz.app/pakistan/products/4616-46-MZ4616200022ALKMPCRP-797063001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4616-46-MZ4616200022ALKMPCRP-797063001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4616-46-MZ4616200022ALKMPCRP-797063001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4616-46-MZ4616200022ALKMPCRP-797063001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4616-46-MZ4616200022ALKMPCRP-797063001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4616-46-MZ4616200022ALKMPCRP-797063001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v272-std",
        "name": "Standard",
        "sku": "SA-272-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Ruby Plastic Tissue Roll Stand",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Plastic tissue roll stand for neat tabletop placement.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-273",
    "name": "Colorful Mandala Wall Stickers Set of 24",
    "slug": "colorful-mandala-wall-stickers-set-of-24",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Set of 24 colorful mandala wall stickers for room decor.",
    "description": "Set of 24 colorful mandala wall stickers for room decor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-273",
    "images": [
      "https://static.markaz.app/pakistan/products/936-184-328169-product-1.jpg",
      "https://static.markaz.app/pakistan/products/936-184-328169-product-2.jpg",
      "https://static.markaz.app/pakistan/products/936-184-328169-product-3.jpg",
      "https://static.markaz.app/pakistan/products/936-184-328169-product-4.jpg",
      "https://static.markaz.app/pakistan/products/936-184-328169-product-5.jpg",
      "https://static.markaz.app/pakistan/products/936-184-328169-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v273-std",
        "name": "Standard",
        "sku": "SA-273-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Colorful Mandala Wall Stickers Set of 24",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Set of 24 colorful mandala wall stickers for room decor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-274",
    "name": "Ramadan Kareem Table Decoration Art",
    "slug": "ramadan-kareem-table-decoration-art",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Ramadan Kareem table decoration art piece for festive display.",
    "description": "Ramadan Kareem table decoration art piece for festive display. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 883,
    "compareAtPrice": 1483,
    "cogs": 583,
    "sku": "SA-274",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200349DOTZ-797238001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200349DOTZ-797238001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200349DOTZ-797238001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200349DOTZ-797238001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200349DOTZ-797238001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200349DOTZ-797238001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v274-std",
        "name": "Standard",
        "sku": "SA-274-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Ramadan Kareem Table Decoration Art",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Ramadan Kareem table decoration art piece for festive display.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-275",
    "name": "Non-Contact Voltage Tester Pen AC Power Detector Screwdriver",
    "slug": "non-contact-voltage-tester-pen-ac-power-detector-screwdriver",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Non-contact voltage tester pen for detecting AC power safely.",
    "description": "Non-contact voltage tester pen for detecting AC power safely. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-275",
    "images": [
      "https://static.markaz.app/pakistan/products/4563-125-MZ4563200013KLOEHB-795857001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4563-125-MZ4563200013KLOEHB-795857001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4563-125-MZ4563200013KLOEHB-795857001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4563-125-MZ4563200013KLOEHB-795857001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4563-125-MZ4563200013KLOEHB-795857001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4563-125-MZ4563200013KLOEHB-795857001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v275-std",
        "name": "Standard",
        "sku": "SA-275-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Non-Contact Voltage Tester Pen AC Power Detector Screwdriver",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Non-contact voltage tester pen for detecting AC power safely.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-276",
    "name": "Double Draft Door Dust Stopper Brown 40 Inch",
    "slug": "double-draft-door-dust-stopper-brown-40-inch",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Double draft door stopper that blocks dust and air under doors.",
    "description": "Double draft door stopper that blocks dust and air under doors. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-276",
    "images": [
      "https://static.markaz.app/pakistan/products/360-27215-145390-product-1.jpg",
      "https://static.markaz.app/pakistan/products/360-27215-145390-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/360-27215-145390-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/360-27215-145390-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/360-27215-145390-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/360-27215-145390-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v276-std",
        "name": "Standard",
        "sku": "SA-276-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Double Draft Door Dust Stopper Brown 40 Inch",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Double draft door stopper that blocks dust and air under doors.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-277",
    "name": "12V Power Adapter Charger for Router Modem CCTV",
    "slug": "12v-power-adapter-charger-for-router-modem-cctv",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "12V power adapter charger for routers, modems, and CCTV.",
    "description": "12V power adapter charger for routers, modems, and CCTV. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-277",
    "images": [
      "https://static.markaz.app/pakistan/products/4902-90-MZ4902200001HSPN-796085001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4902-90-MZ4902200001HSPN-796085001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4902-90-MZ4902200001HSPN-796085001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4902-90-MZ4902200001HSPN-796085001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/4902-90-MZ4902200001HSPN-796085001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/4902-90-MZ4902200001HSPN-796085001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v277-std",
        "name": "Standard",
        "sku": "SA-277-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 12V Power Adapter Charger for Router Modem CCTV",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "12V power adapter charger for routers, modems, and CCTV.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-278",
    "name": "Universal Mobile Phone Transparent Waterproof Bag",
    "slug": "universal-mobile-phone-transparent-waterproof-bag",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Transparent waterproof phone bag for protection near water.",
    "description": "Transparent waterproof phone bag for protection near water. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 888,
    "compareAtPrice": 1488,
    "cogs": 588,
    "sku": "SA-278",
    "images": [
      "https://static.markaz.app/pakistan/products/2982-97-MZ2982200049SPWHSY-795895001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2982-97-MZ2982200049SPWHSY-795895001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2982-97-MZ2982200049SPWHSY-795895001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2982-97-MZ2982200049SPWHSY-795895001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2982-97-MZ2982200049SPWHSY-795895001-product-2.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/2982-97-MZ2982200049SPWHSY-795895001-product-3.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v278-std",
        "name": "Standard",
        "sku": "SA-278-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Universal Mobile Phone Transparent Waterproof Bag",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Transparent waterproof phone bag for protection near water.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-279",
    "name": "USB Type C OTG Adapter Cable",
    "slug": "usb-type-c-otg-adapter-cable",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "USB Type-C OTG adapter cable for connecting USB accessories to phones.",
    "description": "USB Type-C OTG adapter cable for connecting USB accessories to phones. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-279",
    "images": [
      "https://static.markaz.app/pakistan/products/3552-90-MZ3552200081ZBCS-781979001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3552-90-MZ3552200081ZBCS-781979001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3552-90-MZ3552200081ZBCS-781979001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3552-90-MZ3552200081ZBCS-781979001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3552-90-MZ3552200081ZBCS-781979001-product-2.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3552-90-MZ3552200081ZBCS-781979001-product-3.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v279-std",
        "name": "Standard",
        "sku": "SA-279-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB Type C OTG Adapter Cable",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "USB Type-C OTG adapter cable for connecting USB accessories to phones.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-280",
    "name": "Black Durable Duffle Bag 18x8x12 Inch for Travel Commute",
    "slug": "black-durable-duffle-bag-18x8x12-inch-for-travel-commute",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Durable black duffle bag sized for travel and daily commute.",
    "description": "Durable black duffle bag sized for travel and daily commute. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-280",
    "images": [
      "https://static.markaz.app/pakistan/products/133-266-570145-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/133-266-570145-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/133-266-570145-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/133-266-570145-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/133-266-570145-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/133-266-570145-product-2.jpeg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v280-std",
        "name": "Standard",
        "sku": "SA-280-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Durable Duffle Bag 18x8x12 Inch for Travel Commute",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Durable black duffle bag sized for travel and daily commute.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-281",
    "name": "Multicolor School Pouch Mesh Zipper Multipurpose Case",
    "slug": "multicolor-school-pouch-mesh-zipper-multipurpose-case",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Mesh zipper multipurpose pouch for school and small-item storage.",
    "description": "Mesh zipper multipurpose pouch for school and small-item storage. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 823,
    "compareAtPrice": 1423,
    "cogs": 523,
    "sku": "SA-281",
    "images": [
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200009SWSE-784063001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200009SWSE-784063001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200009SWSE-784063001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200009SWSE-784063001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200009SWSE-784063001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200009SWSE-784063001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v281-std",
        "name": "Standard",
        "sku": "SA-281-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multicolor School Pouch Mesh Zipper Multipurpose Case",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Mesh zipper multipurpose pouch for school and small-item storage.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-282",
    "name": "Classic Black Leather Card Holder Wallet with ID Window",
    "slug": "classic-black-leather-card-holder-wallet-with-id-window",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Black leather card holder wallet with ID window.",
    "description": "Black leather card holder wallet with ID window. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-282",
    "images": [
      "https://static.markaz.app/pakistan/products/2335-147-732504-product-1.webp",
      "https://static.markaz.app/pakistan/products/2335-147-732504-product-2.webp",
      "https://static.markaz.app/pakistan/products/2335-147-732504-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2335-147-732504-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2335-147-732504-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2335-147-732504-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v282-std",
        "name": "Standard",
        "sku": "SA-282-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Classic Black Leather Card Holder Wallet with ID Window",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Black leather card holder wallet with ID window.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-283",
    "name": "Men's Black Leather Wallet with Card Slots",
    "slug": "men-s-black-leather-wallet-with-card-slots",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Men's black leather wallet with multiple card slots.",
    "description": "Men's black leather wallet with multiple card slots. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 966,
    "compareAtPrice": 1566,
    "cogs": 666,
    "sku": "SA-283",
    "images": [
      "https://static.markaz.app/pakistan/products/1156-147-635076-product-1.webp",
      "https://static.markaz.app/pakistan/products/1156-147-635076-product-2.webp",
      "https://static.markaz.app/pakistan/products/1156-147-635076-product-3.webp",
      "https://static.markaz.app/pakistan/products/1156-147-635076-product-4.webp",
      "https://static.markaz.app/pakistan/products/1156-147-635076-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1156-147-635076-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v283-std",
        "name": "Standard",
        "sku": "SA-283-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Men's Black Leather Wallet with Card Slots",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Men's black leather wallet with multiple card slots.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-284",
    "name": "Transparent Pencil Pouch Clear PVC & Mesh Zipper",
    "slug": "transparent-pencil-pouch-clear-pvc-mesh-zipper",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "Transparent PVC and mesh zipper pouch for pencils and small items.",
    "description": "Transparent PVC and mesh zipper pouch for pencils and small items. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 823,
    "compareAtPrice": 1423,
    "cogs": 523,
    "sku": "SA-284",
    "images": [
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200008SWSE-784061001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200008SWSE-784061001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200008SWSE-784061001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200008SWSE-784061001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200008SWSE-784061001-product-2.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200008SWSE-784061001-product-3.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v284-std",
        "name": "Standard",
        "sku": "SA-284-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Transparent Pencil Pouch Clear PVC & Mesh Zipper",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Transparent PVC and mesh zipper pouch for pencils and small items.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-285",
    "name": "Ladies Razor Pack of 2 Pink White Stainless Steel",
    "slug": "ladies-razor-pack-of-2-pink-white-stainless-steel",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Pack of two ladies razors with stainless steel blades.",
    "description": "Pack of two ladies razors with stainless steel blades. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-285",
    "images": [
      "https://static.markaz.app/pakistan/products/1013-343-438250-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1013-343-438250-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1013-343-438250-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1013-343-438250-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1013-343-438250-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1013-343-438250-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v285-std",
        "name": "Standard",
        "sku": "SA-285-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Ladies Razor Pack of 2 Pink White Stainless Steel",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Pack of two ladies razors with stainless steel blades.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-286",
    "name": "Weedy Soothing Massage Gel 50ml for All Skin Types",
    "slug": "weedy-soothing-massage-gel-50ml-for-all-skin-types",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Soothing massage gel in a 50ml size for all skin types.",
    "description": "Soothing massage gel in a 50ml size for all skin types. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-286",
    "images": [
      "https://static.markaz.app/pakistan/products/1776-241-731950-product-1.webp",
      "https://static.markaz.app/pakistan/products/1776-241-731950-product-2.webp",
      "https://static.markaz.app/pakistan/products/1776-241-731950-product-3.webp",
      "https://static.markaz.app/pakistan/products/1776-241-731950-product-4.webp",
      "https://static.markaz.app/pakistan/products/1776-241-731950-product-5.webp",
      "https://static.markaz.app/pakistan/products/1776-241-731950-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v286-std",
        "name": "Standard",
        "sku": "SA-286-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Weedy Soothing Massage Gel 50ml for All Skin Types",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Soothing massage gel in a 50ml size for all skin types.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-287",
    "name": "Orange Scented Finger Wax 250g Natural Hair Removal",
    "slug": "orange-scented-finger-wax-250g-natural-hair-removal",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Orange scented finger wax for natural hair removal.",
    "description": "Orange scented finger wax for natural hair removal. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-287",
    "images": [
      "https://static.markaz.app/pakistan/products/221-20160-113119-product-1.jpg",
      "https://static.markaz.app/pakistan/products/221-20160-113119-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/221-20160-113119-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/221-20160-113119-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/221-20160-113119-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/221-20160-113119-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v287-std",
        "name": "Standard",
        "sku": "SA-287-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Orange Scented Finger Wax 250g Natural Hair Removal",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Orange scented finger wax for natural hair removal.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-288",
    "name": "Neem Soap Bar 100g Synthetic Green for Skin Care",
    "slug": "neem-soap-bar-100g-synthetic-green-for-skin-care",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Neem soap bar for everyday skin care cleansing.",
    "description": "Neem soap bar for everyday skin care cleansing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-288",
    "images": [
      "https://static.markaz.app/pakistan/products/1209-241-688562-product-1.webp",
      "https://static.markaz.app/pakistan/products/1209-241-688562-product-2.webp",
      "https://static.markaz.app/pakistan/products/1209-241-688562-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1209-241-688562-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1209-241-688562-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/1209-241-688562-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v288-std",
        "name": "Standard",
        "sku": "SA-288-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Neem Soap Bar 100g Synthetic Green for Skin Care",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Neem soap bar for everyday skin care cleansing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-289",
    "name": "Instant Hair Color Shampoo Natural Black 30mins No Aldehyde",
    "slug": "instant-hair-color-shampoo-natural-black-30mins-no-aldehyde",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "Instant natural black hair color shampoo with 30-minute use.",
    "description": "Instant natural black hair color shampoo with 30-minute use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 867,
    "compareAtPrice": 1467,
    "cogs": 567,
    "sku": "SA-289",
    "images": [
      "https://static.markaz.app/pakistan/products/1598-241-710290-product-1.webp",
      "https://static.markaz.app/pakistan/products/1598-241-710290-product-2.webp",
      "https://static.markaz.app/pakistan/products/1598-241-710290-product-3.webp",
      "https://static.markaz.app/pakistan/products/1598-241-710290-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1598-241-710290-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1598-241-710290-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v289-std",
        "name": "Standard",
        "sku": "SA-289-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Instant Hair Color Shampoo Natural Black 30mins No Aldehyde",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Instant natural black hair color shampoo with 30-minute use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-290",
    "name": "Waterproof 12V LED Bike Light Red Blue 2 Piece",
    "slug": "waterproof-12v-led-bike-light-red-blue-2-piece",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Waterproof 12V red and blue LED bike lights, two pieces.",
    "description": "Waterproof 12V red and blue LED bike lights, two pieces. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 828,
    "compareAtPrice": 1428,
    "cogs": 528,
    "sku": "SA-290",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-411171-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-411171-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-411171-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-411171-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-411171-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-411171-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v290-std",
        "name": "Standard",
        "sku": "SA-290-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Waterproof 12V LED Bike Light Red Blue 2 Piece",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Waterproof 12V red and blue LED bike lights, two pieces.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-291",
    "name": "Premium LED Strobe Light for Motorcycles 7 Colors USB Rechargeable Water Resistant",
    "slug": "premium-led-strobe-light-for-motorcycles-7-colors-usb-rechargeable-water-resistant-291",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "USB rechargeable seven-color LED strobe light for motorcycles.",
    "description": "USB rechargeable seven-color LED strobe light for motorcycles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-291",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/1155-192-391065-product-6.jpeg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v291-std",
        "name": "Standard",
        "sku": "SA-291-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium LED Strobe Light for Motorcycles 7 Colors USB Rechargeable Water Resistant",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "USB rechargeable seven-color LED strobe light for motorcycles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-292",
    "name": "Compact LED Bike Safety Light Red Strap Paste Mode",
    "slug": "compact-led-bike-safety-light-red-strap-paste-mode-292",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Compact red LED bike safety light with strap and paste modes.",
    "description": "Compact red LED bike safety light with strap and paste modes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-292",
    "images": [
      "https://static.markaz.app/pakistan/products/691-192-601040-product-1.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-2.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-3.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-4.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-5.jpg",
      "https://static.markaz.app/pakistan/products/691-192-601040-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v292-std",
        "name": "Standard",
        "sku": "SA-292-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Compact LED Bike Safety Light Red Strap Paste Mode",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Compact red LED bike safety light with strap and paste modes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-293",
    "name": "Mini Multicolor LED Keychain Light ABS Plastic",
    "slug": "mini-multicolor-led-keychain-light-abs-plastic",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Mini multicolor LED keychain light in ABS plastic.",
    "description": "Mini multicolor LED keychain light in ABS plastic. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 818,
    "compareAtPrice": 1418,
    "cogs": 518,
    "sku": "SA-293",
    "images": [
      "https://static.markaz.app/pakistan/products/1165-408-693413-product-1.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693413-product-2.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693413-product-3.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693413-product-4.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693413-product-5.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693413-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v293-std",
        "name": "Standard",
        "sku": "SA-293-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Multicolor LED Keychain Light ABS Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Mini multicolor LED keychain light in ABS plastic.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-294",
    "name": "Mini Keychain Light Teddy Bear Style White ABS",
    "slug": "mini-keychain-light-teddy-bear-style-white-abs",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Teddy bear style mini LED keychain light.",
    "description": "Teddy bear style mini LED keychain light. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 818,
    "compareAtPrice": 1418,
    "cogs": 518,
    "sku": "SA-294",
    "images": [
      "https://static.markaz.app/pakistan/products/700-408-693410-product-1.webp",
      "https://static.markaz.app/pakistan/products/700-408-693410-product-2.webp",
      "https://static.markaz.app/pakistan/products/700-408-693410-product-3.webp",
      "https://static.markaz.app/pakistan/products/700-408-693410-product-4.webp",
      "https://static.markaz.app/pakistan/products/700-408-693410-product-5.webp",
      "https://static.markaz.app/pakistan/products/700-408-693410-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v294-std",
        "name": "Standard",
        "sku": "SA-294-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Keychain Light Teddy Bear Style White ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Teddy bear style mini LED keychain light.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-295",
    "name": "Hair Drying Cap Towel Microfiber Absorbent 2 Pcs",
    "slug": "hair-drying-cap-towel-microfiber-absorbent-2-pcs",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Absorbent microfiber hair drying cap towels, pack of two.",
    "description": "Absorbent microfiber hair drying cap towels, pack of two. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 933,
    "compareAtPrice": 1533,
    "cogs": 633,
    "sku": "SA-295",
    "images": [
      "https://static.markaz.app/pakistan/products/594-186-513573-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-186-513573-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-186-513573-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-186-513573-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-186-513573-product-5.jpg",
      "https://static.markaz.app/pakistan/products/594-186-513573-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v295-std",
        "name": "Standard",
        "sku": "SA-295-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Hair Drying Cap Towel Microfiber Absorbent 2 Pcs",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Absorbent microfiber hair drying cap towels, pack of two.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-296",
    "name": "4-in-1 Durable Foot Scrubber for Deep Cleansing Self Care",
    "slug": "4-in-1-durable-foot-scrubber-for-deep-cleansing-self-care",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Four-in-one foot scrubber for deep cleansing self care.",
    "description": "Four-in-one foot scrubber for deep cleansing self care. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-296",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-241-669796-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-241-669796-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-241-669796-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-241-669796-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-241-669796-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-241-669796-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v296-std",
        "name": "Standard",
        "sku": "SA-296-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 4-in-1 Durable Foot Scrubber for Deep Cleansing Self Care",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Four-in-one foot scrubber for deep cleansing self care.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-297",
    "name": "Toilet Bowl Gel Cleaner Flower Stamp Fragrance Deodorant",
    "slug": "toilet-bowl-gel-cleaner-flower-stamp-fragrance-deodorant",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Flower stamp toilet bowl gel cleaner with fragrance deodorant.",
    "description": "Flower stamp toilet bowl gel cleaner with fragrance deodorant. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 934,
    "compareAtPrice": 1534,
    "cogs": 634,
    "sku": "SA-297",
    "images": [
      "https://static.markaz.app/pakistan/products/594-381-719295-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-381-719295-product-2.webp",
      "https://static.markaz.app/pakistan/products/594-381-719295-product-3.webp",
      "https://static.markaz.app/pakistan/products/594-381-719295-product-4.webp",
      "https://static.markaz.app/pakistan/products/594-381-719295-product-5.webp",
      "https://static.markaz.app/pakistan/products/594-381-719295-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v297-std",
        "name": "Standard",
        "sku": "SA-297-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Toilet Bowl Gel Cleaner Flower Stamp Fragrance Deodorant",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Flower stamp toilet bowl gel cleaner with fragrance deodorant.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-298",
    "name": "Pink Cotton Exfoliating Gloves 2 Pcs for Pakistani Homes",
    "slug": "pink-cotton-exfoliating-gloves-2-pcs-for-pakistani-homes",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Pink cotton exfoliating gloves, pack of two.",
    "description": "Pink cotton exfoliating gloves, pack of two. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-298",
    "images": [
      "https://static.markaz.app/pakistan/products/594-241-632338-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-241-632338-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-241-632338-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-241-632338-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-241-632338-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-241-632338-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v298-std",
        "name": "Standard",
        "sku": "SA-298-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pink Cotton Exfoliating Gloves 2 Pcs for Pakistani Homes",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Pink cotton exfoliating gloves, pack of two.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-299",
    "name": "360 Rotating Fan Faucet Water Filter Tap Extender",
    "slug": "360-rotating-fan-faucet-water-filter-tap-extender",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "360-degree rotating fan faucet extender with water filter.",
    "description": "360-degree rotating fan faucet extender with water filter. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 838,
    "compareAtPrice": 1438,
    "cogs": 538,
    "sku": "SA-299",
    "images": [
      "https://static.markaz.app/pakistan/products/4736-50-MZ4736200013ARVORA-796110001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4736-50-MZ4736200013ARVORA-796110001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4736-50-MZ4736200013ARVORA-796110001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4736-50-MZ4736200013ARVORA-796110001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4736-50-MZ4736200013ARVORA-796110001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4736-50-MZ4736200013ARVORA-796110001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v299-std",
        "name": "Standard",
        "sku": "SA-299-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 360 Rotating Fan Faucet Water Filter Tap Extender",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "360-degree rotating fan faucet extender with water filter.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-300",
    "name": "Magic Book with Pen Magic Water Book for Kids",
    "slug": "magic-book-with-pen-magic-water-book-for-kids",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Reusable magic water book with pen for kids practice.",
    "description": "Reusable magic water book with pen for kids practice. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-300",
    "images": [
      "https://static.markaz.app/pakistan/products/3469-312-MZ3469200047GSDS-794048001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3469-312-MZ3469200047GSDS-794048001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3469-312-MZ3469200047GSDS-794048001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3469-312-MZ3469200047GSDS-794048001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3469-312-MZ3469200047GSDS-794048001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3469-312-MZ3469200047GSDS-794048001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v300-std",
        "name": "Standard",
        "sku": "SA-300-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Magic Book with Pen Magic Water Book for Kids",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Reusable magic water book with pen for kids practice.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-301",
    "name": "Writing LCD Drawing Tablet 8.5 Inch Kids",
    "slug": "writing-lcd-drawing-tablet-8-5-inch-kids",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "8.5-inch LCD writing and drawing tablet for kids and notes.",
    "description": "8.5-inch LCD writing and drawing tablet for kids and notes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-301",
    "images": [
      "https://static.markaz.app/pakistan/products/218-13936-84435-product-1.jpg",
      "https://static.markaz.app/pakistan/products/218-13936-84435-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/218-13936-84435-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/218-13936-84435-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/218-13936-84435-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/218-13936-84435-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v301-std",
        "name": "Standard",
        "sku": "SA-301-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Writing LCD Drawing Tablet 8.5 Inch Kids",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "8.5-inch LCD writing and drawing tablet for kids and notes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-302",
    "name": "Black Metal Pen Holder Pack of 2 for Office School",
    "slug": "black-metal-pen-holder-pack-of-2-for-office-school-302",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Pack of two black metal pen holders for office or school desks.",
    "description": "Pack of two black metal pen holders for office or school desks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-302",
    "images": [
      "https://static.markaz.app/pakistan/products/558-398-705534-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-398-705534-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v302-std",
        "name": "Standard",
        "sku": "SA-302-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Black Metal Pen Holder Pack of 2 for Office School",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Pack of two black metal pen holders for office or school desks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-303",
    "name": "USB Wired Optical Mouse with LED Light",
    "slug": "usb-wired-optical-mouse-with-led-light",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "USB wired optical mouse with LED light for computers.",
    "description": "USB wired optical mouse with LED light for computers. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 867,
    "compareAtPrice": 1467,
    "cogs": 567,
    "sku": "SA-303",
    "images": [
      "https://static.markaz.app/pakistan/products/3902-105-MZ3902200015AXDL-793789001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3902-105-MZ3902200015AXDL-793789001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3902-105-MZ3902200015AXDL-793789001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3902-105-MZ3902200015AXDL-793789001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3902-105-MZ3902200015AXDL-793789001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3902-105-MZ3902200015AXDL-793789001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v303-std",
        "name": "Standard",
        "sku": "SA-303-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB Wired Optical Mouse with LED Light",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "USB wired optical mouse with LED light for computers.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-304",
    "name": "9Pcs Glitter Washi Tape Set Multicolor ABS",
    "slug": "9pcs-glitter-washi-tape-set-multicolor-abs",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "Nine-piece multicolor glitter washi tape set for crafts and journaling.",
    "description": "Nine-piece multicolor glitter washi tape set for crafts and journaling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 887,
    "compareAtPrice": 1487,
    "cogs": 587,
    "sku": "SA-304",
    "images": [
      "https://static.markaz.app/pakistan/products/558-397-706243-product-1.webp",
      "https://static.markaz.app/pakistan/products/558-397-706243-product-2.webp",
      "https://static.markaz.app/pakistan/products/558-397-706243-product-3.webp",
      "https://static.markaz.app/pakistan/products/558-397-706243-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/558-397-706243-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/558-397-706243-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v304-std",
        "name": "Standard",
        "sku": "SA-304-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 9Pcs Glitter Washi Tape Set Multicolor ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Nine-piece multicolor glitter washi tape set for crafts and journaling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-30T00:00:00Z",
    "updatedAt": "2026-12-30T00:00:00Z"
  },
  {
    "id": "prod-305",
    "name": "Stainless Steel Hand Chopper Black Grip Kitchen Tool",
    "slug": "stainless-steel-hand-chopper-black-grip-kitchen-tool",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A manual stainless steel hand chopper with a black grip for quickly chopping kitchen ingredients.",
    "description": "A manual stainless steel hand chopper with a black grip for quickly chopping kitchen ingredients. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 985,
    "compareAtPrice": 1585,
    "cogs": 685,
    "sku": "SA-305",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-265506-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-265506-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-265506-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-265506-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-47-265506-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-47-265506-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v305-std",
        "name": "Standard",
        "sku": "SA-305-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Hand Chopper Black Grip Kitchen Tool",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A manual stainless steel hand chopper with a black grip for quickly chopping kitchen ingredients.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-306",
    "name": "2-in-1 Dumpling Mould Kit for Samosas & Snacks",
    "slug": "2-in-1-dumpling-mould-kit-for-samosas-snacks",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A 2-in-1 mould kit for shaping dumplings, samosas, and other stuffed snacks at home.",
    "description": "A 2-in-1 mould kit for shaping dumplings, samosas, and other stuffed snacks at home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-306",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-47-593975-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1472-47-593975-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-47-593975-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-47-593975-product-4.webp",
      "https://static.markaz.app/pakistan/products/1472-47-593975-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-47-593975-product-1.jpeg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v306-std",
        "name": "Standard",
        "sku": "SA-306-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 2-in-1 Dumpling Mould Kit for Samosas & Snacks",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 2-in-1 mould kit for shaping dumplings, samosas, and other stuffed snacks at home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-307",
    "name": "Yellow Egg Shell Cutter ABS Plastic Kitchen Tool",
    "slug": "yellow-egg-shell-cutter-abs-plastic-kitchen-tool",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A yellow ABS plastic tool that neatly cuts the tops off eggshells for easy serving.",
    "description": "A yellow ABS plastic tool that neatly cuts the tops off eggshells for easy serving. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-307",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-677568-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-47-677568-product-3.webp",
      "https://static.markaz.app/pakistan/products/594-47-677568-product-4.webp",
      "https://static.markaz.app/pakistan/products/594-47-677568-product-5.webp",
      "https://static.markaz.app/pakistan/products/594-47-677568-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-677568-product-3.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v307-std",
        "name": "Standard",
        "sku": "SA-307-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Yellow Egg Shell Cutter ABS Plastic Kitchen Tool",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A yellow ABS plastic tool that neatly cuts the tops off eggshells for easy serving.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-308",
    "name": "White Kabab Maker with 3-Section Mold ABS Plastic",
    "slug": "white-kabab-maker-with-3-section-mold-abs-plastic",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A white ABS plastic kabab maker with a 3-section mold for evenly shaped kababs.",
    "description": "A white ABS plastic kabab maker with a 3-section mold for evenly shaped kababs. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 933,
    "compareAtPrice": 1533,
    "cogs": 633,
    "sku": "SA-308",
    "images": [
      "https://static.markaz.app/pakistan/products/594-388-423610-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-388-423610-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-388-423610-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-388-423610-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-388-423610-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-388-423610-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v308-std",
        "name": "Standard",
        "sku": "SA-308-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x White Kabab Maker with 3-Section Mold ABS Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A white ABS plastic kabab maker with a 3-section mold for evenly shaped kababs.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-309",
    "name": "Multicolor Measuring Spoons Set for Kitchen Use",
    "slug": "multicolor-measuring-spoons-set-for-kitchen-use",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A multicolor set of measuring spoons for accurate everyday cooking and baking measurements.",
    "description": "A multicolor set of measuring spoons for accurate everyday cooking and baking measurements. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-309",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-265501-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-265501-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-265501-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-265501-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-265501-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-265501-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v309-std",
        "name": "Standard",
        "sku": "SA-309-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multicolor Measuring Spoons Set for Kitchen Use",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multicolor set of measuring spoons for accurate everyday cooking and baking measurements.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-310",
    "name": "Ramadan Kareem Moon Hanging Wall Art",
    "slug": "ramadan-kareem-moon-hanging-wall-art",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A hanging crescent moon wall decoration with Ramadan Kareem styling for festive home decor.",
    "description": "A hanging crescent moon wall decoration with Ramadan Kareem styling for festive home decor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 883,
    "compareAtPrice": 1483,
    "cogs": 583,
    "sku": "SA-310",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200348DOTZ-797235001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200348DOTZ-797235001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200348DOTZ-797235001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200348DOTZ-797235001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200348DOTZ-797235001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200348DOTZ-797235001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v310-std",
        "name": "Standard",
        "sku": "SA-310-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Ramadan Kareem Moon Hanging Wall Art",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A hanging crescent moon wall decoration with Ramadan Kareem styling for festive home decor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-311",
    "name": "Glow In Dark Star Wall Stickers 100 Pcs Silicone",
    "slug": "glow-in-dark-star-wall-stickers-100-pcs-silicone",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A pack of 100 glow-in-the-dark star stickers for decorating bedroom walls and ceilings.",
    "description": "A pack of 100 glow-in-the-dark star stickers for decorating bedroom walls and ceilings. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 974,
    "compareAtPrice": 1574,
    "cogs": 674,
    "sku": "SA-311",
    "images": [
      "https://static.markaz.app/pakistan/products/594-184-299346-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-184-299346-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-184-299346-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-184-299346-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-184-299346-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-184-299346-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v311-std",
        "name": "Standard",
        "sku": "SA-311-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Glow In Dark Star Wall Stickers 100 Pcs Silicone",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of 100 glow-in-the-dark star stickers for decorating bedroom walls and ceilings.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-312",
    "name": "Pine Rose Flowers Mini Plant",
    "slug": "pine-rose-flowers-mini-plant",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A small decorative mini plant with pine rose flowers for tables and shelves.",
    "description": "A small decorative mini plant with pine rose flowers for tables and shelves. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 858,
    "compareAtPrice": 1458,
    "cogs": 558,
    "sku": "SA-312",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-417-MZ3598200436DOTZ-798047001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-417-MZ3598200436DOTZ-798047001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-417-MZ3598200436DOTZ-798047001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-417-MZ3598200436DOTZ-798047001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-417-MZ3598200436DOTZ-798047001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-417-MZ3598200436DOTZ-798047001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v312-std",
        "name": "Standard",
        "sku": "SA-312-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pine Rose Flowers Mini Plant",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A small decorative mini plant with pine rose flowers for tables and shelves.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-313",
    "name": "Golden Greek Key Wall Sticker Set 12 Pcs Modern Decor",
    "slug": "golden-greek-key-wall-sticker-set-12-pcs-modern-decor",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A set of 12 golden Greek key wall stickers for adding a modern decorative border.",
    "description": "A set of 12 golden Greek key wall stickers for adding a modern decorative border. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 828,
    "compareAtPrice": 1428,
    "cogs": 528,
    "sku": "SA-313",
    "images": [
      "https://static.markaz.app/pakistan/products/1367-275-468705-product-1.png",
      "https://static.markaz.app/pakistan/products/1367-275-468705-product-2.png",
      "https://static.markaz.app/pakistan/products/1367-275-468705-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1367-275-468705-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1367-275-468705-product-1.png#sa-view-1",
      "https://static.markaz.app/pakistan/products/1367-275-468705-product-2.png#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v313-std",
        "name": "Standard",
        "sku": "SA-313-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Golden Greek Key Wall Sticker Set 12 Pcs Modern Decor",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A set of 12 golden Greek key wall stickers for adding a modern decorative border.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-314",
    "name": "3D Brick Wall Sticker Set Brown Marble Texture",
    "slug": "3d-brick-wall-sticker-set-brown-marble-texture",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "3D brick wall stickers with a brown marble texture for a quick wall makeover.",
    "description": "3D brick wall stickers with a brown marble texture for a quick wall makeover. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 953,
    "compareAtPrice": 1553,
    "cogs": 653,
    "sku": "SA-314",
    "images": [
      "https://static.markaz.app/pakistan/products/532-275-449981-product-1.jpg",
      "https://static.markaz.app/pakistan/products/532-275-449981-product-2.jpg",
      "https://static.markaz.app/pakistan/products/532-275-449981-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/532-275-449981-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/532-275-449981-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/532-275-449981-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v314-std",
        "name": "Standard",
        "sku": "SA-314-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 3D Brick Wall Sticker Set Brown Marble Texture",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "3D brick wall stickers with a brown marble texture for a quick wall makeover.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-315",
    "name": "Reusable Mouse Trap Black Spring Loaded Plastic",
    "slug": "reusable-mouse-trap-black-spring-loaded-plastic",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A reusable black spring-loaded plastic mouse trap for home pest control.",
    "description": "A reusable black spring-loaded plastic mouse trap for home pest control. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-315",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-46-675393-product-1.webp",
      "https://static.markaz.app/pakistan/products/1472-46-675393-product-2.webp",
      "https://static.markaz.app/pakistan/products/1472-46-675393-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-46-675393-product-5.webp",
      "https://static.markaz.app/pakistan/products/1472-46-675393-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1472-46-675393-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v315-std",
        "name": "Standard",
        "sku": "SA-315-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Reusable Mouse Trap Black Spring Loaded Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A reusable black spring-loaded plastic mouse trap for home pest control.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-316",
    "name": "Self-Adhesive Window Net/Mesh Repair Tape 2 Meter",
    "slug": "self-adhesive-window-net-mesh-repair-tape-2-meter",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A 2-meter self-adhesive tape for repairing torn window nets and mesh screens.",
    "description": "A 2-meter self-adhesive tape for repairing torn window nets and mesh screens. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 913,
    "compareAtPrice": 1513,
    "cogs": 613,
    "sku": "SA-316",
    "images": [
      "https://static.markaz.app/pakistan/products/3054-46-MZ3054200009CLWE-789360001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3054-46-MZ3054200009CLWE-789360001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3054-46-MZ3054200009CLWE-789360001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3054-46-MZ3054200009CLWE-789360001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3054-46-MZ3054200009CLWE-789360001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3054-46-MZ3054200009CLWE-789360001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v316-std",
        "name": "Standard",
        "sku": "SA-316-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Self-Adhesive Window Net/Mesh Repair Tape 2 Meter",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 2-meter self-adhesive tape for repairing torn window nets and mesh screens.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-317",
    "name": "Automatic Toothpick Dispenser Dark Blue Plastic 150pcs",
    "slug": "automatic-toothpick-dispenser-dark-blue-plastic-150pcs",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A dark blue automatic toothpick dispenser that holds up to 150 toothpicks.",
    "description": "A dark blue automatic toothpick dispenser that holds up to 150 toothpicks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 880,
    "compareAtPrice": 1480,
    "cogs": 580,
    "sku": "SA-317",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-366410-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-366410-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-366410-product-595.webp",
      "https://static.markaz.app/pakistan/products/594-47-366410-product-3.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-366410-product-4.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-47-366410-product-595.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v317-std",
        "name": "Standard",
        "sku": "SA-317-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Automatic Toothpick Dispenser Dark Blue Plastic 150pcs",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A dark blue automatic toothpick dispenser that holds up to 150 toothpicks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-318",
    "name": "Rotating Child Safety Cabinet Door Lock",
    "slug": "rotating-child-safety-cabinet-door-lock",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A rotating child safety lock that helps keep cabinet doors closed around children.",
    "description": "A rotating child safety lock that helps keep cabinet doors closed around children. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 971,
    "compareAtPrice": 1571,
    "cogs": 671,
    "sku": "SA-318",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200235GNHD-797998001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200235GNHD-797998001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200235GNHD-797998001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200235GNHD-797998001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200235GNHD-797998001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200235GNHD-797998001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v318-std",
        "name": "Standard",
        "sku": "SA-318-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Rotating Child Safety Cabinet Door Lock",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A rotating child safety lock that helps keep cabinet doors closed around children.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-319",
    "name": "Beeswax Furniture Polish Wax 80g Natural Shine",
    "slug": "beeswax-furniture-polish-wax-80g-natural-shine",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "An 80g beeswax furniture polish that gives wooden furniture a natural shine.",
    "description": "An 80g beeswax furniture polish that gives wooden furniture a natural shine. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-319",
    "images": [
      "https://static.markaz.app/pakistan/products/594-46-516181-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-46-516181-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-46-516181-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-46-516181-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-46-516181-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-46-516181-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v319-std",
        "name": "Standard",
        "sku": "SA-319-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Beeswax Furniture Polish Wax 80g Natural Shine",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An 80g beeswax furniture polish that gives wooden furniture a natural shine.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-320",
    "name": "Weekly AM PM Pill Organizer Tray Storage Box",
    "slug": "weekly-am-pm-pill-organizer-tray-storage-box",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A weekly pill organizer tray with separate AM and PM compartments for daily medicine.",
    "description": "A weekly pill organizer tray with separate AM and PM compartments for daily medicine. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 902,
    "compareAtPrice": 1502,
    "cogs": 602,
    "sku": "SA-320",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200335GNHD-798161001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200335GNHD-798161001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200335GNHD-798161001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200335GNHD-798161001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200335GNHD-798161001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200335GNHD-798161001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v320-std",
        "name": "Standard",
        "sku": "SA-320-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Weekly AM PM Pill Organizer Tray Storage Box",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A weekly pill organizer tray with separate AM and PM compartments for daily medicine.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-321",
    "name": "Large Foldable Pop Up Mesh Laundry Storage Basket",
    "slug": "large-foldable-pop-up-mesh-laundry-storage-basket",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A large foldable pop-up mesh basket for storing and carrying laundry.",
    "description": "A large foldable pop-up mesh basket for storing and carrying laundry. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-321",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200336GNHD-798163001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200336GNHD-798163001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200336GNHD-798163001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200336GNHD-798163001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200336GNHD-798163001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200336GNHD-798163001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v321-std",
        "name": "Standard",
        "sku": "SA-321-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Large Foldable Pop Up Mesh Laundry Storage Basket",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A large foldable pop-up mesh basket for storing and carrying laundry.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-322",
    "name": "Premium Non-Woven Suit Cover Bag Waterproof Dust Proof",
    "slug": "premium-non-woven-suit-cover-bag-waterproof-dust-proof",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A premium non-woven suit cover bag that protects clothes from dust and moisture.",
    "description": "A premium non-woven suit cover bag that protects clothes from dust and moisture. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-322",
    "images": [
      "https://static.markaz.app/pakistan/products/571-99-313756-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/571-99-313756-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/571-99-313756-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/571-99-313756-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/571-99-313756-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/571-99-313756-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v322-std",
        "name": "Standard",
        "sku": "SA-322-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Non-Woven Suit Cover Bag Waterproof Dust Proof",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A premium non-woven suit cover bag that protects clothes from dust and moisture.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-323",
    "name": "Plastic Storage Basket with Cutout Flower Design",
    "slug": "plastic-storage-basket-with-cutout-flower-design",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A plastic storage basket with a cutout flower design for organizing household items.",
    "description": "A plastic storage basket with a cutout flower design for organizing household items. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-323",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200215GNHD-797965001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200215GNHD-797965001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200215GNHD-797965001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200215GNHD-797965001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200215GNHD-797965001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200215GNHD-797965001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v323-std",
        "name": "Standard",
        "sku": "SA-323-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Plastic Storage Basket with Cutout Flower Design",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A plastic storage basket with a cutout flower design for organizing household items.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-324",
    "name": "Small Portable Jewellery Organizer Case",
    "slug": "small-portable-jewellery-organizer-case",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A small portable case for organizing and carrying jewellery safely.",
    "description": "A small portable case for organizing and carrying jewellery safely. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-324",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200227GNHD-797985001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200227GNHD-797985001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200227GNHD-797985001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200227GNHD-797985001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200227GNHD-797985001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200227GNHD-797985001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v324-std",
        "name": "Standard",
        "sku": "SA-324-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Small Portable Jewellery Organizer Case",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A small portable case for organizing and carrying jewellery safely.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-325",
    "name": "Snap Button Machine for Home Sewing Pakistan",
    "slug": "snap-button-machine-for-home-sewing-pakistan",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A manual snap button machine for attaching snap buttons during home sewing.",
    "description": "A manual snap button machine for attaching snap buttons during home sewing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 987,
    "compareAtPrice": 1587,
    "cogs": 687,
    "sku": "SA-325",
    "images": [
      "https://static.markaz.app/pakistan/products/511-46-296546-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/511-46-296546-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/511-46-296546-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/511-46-296546-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/511-46-296546-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/511-46-296546-product-6.jpeg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v325-std",
        "name": "Standard",
        "sku": "SA-325-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Snap Button Machine for Home Sewing Pakistan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A manual snap button machine for attaching snap buttons during home sewing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-326",
    "name": "Steel Sewing Awl Black High Grade Steel",
    "slug": "steel-sewing-awl-black-high-grade-steel",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A black high-grade steel sewing awl for stitching thick materials like leather.",
    "description": "A black high-grade steel sewing awl for stitching thick materials like leather. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-326",
    "images": [
      "https://static.markaz.app/pakistan/products/594-125-299326-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-125-299326-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-125-299326-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-125-299326-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-125-299326-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-125-299326-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v326-std",
        "name": "Standard",
        "sku": "SA-326-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Steel Sewing Awl Black High Grade Steel",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black high-grade steel sewing awl for stitching thick materials like leather.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-327",
    "name": "180 ml Manual Glass Salt and Pepper Grinder 1 Piece",
    "slug": "180-ml-manual-glass-salt-and-pepper-grinder-1-piece",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A 180 ml manual glass grinder for freshly grinding salt or pepper.",
    "description": "A 180 ml manual glass grinder for freshly grinding salt or pepper. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 993,
    "compareAtPrice": 1593,
    "cogs": 693,
    "sku": "SA-327",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200033GNHD-797718001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200033GNHD-797718001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200033GNHD-797718001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200033GNHD-797718001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200033GNHD-797718001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200033GNHD-797718001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v327-std",
        "name": "Standard",
        "sku": "SA-327-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 180 ml Manual Glass Salt and Pepper Grinder 1 Piece",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 180 ml manual glass grinder for freshly grinding salt or pepper.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-328",
    "name": "Tap Water Purifier Attachment for Home Kitchen Sink",
    "slug": "tap-water-purifier-attachment-for-home-kitchen-sink",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A tap-mounted water purifier attachment for a home kitchen sink.",
    "description": "A tap-mounted water purifier attachment for a home kitchen sink. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 997,
    "compareAtPrice": 1597,
    "cogs": 697,
    "sku": "SA-328",
    "images": [
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200207AAOESE-797975001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200207AAOESE-797975001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200207AAOESE-797975001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200207AAOESE-797975001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200207AAOESE-797975001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200207AAOESE-797975001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v328-std",
        "name": "Standard",
        "sku": "SA-328-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Tap Water Purifier Attachment for Home Kitchen Sink",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A tap-mounted water purifier attachment for a home kitchen sink.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-329",
    "name": "Reusable ABS Callus Remover for Healthy Feet",
    "slug": "reusable-abs-callus-remover-for-healthy-feet",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A reusable ABS callus remover for smoothing rough skin on the feet.",
    "description": "A reusable ABS callus remover for smoothing rough skin on the feet. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-329",
    "images": [
      "https://static.markaz.app/pakistan/products/1338-241-639800-product-1.webp",
      "https://static.markaz.app/pakistan/products/1338-241-639800-product-2.webp",
      "https://static.markaz.app/pakistan/products/1338-241-639800-product-3.webp",
      "https://static.markaz.app/pakistan/products/1338-241-639800-product-4.webp",
      "https://static.markaz.app/pakistan/products/1338-241-639800-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1338-241-639800-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v329-std",
        "name": "Standard",
        "sku": "SA-329-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Reusable ABS Callus Remover for Healthy Feet",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A reusable ABS callus remover for smoothing rough skin on the feet.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-330",
    "name": "Multicolor Mini Keychain Lights with Bunny Design",
    "slug": "multicolor-mini-keychain-lights-with-bunny-design",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Multicolor mini keychain lights with a cute bunny design for portable light.",
    "description": "Multicolor mini keychain lights with a cute bunny design for portable light. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-330",
    "images": [
      "https://static.markaz.app/pakistan/products/1165-408-693414-product-1.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693414-product-2.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693414-product-3.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693414-product-4.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693414-product-5.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693414-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v330-std",
        "name": "Standard",
        "sku": "SA-330-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multicolor Mini Keychain Lights with Bunny Design",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Multicolor mini keychain lights with a cute bunny design for portable light.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-331",
    "name": "7 Color Flasher Bike Light for Pakistani Riders",
    "slug": "7-color-flasher-bike-light-for-pakistani-riders",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A 7-color flashing bike light for added visibility and style for riders.",
    "description": "A 7-color flashing bike light for added visibility and style for riders. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 958,
    "compareAtPrice": 1558,
    "cogs": 658,
    "sku": "SA-331",
    "images": [
      "https://static.markaz.app/pakistan/products/532-192-349252-product-1.jpg",
      "https://static.markaz.app/pakistan/products/532-192-349252-product-2.jpg",
      "https://static.markaz.app/pakistan/products/532-192-349252-product-3.jpg",
      "https://static.markaz.app/pakistan/products/532-192-349252-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/532-192-349252-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/532-192-349252-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v331-std",
        "name": "Standard",
        "sku": "SA-331-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 7 Color Flasher Bike Light for Pakistani Riders",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 7-color flashing bike light for added visibility and style for riders.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-332",
    "name": "5 Pcs Led Light Arrow Rocket Helicopter",
    "slug": "5-pcs-led-light-arrow-rocket-helicopter",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A pack of 5 LED light arrow rocket helicopter toys that light up when launched.",
    "description": "A pack of 5 LED light arrow rocket helicopter toys that light up when launched. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 918,
    "compareAtPrice": 1518,
    "cogs": 618,
    "sku": "SA-332",
    "images": [
      "https://static.markaz.app/pakistan/products/57-28895-155746-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/57-28895-155746-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/57-28895-155746-product-1.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/57-28895-155746-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/57-28895-155746-product-1.jpeg#sa-view-4",
      "https://static.markaz.app/pakistan/products/57-28895-155746-product-1.jpeg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v332-std",
        "name": "Standard",
        "sku": "SA-332-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 5 Pcs Led Light Arrow Rocket Helicopter",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of 5 LED light arrow rocket helicopter toys that light up when launched.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-333",
    "name": "Universal Flashlight Red Blue ABS Plastic Pakistan",
    "slug": "universal-flashlight-red-blue-abs-plastic-pakistan",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A red and blue ABS plastic universal flashlight for everyday use.",
    "description": "A red and blue ABS plastic universal flashlight for everyday use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 947,
    "compareAtPrice": 1547,
    "cogs": 647,
    "sku": "SA-333",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-461660-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-461660-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-461660-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-461660-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-461660-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-461660-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v333-std",
        "name": "Standard",
        "sku": "SA-333-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Universal Flashlight Red Blue ABS Plastic Pakistan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A red and blue ABS plastic universal flashlight for everyday use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-334",
    "name": "LED Wheel Lights Blue Red Green Yellow for Bikes Cars",
    "slug": "led-wheel-lights-blue-red-green-yellow-for-bikes-cars",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Multicolor LED wheel lights in blue, red, green, and yellow for bikes and cars.",
    "description": "Multicolor LED wheel lights in blue, red, green, and yellow for bikes and cars. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 933,
    "compareAtPrice": 1533,
    "cogs": 633,
    "sku": "SA-334",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-391072-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391072-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391072-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391072-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391072-product-5.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391072-product-6.jpg"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v334-std",
        "name": "Standard",
        "sku": "SA-334-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x LED Wheel Lights Blue Red Green Yellow for Bikes Cars",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Multicolor LED wheel lights in blue, red, green, and yellow for bikes and cars.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-335",
    "name": "Luxury Wall Mounted Soap Holder with Drain Tray for Shower",
    "slug": "luxury-wall-mounted-soap-holder-with-drain-tray-for-shower",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A wall-mounted soap holder with a drain tray to keep shower soap dry.",
    "description": "A wall-mounted soap holder with a drain tray to keep shower soap dry. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-335",
    "images": [
      "https://static.markaz.app/pakistan/products/594-50-MZ59400000161OEKI-797935001-product-1.webp",
      "https://static.markaz.app/pakistan/products/594-50-MZ59400000161OEKI-797935001-product-2.webp",
      "https://static.markaz.app/pakistan/products/594-50-MZ59400000161OEKI-797935001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-50-MZ59400000161OEKI-797935001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-50-MZ59400000161OEKI-797935001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-50-MZ59400000161OEKI-797935001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v335-std",
        "name": "Standard",
        "sku": "SA-335-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Luxury Wall Mounted Soap Holder with Drain Tray for Shower",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A wall-mounted soap holder with a drain tray to keep shower soap dry.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-336",
    "name": "Printed Household Kitchen and Bath Floor Mat",
    "slug": "printed-household-kitchen-and-bath-floor-mat",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A printed floor mat suitable for kitchen and bathroom floors.",
    "description": "A printed floor mat suitable for kitchen and bathroom floors. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-336",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200194GNHD-797941001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200194GNHD-797941001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200194GNHD-797941001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200194GNHD-797941001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200194GNHD-797941001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200194GNHD-797941001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v336-std",
        "name": "Standard",
        "sku": "SA-336-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Printed Household Kitchen and Bath Floor Mat",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A printed floor mat suitable for kitchen and bathroom floors.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-337",
    "name": "Round Marble Finish Liquid Soap Dispenser",
    "slug": "round-marble-finish-liquid-soap-dispenser",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A round liquid soap dispenser with an elegant marble finish.",
    "description": "A round liquid soap dispenser with an elegant marble finish. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 993,
    "compareAtPrice": 1593,
    "cogs": 693,
    "sku": "SA-337",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200190GNHD-797936001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200190GNHD-797936001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200190GNHD-797936001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200190GNHD-797936001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200190GNHD-797936001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200190GNHD-797936001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v337-std",
        "name": "Standard",
        "sku": "SA-337-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Round Marble Finish Liquid Soap Dispenser",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A round liquid soap dispenser with an elegant marble finish.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-338",
    "name": "Multifunctional Magic Bathroom Floor Wiper",
    "slug": "multifunctional-magic-bathroom-floor-wiper",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A multifunctional bathroom floor wiper for clearing water and cleaning floors.",
    "description": "A multifunctional bathroom floor wiper for clearing water and cleaning floors. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-338",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200051GNHD-797743001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200051GNHD-797743001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200051GNHD-797743001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200051GNHD-797743001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200051GNHD-797743001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200051GNHD-797743001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v338-std",
        "name": "Standard",
        "sku": "SA-338-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multifunctional Magic Bathroom Floor Wiper",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multifunctional bathroom floor wiper for clearing water and cleaning floors.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-339",
    "name": "Compact Plastic Bathroom Stool with Carry Opening",
    "slug": "compact-plastic-bathroom-stool-with-carry-opening",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A compact plastic bathroom stool with a carry opening for easy moving.",
    "description": "A compact plastic bathroom stool with a carry opening for easy moving. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 993,
    "compareAtPrice": 1593,
    "cogs": 693,
    "sku": "SA-339",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200302GNHD-798111001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200302GNHD-798111001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200302GNHD-798111001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200302GNHD-798111001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200302GNHD-798111001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200302GNHD-798111001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v339-std",
        "name": "Standard",
        "sku": "SA-339-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Compact Plastic Bathroom Stool with Carry Opening",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact plastic bathroom stool with a carry opening for easy moving.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-340",
    "name": "Terra Pencils Dark Line HB 12 Pcs Pakistan",
    "slug": "terra-pencils-dark-line-hb-12-pcs-pakistan",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A pack of 12 Terra HB pencils with dark lines for writing and drawing.",
    "description": "A pack of 12 Terra HB pencils with dark lines for writing and drawing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 888,
    "compareAtPrice": 1488,
    "cogs": 588,
    "sku": "SA-340",
    "images": [
      "https://static.markaz.app/pakistan/products/691-397-452601-product-1.jpg",
      "https://static.markaz.app/pakistan/products/691-397-452601-product-2.jpg",
      "https://static.markaz.app/pakistan/products/691-397-452601-product-3.jpg",
      "https://static.markaz.app/pakistan/products/691-397-452601-product-4.jpg",
      "https://static.markaz.app/pakistan/products/691-397-452601-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/691-397-452601-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v340-std",
        "name": "Standard",
        "sku": "SA-340-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Terra Pencils Dark Line HB 12 Pcs Pakistan",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of 12 Terra HB pencils with dark lines for writing and drawing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-341",
    "name": "UV Glow Invisible Pens Multicolor Gift Set",
    "slug": "uv-glow-invisible-pens-multicolor-gift-set",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A multicolor gift set of UV glow invisible ink pens for fun secret writing.",
    "description": "A multicolor gift set of UV glow invisible ink pens for fun secret writing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 818,
    "compareAtPrice": 1418,
    "cogs": 518,
    "sku": "SA-341",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-397-670132-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-397-670132-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-397-670132-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-397-670132-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-397-670132-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-397-670132-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v341-std",
        "name": "Standard",
        "sku": "SA-341-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x UV Glow Invisible Pens Multicolor Gift Set",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multicolor gift set of UV glow invisible ink pens for fun secret writing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-342",
    "name": "3 in 1 LED Laser Pen with Carabiner & LED Light",
    "slug": "3-in-1-led-laser-pen-with-carabiner-led-light",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A 3-in-1 pen with an LED laser pointer, LED light, and carabiner clip.",
    "description": "A 3-in-1 pen with an LED laser pointer, LED light, and carabiner clip. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-342",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-397-669829-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-397-669829-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-397-669829-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-397-669829-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-397-669829-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-397-669829-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v342-std",
        "name": "Standard",
        "sku": "SA-342-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 3 in 1 LED Laser Pen with Carabiner & LED Light",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 3-in-1 pen with an LED laser pointer, LED light, and carabiner clip.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-343",
    "name": "Pink Mini Retractable Measuring Tape with Strap",
    "slug": "pink-mini-retractable-measuring-tape-with-strap",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A pink mini retractable measuring tape with a strap for quick measurements.",
    "description": "A pink mini retractable measuring tape with a strap for quick measurements. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-343",
    "images": [
      "https://static.markaz.app/pakistan/products/2674-397-MZ2674200208OKS-787089001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2674-397-MZ2674200208OKS-787089001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2674-397-MZ2674200208OKS-787089001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2674-397-MZ2674200208OKS-787089001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2674-397-MZ2674200208OKS-787089001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2674-397-MZ2674200208OKS-787089001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v343-std",
        "name": "Standard",
        "sku": "SA-343-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pink Mini Retractable Measuring Tape with Strap",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pink mini retractable measuring tape with a strap for quick measurements.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-344",
    "name": "Net Zipper Pouch Bags Colorful Pencil Case",
    "slug": "net-zipper-pouch-bags-colorful-pencil-case",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A colorful net zipper pouch that works as a pencil case for stationery.",
    "description": "A colorful net zipper pouch that works as a pencil case for stationery. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 823,
    "compareAtPrice": 1423,
    "cogs": 523,
    "sku": "SA-344",
    "images": [
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200010SWSE-784064001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200010SWSE-784064001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200010SWSE-784064001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200010SWSE-784064001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200010SWSE-784064001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3617-397-MZ3617200010SWSE-784064001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v344-std",
        "name": "Standard",
        "sku": "SA-344-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Net Zipper Pouch Bags Colorful Pencil Case",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A colorful net zipper pouch that works as a pencil case for stationery.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2026-12-31T00:00:00Z",
    "updatedAt": "2026-12-31T00:00:00Z"
  },
  {
    "id": "prod-345",
    "name": "Pack of 2 Kitchen Vegetable Peelers",
    "slug": "pack-of-2-kitchen-vegetable-peelers",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A pack of two vegetable peelers for everyday kitchen prep.",
    "description": "A pack of two vegetable peelers for everyday kitchen prep. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-345",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200056GNHD-797748001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200056GNHD-797748001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200056GNHD-797748001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200056GNHD-797748001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200056GNHD-797748001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200056GNHD-797748001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v345-std",
        "name": "Standard",
        "sku": "SA-345-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pack of 2 Kitchen Vegetable Peelers",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of two vegetable peelers for everyday kitchen prep.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-346",
    "name": "Stainless Steel Egg Molds with 4 Shapes for Family Dining",
    "slug": "stainless-steel-egg-molds-with-4-shapes-for-family-dining",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Four stainless steel molds that shape fried eggs for family breakfasts.",
    "description": "Four stainless steel molds that shape fried eggs for family breakfasts. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 985,
    "compareAtPrice": 1585,
    "cogs": 685,
    "sku": "SA-346",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-366402-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-366402-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-366402-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-366402-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-366402-product-595.png",
      "https://static.markaz.app/pakistan/products/594-47-366402-product-1.jpg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v346-std",
        "name": "Standard",
        "sku": "SA-346-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Egg Molds with 4 Shapes for Family Dining",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Four stainless steel molds that shape fried eggs for family breakfasts.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-347",
    "name": "Wooden Ice Cream Sticks 2cm Width 6\" Length 50 Pcs",
    "slug": "wooden-ice-cream-sticks-2cm-width-6-length-50-pcs",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Fifty wooden sticks for homemade ice cream and popsicles.",
    "description": "Fifty wooden sticks for homemade ice cream and popsicles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-347",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-299340-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299340-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299340-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299340-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-299340-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-47-299340-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v347-std",
        "name": "Standard",
        "sku": "SA-347-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Wooden Ice Cream Sticks 2cm Width 6\" Length 50 Pcs",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Fifty wooden sticks for homemade ice cream and popsicles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-348",
    "name": "Cake Decoration Bags for Bakers",
    "slug": "cake-decoration-bags-for-bakers",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "Disposable piping bags for decorating cakes and desserts.",
    "description": "Disposable piping bags for decorating cakes and desserts. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-348",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-299335-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299335-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299335-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299335-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299335-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-299335-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v348-std",
        "name": "Standard",
        "sku": "SA-348-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Cake Decoration Bags for Bakers",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Disposable piping bags for decorating cakes and desserts.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-349",
    "name": "Premium Silicone Basting Brush Pink Bristles High Heat Resistant",
    "slug": "premium-silicone-basting-brush-pink-bristles-high-heat-resistant",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A heat-resistant silicone brush for basting and glazing food.",
    "description": "A heat-resistant silicone brush for basting and glazing food. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-349",
    "images": [
      "https://static.markaz.app/pakistan/products/594-47-299327-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299327-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299327-product-3.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299327-product-4.jpg",
      "https://static.markaz.app/pakistan/products/594-47-299327-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-47-299327-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v349-std",
        "name": "Standard",
        "sku": "SA-349-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Silicone Basting Brush Pink Bristles High Heat Resistant",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A heat-resistant silicone brush for basting and glazing food.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-350",
    "name": "Wooden Wall Mobile Holder with Key Hooks 2 in 1",
    "slug": "wooden-wall-mobile-holder-with-key-hooks-2-in-1",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A wooden wall holder that keeps a phone charging and keys in one place.",
    "description": "A wooden wall holder that keeps a phone charging and keys in one place. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 998,
    "compareAtPrice": 1598,
    "cogs": 698,
    "sku": "SA-350",
    "images": [
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200001JIES-798370001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200001JIES-798370001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200001JIES-798370001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200001JIES-798370001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200001JIES-798370001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200001JIES-798370001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v350-std",
        "name": "Standard",
        "sku": "SA-350-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Wooden Wall Mobile Holder with Key Hooks 2 in 1",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A wooden wall holder that keeps a phone charging and keys in one place.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-351",
    "name": "Non-Slip Textured Table Runner Mat",
    "slug": "non-slip-textured-table-runner-mat",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A textured non-slip runner mat that protects and dresses a dining table.",
    "description": "A textured non-slip runner mat that protects and dresses a dining table. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 960,
    "compareAtPrice": 1560,
    "cogs": 660,
    "sku": "SA-351",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200116GNHD-797833001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200116GNHD-797833001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200116GNHD-797833001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200116GNHD-797833001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200116GNHD-797833001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200116GNHD-797833001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v351-std",
        "name": "Standard",
        "sku": "SA-351-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Non-Slip Textured Table Runner Mat",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A textured non-slip runner mat that protects and dresses a dining table.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-352",
    "name": "Acrylic wall decor strips golden,Sliver for Home",
    "slug": "acrylic-wall-decor-strips-golden-sliver-for-home",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "Gold and silver acrylic strips for adding a modern trim line to walls.",
    "description": "Gold and silver acrylic strips for adding a modern trim line to walls. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 947,
    "compareAtPrice": 1547,
    "cogs": 647,
    "sku": "SA-352",
    "images": [
      "https://static.markaz.app/pakistan/products/5067-275-MZ5067200001AAWSADFE-796852001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5067-275-MZ5067200001AAWSADFE-796852001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5067-275-MZ5067200001AAWSADFE-796852001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5067-275-MZ5067200001AAWSADFE-796852001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5067-275-MZ5067200001AAWSADFE-796852001-product-6.webp",
      "https://static.markaz.app/pakistan/products/5067-275-MZ5067200001AAWSADFE-796852001-product-9.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v352-std",
        "name": "Standard",
        "sku": "SA-352-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Acrylic wall decor strips golden,Sliver for Home",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Gold and silver acrylic strips for adding a modern trim line to walls.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-353",
    "name": "Multipurpose Textured Roll Mat",
    "slug": "multipurpose-textured-roll-mat",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A multipurpose textured roll mat for tables, shelves and surfaces around the home.",
    "description": "A multipurpose textured roll mat for tables, shelves and surfaces around the home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 960,
    "compareAtPrice": 1560,
    "cogs": 660,
    "sku": "SA-353",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200117GNHD-797834001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200117GNHD-797834001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200117GNHD-797834001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200117GNHD-797834001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200117GNHD-797834001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200117GNHD-797834001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v353-std",
        "name": "Standard",
        "sku": "SA-353-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multipurpose Textured Roll Mat",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multipurpose textured roll mat for tables, shelves and surfaces around the home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-354",
    "name": "Printed Microwave Oven Dust Cover",
    "slug": "printed-microwave-oven-dust-cover",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A printed dust cover that keeps a microwave clean while adding color to the kitchen.",
    "description": "A printed dust cover that keeps a microwave clean while adding color to the kitchen. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 890,
    "compareAtPrice": 1490,
    "cogs": 590,
    "sku": "SA-354",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200108GNHD-797822001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200108GNHD-797822001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200108GNHD-797822001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200108GNHD-797822001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200108GNHD-797822001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200108GNHD-797822001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v354-std",
        "name": "Standard",
        "sku": "SA-354-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Printed Microwave Oven Dust Cover",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A printed dust cover that keeps a microwave clean while adding color to the kitchen.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-355",
    "name": "Pack of 2 Self-Adhesive Wall Mop Holder Clips",
    "slug": "pack-of-2-self-adhesive-wall-mop-holder-clips",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Self-adhesive wall clips that hold mops and brooms off the floor.",
    "description": "Self-adhesive wall clips that hold mops and brooms off the floor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-355",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200202GNHD-797949001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200202GNHD-797949001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200202GNHD-797949001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200202GNHD-797949001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200202GNHD-797949001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200202GNHD-797949001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v355-std",
        "name": "Standard",
        "sku": "SA-355-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pack of 2 Self-Adhesive Wall Mop Holder Clips",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Self-adhesive wall clips that hold mops and brooms off the floor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-356",
    "name": "Cup Switch Board WallArt (WA0018)",
    "slug": "cup-switch-board-wallart-wa0018",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A cup-design wall art piece made to decorate a switch board area.",
    "description": "A cup-design wall art piece made to decorate a switch board area. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-356",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200154DOTZ-795044001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200154DOTZ-795044001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200154DOTZ-795044001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200154DOTZ-795044001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200154DOTZ-795044001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200154DOTZ-795044001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v356-std",
        "name": "Standard",
        "sku": "SA-356-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Cup Switch Board WallArt (WA0018)",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A cup-design wall art piece made to decorate a switch board area.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-357",
    "name": "Single Clear Self Adhesive Multi Purpose Wall Hook",
    "slug": "single-clear-self-adhesive-multi-purpose-wall-hook",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A clear self-adhesive hook for hanging light items without drilling.",
    "description": "A clear self-adhesive hook for hanging light items without drilling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 832,
    "compareAtPrice": 1432,
    "cogs": 532,
    "sku": "SA-357",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200283GNHD-798084001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200283GNHD-798084001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200283GNHD-798084001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200283GNHD-798084001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200283GNHD-798084001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200283GNHD-798084001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v357-std",
        "name": "Standard",
        "sku": "SA-357-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Single Clear Self Adhesive Multi Purpose Wall Hook",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A clear self-adhesive hook for hanging light items without drilling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-358",
    "name": "Colourful Decorative Wall Adhesive Hooks",
    "slug": "colourful-decorative-wall-adhesive-hooks",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Colorful adhesive wall hooks for hanging lightweight everyday items without drilling.",
    "description": "Colorful adhesive wall hooks for hanging lightweight everyday items without drilling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 803,
    "compareAtPrice": 1403,
    "cogs": 503,
    "sku": "SA-358",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200149GNHD-797879001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200149GNHD-797879001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200149GNHD-797879001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200149GNHD-797879001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200149GNHD-797879001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200149GNHD-797879001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v358-std",
        "name": "Standard",
        "sku": "SA-358-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Colourful Decorative Wall Adhesive Hooks",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Colorful adhesive wall hooks for hanging lightweight everyday items without drilling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-359",
    "name": "4-Piece Clear Safety Corner Protectors",
    "slug": "4-piece-clear-safety-corner-protectors",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "Clear corner protectors that cushion sharp furniture edges to help prevent bumps and injuries.",
    "description": "Clear corner protectors that cushion sharp furniture edges to help prevent bumps and injuries. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-359",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200055GNHD-797747001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200055GNHD-797747001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200055GNHD-797747001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200055GNHD-797747001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200055GNHD-797747001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200055GNHD-797747001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v359-std",
        "name": "Standard",
        "sku": "SA-359-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 4-Piece Clear Safety Corner Protectors",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Clear corner protectors that cushion sharp furniture edges to help prevent bumps and injuries.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-360",
    "name": "Good Quality Spoon Holder",
    "slug": "good-quality-spoon-holder",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A holder that keeps spoons organized and within reach in the kitchen.",
    "description": "A holder that keeps spoons organized and within reach in the kitchen. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 993,
    "compareAtPrice": 1593,
    "cogs": 693,
    "sku": "SA-360",
    "images": [
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200014ALKMPCRP-795959001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200014ALKMPCRP-795959001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200014ALKMPCRP-795959001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200014ALKMPCRP-795959001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200014ALKMPCRP-795959001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200014ALKMPCRP-795959001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v360-std",
        "name": "Standard",
        "sku": "SA-360-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Good Quality Spoon Holder",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A holder that keeps spoons organized and within reach in the kitchen.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-361",
    "name": "Colourful Portable Gift Box Storage Box",
    "slug": "colourful-portable-gift-box-storage-box",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A colorful portable storage box suitable for gifts and keeping small items organized.",
    "description": "A colorful portable storage box suitable for gifts and keeping small items organized. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 890,
    "compareAtPrice": 1490,
    "cogs": 590,
    "sku": "SA-361",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200085GNHD-797787001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200085GNHD-797787001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200085GNHD-797787001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200085GNHD-797787001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200085GNHD-797787001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200085GNHD-797787001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v361-std",
        "name": "Standard",
        "sku": "SA-361-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Colourful Portable Gift Box Storage Box",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A colorful portable storage box suitable for gifts and keeping small items organized.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-362",
    "name": "Reusable Recycle PET Foldable Shopping Bag",
    "slug": "reusable-recycle-pet-foldable-shopping-bag",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A reusable foldable shopping bag made from recycled PET for carrying groceries and daily essentials.",
    "description": "A reusable foldable shopping bag made from recycled PET for carrying groceries and daily essentials. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 890,
    "compareAtPrice": 1490,
    "cogs": 590,
    "sku": "SA-362",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200124GNHD-797841001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200124GNHD-797841001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200124GNHD-797841001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200124GNHD-797841001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200124GNHD-797841001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200124GNHD-797841001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v362-std",
        "name": "Standard",
        "sku": "SA-362-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Reusable Recycle PET Foldable Shopping Bag",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A reusable foldable shopping bag made from recycled PET for carrying groceries and daily essentials.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-363",
    "name": "Duoro Green Multifunction Drain Crisper Container",
    "slug": "duoro-green-multifunction-drain-crisper-container",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A green multifunction container with drainage for washing, draining, and storing produce.",
    "description": "A green multifunction container with drainage for washing, draining, and storing produce. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-363",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-390-MZ5197200266GNHD-798044001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-390-MZ5197200266GNHD-798044001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-390-MZ5197200266GNHD-798044001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-390-MZ5197200266GNHD-798044001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-390-MZ5197200266GNHD-798044001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-390-MZ5197200266GNHD-798044001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v363-std",
        "name": "Standard",
        "sku": "SA-363-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Duoro Green Multifunction Drain Crisper Container",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A green multifunction container with drainage for washing, draining, and storing produce.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-364",
    "name": "Insulated Cotton Roti Pouch with Zipper for Chapati Storage",
    "slug": "insulated-cotton-roti-pouch-with-zipper-for-chapati-storage",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "An insulated cotton zipper pouch designed to keep rotis and chapatis warm and fresh.",
    "description": "An insulated cotton zipper pouch designed to keep rotis and chapatis warm and fresh. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-364",
    "images": [
      "https://static.markaz.app/pakistan/products/4780-379-MZ4780200011MAMT-797576001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4780-379-MZ4780200011MAMT-797576001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4780-379-MZ4780200011MAMT-797576001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4780-379-MZ4780200011MAMT-797576001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4780-379-MZ4780200011MAMT-797576001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4780-379-MZ4780200011MAMT-797576001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v364-std",
        "name": "Standard",
        "sku": "SA-364-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Insulated Cotton Roti Pouch with Zipper for Chapati Storage",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An insulated cotton zipper pouch designed to keep rotis and chapatis warm and fresh.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-365",
    "name": "4-Piece Multi-Purpose Dishwasher Cleaning Sponge Pack",
    "slug": "4-piece-multi-purpose-dishwasher-cleaning-sponge-pack",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A four-piece sponge pack for dishwashing and general kitchen cleaning tasks.",
    "description": "A four-piece sponge pack for dishwashing and general kitchen cleaning tasks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 890,
    "compareAtPrice": 1490,
    "cogs": 590,
    "sku": "SA-365",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200047GNHD-797738001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200047GNHD-797738001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200047GNHD-797738001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200047GNHD-797738001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200047GNHD-797738001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200047GNHD-797738001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v365-std",
        "name": "Standard",
        "sku": "SA-365-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 4-Piece Multi-Purpose Dishwasher Cleaning Sponge Pack",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A four-piece sponge pack for dishwashing and general kitchen cleaning tasks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-366",
    "name": "Printed Refrigerator Dust Cover",
    "slug": "printed-refrigerator-dust-cover",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A printed dust cover that protects the top of a refrigerator while adding a decorative touch.",
    "description": "A printed dust cover that protects the top of a refrigerator while adding a decorative touch. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 913,
    "compareAtPrice": 1513,
    "cogs": 613,
    "sku": "SA-366",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200090GNHD-797793001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200090GNHD-797793001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200090GNHD-797793001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200090GNHD-797793001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200090GNHD-797793001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200090GNHD-797793001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v366-std",
        "name": "Standard",
        "sku": "SA-366-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Printed Refrigerator Dust Cover",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A printed dust cover that protects the top of a refrigerator while adding a decorative touch.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-367",
    "name": "Glass Water Jug 1200 ML with Handle and Lid",
    "slug": "glass-water-jug-1200-ml-with-handle-and-lid",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A 1200 ml glass water jug with a handle and lid for serving and storing drinks.",
    "description": "A 1200 ml glass water jug with a handle and lid for serving and storing drinks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 883,
    "compareAtPrice": 1483,
    "cogs": 583,
    "sku": "SA-367",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-175-MZ5197200385GNHD-798307001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-175-MZ5197200385GNHD-798307001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-175-MZ5197200385GNHD-798307001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-175-MZ5197200385GNHD-798307001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-175-MZ5197200385GNHD-798307001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-175-MZ5197200385GNHD-798307001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v367-std",
        "name": "Standard",
        "sku": "SA-367-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Glass Water Jug 1200 ML with Handle and Lid",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A 1200 ml glass water jug with a handle and lid for serving and storing drinks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-368",
    "name": "14 Cube Ice Tray with Lid",
    "slug": "14-cube-ice-tray-with-lid",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A lidded ice tray that makes 14 cubes while helping prevent spills and freezer odors.",
    "description": "A lidded ice tray that makes 14 cubes while helping prevent spills and freezer odors. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 902,
    "compareAtPrice": 1502,
    "cogs": 602,
    "sku": "SA-368",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200233GNHD-797995001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200233GNHD-797995001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200233GNHD-797995001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200233GNHD-797995001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200233GNHD-797995001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200233GNHD-797995001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v368-std",
        "name": "Standard",
        "sku": "SA-368-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 14 Cube Ice Tray with Lid",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A lidded ice tray that makes 14 cubes while helping prevent spills and freezer odors.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-369",
    "name": "Waterproof Printed Microwave Cover Black 38x14",
    "slug": "waterproof-printed-microwave-cover-black-38x14",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A waterproof printed black cover that protects a microwave oven from dust and splashes.",
    "description": "A waterproof printed black cover that protects a microwave oven from dust and splashes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-369",
    "images": [
      "https://static.markaz.app/pakistan/products/2275-208-708955-product-1.webp",
      "https://static.markaz.app/pakistan/products/2275-208-708955-product-2.webp",
      "https://static.markaz.app/pakistan/products/2275-208-708955-product-3.webp",
      "https://static.markaz.app/pakistan/products/2275-208-708955-product-4.webp",
      "https://static.markaz.app/pakistan/products/2275-208-708955-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2275-208-708955-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v369-std",
        "name": "Standard",
        "sku": "SA-369-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Waterproof Printed Microwave Cover Black 38x14",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A waterproof printed black cover that protects a microwave oven from dust and splashes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-370",
    "name": "Mini Bunny Keychain Lights 2 Pack Green Yellow ABS",
    "slug": "mini-bunny-keychain-lights-2-pack-green-yellow-abs",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A two-pack of green and yellow bunny-shaped mini keychain lights made from ABS.",
    "description": "A two-pack of green and yellow bunny-shaped mini keychain lights made from ABS. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-370",
    "images": [
      "https://static.markaz.app/pakistan/products/700-408-693411-product-1.webp",
      "https://static.markaz.app/pakistan/products/700-408-693411-product-2.webp",
      "https://static.markaz.app/pakistan/products/700-408-693411-product-3.webp",
      "https://static.markaz.app/pakistan/products/700-408-693411-product-4.webp",
      "https://static.markaz.app/pakistan/products/700-408-693411-product-5.webp",
      "https://static.markaz.app/pakistan/products/700-408-693411-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v370-std",
        "name": "Standard",
        "sku": "SA-370-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Bunny Keychain Lights 2 Pack Green Yellow ABS",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A two-pack of green and yellow bunny-shaped mini keychain lights made from ABS.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-371",
    "name": "Mini Keychain Lights Multicolor ABS for Home Office Travel",
    "slug": "mini-keychain-lights-multicolor-abs-for-home-office-travel",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Multicolor mini ABS keychain lights for convenient portable light at home, in the office, or while traveling.",
    "description": "Multicolor mini ABS keychain lights for convenient portable light at home, in the office, or while traveling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 928,
    "compareAtPrice": 1528,
    "cogs": 628,
    "sku": "SA-371",
    "images": [
      "https://static.markaz.app/pakistan/products/1165-408-693415-product-1.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693415-product-2.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693415-product-3.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693415-product-4.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693415-product-5.webp",
      "https://static.markaz.app/pakistan/products/1165-408-693415-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v371-std",
        "name": "Standard",
        "sku": "SA-371-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Keychain Lights Multicolor ABS for Home Office Travel",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Multicolor mini ABS keychain lights for convenient portable light at home, in the office, or while traveling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-372",
    "name": "Mini Rabbit Keychain Lights 4 Colors ABS Plastic",
    "slug": "mini-rabbit-keychain-lights-4-colors-abs-plastic",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Rabbit-shaped mini keychain lights in four colors made from ABS plastic.",
    "description": "Rabbit-shaped mini keychain lights in four colors made from ABS plastic. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 928,
    "compareAtPrice": 1528,
    "cogs": 628,
    "sku": "SA-372",
    "images": [
      "https://static.markaz.app/pakistan/products/700-408-693412-product-1.webp",
      "https://static.markaz.app/pakistan/products/700-408-693412-product-2.webp",
      "https://static.markaz.app/pakistan/products/700-408-693412-product-3.webp",
      "https://static.markaz.app/pakistan/products/700-408-693412-product-4.webp",
      "https://static.markaz.app/pakistan/products/700-408-693412-product-5.webp",
      "https://static.markaz.app/pakistan/products/700-408-693412-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v372-std",
        "name": "Standard",
        "sku": "SA-372-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Rabbit Keychain Lights 4 Colors ABS Plastic",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Rabbit-shaped mini keychain lights in four colors made from ABS plastic.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-373",
    "name": "Mini Keychain Light with LED Glow for Kids & Teens",
    "slug": "mini-keychain-light-with-led-glow-for-kids-teens",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A mini LED-glow keychain light designed as a fun portable accessory for kids and teens.",
    "description": "A mini LED-glow keychain light designed as a fun portable accessory for kids and teens. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-373",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-408-671851-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671851-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671851-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671851-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671851-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671851-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v373-std",
        "name": "Standard",
        "sku": "SA-373-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Keychain Light with LED Glow for Kids & Teens",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A mini LED-glow keychain light designed as a fun portable accessory for kids and teens.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-374",
    "name": "Mini Keychain Light with Glowing Base for Students & Commuters",
    "slug": "mini-keychain-light-with-glowing-base-for-students-commuters",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A mini keychain light with a glowing base for students and commuters who need portable light.",
    "description": "A mini keychain light with a glowing base for students and commuters who need portable light. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 818,
    "compareAtPrice": 1418,
    "cogs": 518,
    "sku": "SA-374",
    "images": [
      "https://static.markaz.app/pakistan/products/1347-408-671849-product-1.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671849-product-2.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671849-product-3.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671849-product-4.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671849-product-5.webp",
      "https://static.markaz.app/pakistan/products/1347-408-671849-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v374-std",
        "name": "Standard",
        "sku": "SA-374-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini Keychain Light with Glowing Base for Students & Commuters",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A mini keychain light with a glowing base for students and commuters who need portable light.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-375",
    "name": "Portable Faucet Mount Water Filter Adjustable Tap Booster",
    "slug": "portable-faucet-mount-water-filter-adjustable-tap-booster",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A faucet-mounted filter and booster that adjusts tap water flow.",
    "description": "A faucet-mounted filter and booster that adjusts tap water flow. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-375",
    "images": [
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200208AAOESE-797987001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200208AAOESE-797987001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200208AAOESE-797987001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200208AAOESE-797987001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200208AAOESE-797987001-product-5.webp",
      "https://static.markaz.app/pakistan/products/3157-46-MZ3157200208AAOESE-797987001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v375-std",
        "name": "Standard",
        "sku": "SA-375-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Portable Faucet Mount Water Filter Adjustable Tap Booster",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A faucet-mounted filter and booster that adjusts tap water flow.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-376",
    "name": "Premium Quality Silicone Toothbrush for Babies Soft Safe Compact",
    "slug": "premium-quality-silicone-toothbrush-for-babies-soft-safe-compact",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A soft compact silicone toothbrush designed for babies.",
    "description": "A soft compact silicone toothbrush designed for babies. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 917,
    "compareAtPrice": 1517,
    "cogs": 617,
    "sku": "SA-376",
    "images": [
      "https://static.markaz.app/pakistan/products/594-259-299334-product-1.jpg",
      "https://static.markaz.app/pakistan/products/594-259-299334-product-2.jpg",
      "https://static.markaz.app/pakistan/products/594-259-299334-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/594-259-299334-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/594-259-299334-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/594-259-299334-product-2.jpg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v376-std",
        "name": "Standard",
        "sku": "SA-376-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Quality Silicone Toothbrush for Babies Soft Safe Compact",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A soft compact silicone toothbrush designed for babies.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-377",
    "name": "Double Curved Draining Soap Holder Tray",
    "slug": "double-curved-draining-soap-holder-tray",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A double curved soap holder tray that drains excess water to help keep soap dry.",
    "description": "A double curved soap holder tray that drains excess water to help keep soap dry. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 832,
    "compareAtPrice": 1432,
    "cogs": 532,
    "sku": "SA-377",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200298GNHD-798104001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200298GNHD-798104001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200298GNHD-798104001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200298GNHD-798104001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200298GNHD-798104001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-50-MZ5197200298GNHD-798104001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v377-std",
        "name": "Standard",
        "sku": "SA-377-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Double Curved Draining Soap Holder Tray",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A double curved soap holder tray that drains excess water to help keep soap dry.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-378",
    "name": "Stainless Steel Women's Eyebrow Scissors With Eyebrow Comb",
    "slug": "stainless-steel-women-s-eyebrow-scissors-with-eyebrow-comb",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Stainless steel eyebrow scissors with a comb for precise grooming and shaping.",
    "description": "Stainless steel eyebrow scissors with a comb for precise grooming and shaping. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-378",
    "images": [
      "https://static.markaz.app/pakistan/products/4669-343-MZ4669200002UKCN-795920001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4669-343-MZ4669200002UKCN-795920001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4669-343-MZ4669200002UKCN-795920001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4669-343-MZ4669200002UKCN-795920001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4669-343-MZ4669200002UKCN-795920001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4669-343-MZ4669200002UKCN-795920001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v378-std",
        "name": "Standard",
        "sku": "SA-378-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Women's Eyebrow Scissors With Eyebrow Comb",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Stainless steel eyebrow scissors with a comb for precise grooming and shaping.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-379",
    "name": "Feather Flamingos Face & Body Razor Pack of 3",
    "slug": "feather-flamingos-face-body-razor-pack-of-3",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A pack of three Feather Flamingos razors for face and body grooming.",
    "description": "A pack of three Feather Flamingos razors for face and body grooming. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-379",
    "images": [
      "https://static.markaz.app/pakistan/products/512-343-693098-product-1.webp",
      "https://static.markaz.app/pakistan/products/512-343-693098-product-2.webp",
      "https://static.markaz.app/pakistan/products/512-343-693098-product-3.webp",
      "https://static.markaz.app/pakistan/products/512-343-693098-product-4.webp",
      "https://static.markaz.app/pakistan/products/512-343-693098-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/512-343-693098-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v379-std",
        "name": "Standard",
        "sku": "SA-379-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Feather Flamingos Face & Body Razor Pack of 3",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of three Feather Flamingos razors for face and body grooming.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-380",
    "name": "Doraemon Colouring Sticker Book for Kids",
    "slug": "doraemon-colouring-sticker-book-for-kids",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A Doraemon coloring and sticker book for kids.",
    "description": "A Doraemon coloring and sticker book for kids. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 871,
    "compareAtPrice": 1471,
    "cogs": 571,
    "sku": "SA-380",
    "images": [
      "https://static.markaz.app/pakistan/products/605-312-265693-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-312-265693-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-312-265693-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-312-265693-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-312-265693-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-312-265693-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v380-std",
        "name": "Standard",
        "sku": "SA-380-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Doraemon Colouring Sticker Book for Kids",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A Doraemon coloring and sticker book for kids.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-381",
    "name": "A5 Diary of a Wimpy Kid Book for Kids",
    "slug": "a5-diary-of-a-wimpy-kid-book-for-kids",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "An A5 Diary of a Wimpy Kid book for young readers.",
    "description": "An A5 Diary of a Wimpy Kid book for young readers. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 871,
    "compareAtPrice": 1471,
    "cogs": 571,
    "sku": "SA-381",
    "images": [
      "https://static.markaz.app/pakistan/products/605-312-407821-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-312-407821-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-312-407821-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-312-407821-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-312-407821-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-312-407821-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v381-std",
        "name": "Standard",
        "sku": "SA-381-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x A5 Diary of a Wimpy Kid Book for Kids",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An A5 Diary of a Wimpy Kid book for young readers.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-382",
    "name": "Colleen Hoover Part 2 Paperback A5 Novel Never Never",
    "slug": "colleen-hoover-part-2-paperback-a5-novel-never-never",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "The A5 paperback edition of a Colleen Hoover novel, part 2.",
    "description": "The A5 paperback edition of a Colleen Hoover novel, part 2. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 901,
    "compareAtPrice": 1501,
    "cogs": 601,
    "sku": "SA-382",
    "images": [
      "https://static.markaz.app/pakistan/products/605-315-407819-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-315-407819-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-315-407819-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-315-407819-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-315-407819-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-315-407819-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v382-std",
        "name": "Standard",
        "sku": "SA-382-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Colleen Hoover Part 2 Paperback A5 Novel Never Never",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "The A5 paperback edition of a Colleen Hoover novel, part 2.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-383",
    "name": "Never Split The Difference Negotiation Guide A5 Book",
    "slug": "never-split-the-difference-negotiation-guide-a5-book",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "An A5 negotiation guide book for office and business readers.",
    "description": "An A5 negotiation guide book for office and business readers. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 962,
    "compareAtPrice": 1562,
    "cogs": 662,
    "sku": "SA-383",
    "images": [
      "https://static.markaz.app/pakistan/products/605-318-407820-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-318-407820-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-318-407820-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-318-407820-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-318-407820-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-318-407820-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v383-std",
        "name": "Standard",
        "sku": "SA-383-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Never Split The Difference Negotiation Guide A5 Book",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An A5 negotiation guide book for office and business readers.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-384",
    "name": "Normal People Book by Sally Rooney Paperback A5 Size",
    "slug": "normal-people-book-by-sally-rooney-paperback-a5-size",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "The A5 paperback edition of a Sally Rooney novel.",
    "description": "The A5 paperback edition of a Sally Rooney novel. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 901,
    "compareAtPrice": 1501,
    "cogs": 601,
    "sku": "SA-384",
    "images": [
      "https://static.markaz.app/pakistan/products/605-315-407825-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-315-407825-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-315-407825-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-315-407825-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-315-407825-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-315-407825-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v384-std",
        "name": "Standard",
        "sku": "SA-384-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Normal People Book by Sally Rooney Paperback A5 Size",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "The A5 paperback edition of a Sally Rooney novel.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-01T00:00:00Z",
    "updatedAt": "2027-01-01T00:00:00Z"
  },
  {
    "id": "prod-385",
    "name": "Stainless Steel Wool Ball Cleaning Brush with Long Handle",
    "slug": "stainless-steel-wool-ball-cleaning-brush-with-long-handle",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A long-handled stainless steel wool brush for scrubbing stubborn grease and burnt residue from pots and pans.",
    "description": "A long-handled stainless steel wool brush for scrubbing stubborn grease and burnt residue from pots and pans. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-385",
    "images": [
      "https://static.markaz.app/pakistan/products/4297-381-MZ4297200063ANHB-798768001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4297-381-MZ4297200063ANHB-798768001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4297-381-MZ4297200063ANHB-798768001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4297-381-MZ4297200063ANHB-798768001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4297-381-MZ4297200063ANHB-798768001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/4297-381-MZ4297200063ANHB-798768001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v385-std",
        "name": "Standard",
        "sku": "SA-385-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Stainless Steel Wool Ball Cleaning Brush with Long Handle",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A long-handled stainless steel wool brush for scrubbing stubborn grease and burnt residue from pots and pans.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-386",
    "name": "Universal Faucet Filter Attachment",
    "slug": "universal-faucet-filter-attachment",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A universal tap filter attachment that helps strain impurities from kitchen faucet water.",
    "description": "A universal tap filter attachment that helps strain impurities from kitchen faucet water. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 832,
    "compareAtPrice": 1432,
    "cogs": 532,
    "sku": "SA-386",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200139GNHD-797859001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200139GNHD-797859001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200139GNHD-797859001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200139GNHD-797859001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200139GNHD-797859001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-47-MZ5197200139GNHD-797859001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v386-std",
        "name": "Standard",
        "sku": "SA-386-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Universal Faucet Filter Attachment",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A universal tap filter attachment that helps strain impurities from kitchen faucet water.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-387",
    "name": "Best Quality Salt n Pepper Container",
    "slug": "best-quality-salt-n-pepper-container",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A handy salt and pepper container for keeping everyday seasonings neat and within reach.",
    "description": "A handy salt and pepper container for keeping everyday seasonings neat and within reach. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 973,
    "compareAtPrice": 1573,
    "cogs": 673,
    "sku": "SA-387",
    "images": [
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200025ALKMPCRP-797072001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200025ALKMPCRP-797072001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200025ALKMPCRP-797072001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200025ALKMPCRP-797072001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200025ALKMPCRP-797072001-product-5.webp",
      "https://static.markaz.app/pakistan/products/4616-47-MZ4616200025ALKMPCRP-797072001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v387-std",
        "name": "Standard",
        "sku": "SA-387-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Best Quality Salt n Pepper Container",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A handy salt and pepper container for keeping everyday seasonings neat and within reach.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-388",
    "name": "Clear Ribbed Acrylic Salad Serving Bowl with Lid",
    "slug": "clear-ribbed-acrylic-salad-serving-bowl-with-lid",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A clear ribbed acrylic serving bowl with lid, ideal for salads, fruit, and snacks.",
    "description": "A clear ribbed acrylic serving bowl with lid, ideal for salads, fruit, and snacks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 890,
    "compareAtPrice": 1490,
    "cogs": 590,
    "sku": "SA-388",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-382-MZ5197200308GNHD-798120001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-382-MZ5197200308GNHD-798120001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-382-MZ5197200308GNHD-798120001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-382-MZ5197200308GNHD-798120001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-382-MZ5197200308GNHD-798120001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-382-MZ5197200308GNHD-798120001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v388-std",
        "name": "Standard",
        "sku": "SA-388-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Clear Ribbed Acrylic Salad Serving Bowl with Lid",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A clear ribbed acrylic serving bowl with lid, ideal for salads, fruit, and snacks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-389",
    "name": "Compact Glass Drink Cup with Carry Handle Lid",
    "slug": "compact-glass-drink-cup-with-carry-handle-lid",
    "category": "kitchen-gadgets",
    "categoryName": "Kitchen Gadgets",
    "shortDescription": "A compact glass drink cup with a carry handle and lid for juices, shakes, and iced drinks.",
    "description": "A compact glass drink cup with a carry handle and lid for juices, shakes, and iced drinks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-389",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-383-MZ5197200243GNHD-798008001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-383-MZ5197200243GNHD-798008001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-383-MZ5197200243GNHD-798008001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-383-MZ5197200243GNHD-798008001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-383-MZ5197200243GNHD-798008001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-383-MZ5197200243GNHD-798008001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v389-std",
        "name": "Standard",
        "sku": "SA-389-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Compact Glass Drink Cup with Carry Handle Lid",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact glass drink cup with a carry handle and lid for juices, shakes, and iced drinks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-390",
    "name": "Love Frame Design mobile holder + 2 key hooks",
    "slug": "love-frame-design-mobile-holder-2-key-hooks",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A decorative love-frame wall holder that keeps a mobile phone and two sets of keys organized.",
    "description": "A decorative love-frame wall holder that keeps a mobile phone and two sets of keys organized. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 998,
    "compareAtPrice": 1598,
    "cogs": 698,
    "sku": "SA-390",
    "images": [
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200003JIES-798419001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200003JIES-798419001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200003JIES-798419001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200003JIES-798419001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200003JIES-798419001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200003JIES-798419001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v390-std",
        "name": "Standard",
        "sku": "SA-390-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Love Frame Design mobile holder + 2 key hooks",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A decorative love-frame wall holder that keeps a mobile phone and two sets of keys organized.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-391",
    "name": "Wall Hanging",
    "slug": "wall-hanging",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A simple decorative wall hanging piece to add character to a living room or bedroom wall.",
    "description": "A simple decorative wall hanging piece to add character to a living room or bedroom wall. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 998,
    "compareAtPrice": 1598,
    "cogs": 698,
    "sku": "SA-391",
    "images": [
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200002JIES-798418001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200002JIES-798418001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200002JIES-798418001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200002JIES-798418001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200002JIES-798418001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/5224-275-MZ5224200002JIES-798418001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v391-std",
        "name": "Standard",
        "sku": "SA-391-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Wall Hanging",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A simple decorative wall hanging piece to add character to a living room or bedroom wall.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-392",
    "name": "Suhoor and Iftar Dua Sign",
    "slug": "suhoor-and-iftar-dua-sign",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A decorative Ramadan sign displaying Suhoor and Iftar duas for the dining table or wall.",
    "description": "A decorative Ramadan sign displaying Suhoor and Iftar duas for the dining table or wall. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 928,
    "compareAtPrice": 1528,
    "cogs": 628,
    "sku": "SA-392",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200356DOTZ-797267001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200356DOTZ-797267001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200356DOTZ-797267001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200356DOTZ-797267001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200356DOTZ-797267001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3598-184-MZ3598200356DOTZ-797267001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v392-std",
        "name": "Standard",
        "sku": "SA-392-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Suhoor and Iftar Dua Sign",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A decorative Ramadan sign displaying Suhoor and Iftar duas for the dining table or wall.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-393",
    "name": "Mosque Design Table Decoration Art",
    "slug": "mosque-design-table-decoration-art",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A black mosque and crescent silhouette table decoration for Ramadan and Eid home styling.",
    "description": "A black mosque and crescent silhouette table decoration for Ramadan and Eid home styling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 883,
    "compareAtPrice": 1483,
    "cogs": 583,
    "sku": "SA-393",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200345DOTZ-797228001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200345DOTZ-797228001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200345DOTZ-797228001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200345DOTZ-797228001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200345DOTZ-797228001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200345DOTZ-797228001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v393-std",
        "name": "Standard",
        "sku": "SA-393-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mosque Design Table Decoration Art",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A black mosque and crescent silhouette table decoration for Ramadan and Eid home styling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-394",
    "name": "Lantern Design Table Decoration Art",
    "slug": "lantern-design-table-decoration-art",
    "category": "home-decor",
    "categoryName": "Home Decor",
    "shortDescription": "A lantern and crescent silhouette table decoration that adds a festive Ramadan touch to any surface.",
    "description": "A lantern and crescent silhouette table decoration that adds a festive Ramadan touch to any surface. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 878,
    "compareAtPrice": 1478,
    "cogs": 578,
    "sku": "SA-394",
    "images": [
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200344DOTZ-797226001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200344DOTZ-797226001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200344DOTZ-797226001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200344DOTZ-797226001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200344DOTZ-797226001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3598-275-MZ3598200344DOTZ-797226001-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v394-std",
        "name": "Standard",
        "sku": "SA-394-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Lantern Design Table Decoration Art",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A lantern and crescent silhouette table decoration that adds a festive Ramadan touch to any surface.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-395",
    "name": "Alloy 360° Rotating Foldable Phone and Tablet Stand K81",
    "slug": "alloy-360-rotating-foldable-phone-and-tablet-stand-k81",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A foldable alloy stand that rotates 360 degrees to hold a phone or tablet at a comfortable viewing angle.",
    "description": "A foldable alloy stand that rotates 360 degrees to hold a phone or tablet at a comfortable viewing angle. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 928,
    "compareAtPrice": 1528,
    "cogs": 628,
    "sku": "SA-395",
    "images": [
      "https://static.markaz.app/pakistan/products/3902-93-MZ3902200016AXDL-793794001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3902-93-MZ3902200016AXDL-793794001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3902-93-MZ3902200016AXDL-793794001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3902-93-MZ3902200016AXDL-793794001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3902-93-MZ3902200016AXDL-793794001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3902-93-MZ3902200016AXDL-793794001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v395-std",
        "name": "Standard",
        "sku": "SA-395-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Alloy 360° Rotating Foldable Phone and Tablet Stand K81",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A foldable alloy stand that rotates 360 degrees to hold a phone or tablet at a comfortable viewing angle.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-396",
    "name": "USB-C Female to Lightning Male Adapter",
    "slug": "usb-c-female-to-lightning-male-adapter",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A compact adapter that converts a USB-C cable connection for use with Lightning devices.",
    "description": "A compact adapter that converts a USB-C cable connection for use with Lightning devices. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 878,
    "compareAtPrice": 1478,
    "cogs": 578,
    "sku": "SA-396",
    "images": [
      "https://static.markaz.app/pakistan/products/3384-90-MZ3384200030ZFTHBYTU-790041001-product-1.webp",
      "https://static.markaz.app/pakistan/products/3384-90-MZ3384200030ZFTHBYTU-790041001-product-2.webp",
      "https://static.markaz.app/pakistan/products/3384-90-MZ3384200030ZFTHBYTU-790041001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3384-90-MZ3384200030ZFTHBYTU-790041001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3384-90-MZ3384200030ZFTHBYTU-790041001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3384-90-MZ3384200030ZFTHBYTU-790041001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v396-std",
        "name": "Standard",
        "sku": "SA-396-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB-C Female to Lightning Male Adapter",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A compact adapter that converts a USB-C cable connection for use with Lightning devices.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-397",
    "name": "Digital Tally Counter Blue Adjustable Finger Ring 5 Digit",
    "slug": "digital-tally-counter-blue-adjustable-finger-ring-5-digit",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A blue five-digit finger-ring digital counter for tasbeeh, counting, and everyday tally tasks.",
    "description": "A blue five-digit finger-ring digital counter for tasbeeh, counting, and everyday tally tasks. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 858,
    "compareAtPrice": 1458,
    "cogs": 558,
    "sku": "SA-397",
    "images": [
      "https://static.markaz.app/pakistan/products/221-35504-194416-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/221-35504-194416-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/221-35504-194416-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/221-35504-194416-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/221-35504-194416-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/221-35504-194416-product-3.jpeg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v397-std",
        "name": "Standard",
        "sku": "SA-397-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Digital Tally Counter Blue Adjustable Finger Ring 5 Digit",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A blue five-digit finger-ring digital counter for tasbeeh, counting, and everyday tally tasks.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-398",
    "name": "2Pcs AA 1.2V 1000mAh Rechargeable Batteries Cell for Toys",
    "slug": "2pcs-aa-1-2v-1000mah-rechargeable-batteries-cell-for-toys",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A two-pack of rechargeable AA batteries for remotes, toys, clocks, and other home devices.",
    "description": "A two-pack of rechargeable AA batteries for remotes, toys, clocks, and other home devices. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 897,
    "compareAtPrice": 1497,
    "cogs": 597,
    "sku": "SA-398",
    "images": [
      "https://static.markaz.app/pakistan/products/2009-197-MZ2009200035RAOE-796148001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2009-197-MZ2009200035RAOE-796148001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2009-197-MZ2009200035RAOE-796148001-product-1.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2009-197-MZ2009200035RAOE-796148001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2009-197-MZ2009200035RAOE-796148001-product-1.webp#sa-view-4",
      "https://static.markaz.app/pakistan/products/2009-197-MZ2009200035RAOE-796148001-product-1.webp#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v398-std",
        "name": "Standard",
        "sku": "SA-398-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 2Pcs AA 1.2V 1000mAh Rechargeable Batteries Cell for Toys",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A two-pack of rechargeable AA batteries for remotes, toys, clocks, and other home devices.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-399",
    "name": "4-in-1 Fast Charging Cable 65W",
    "slug": "4-in-1-fast-charging-cable-65w",
    "category": "smart-home",
    "categoryName": "Smart Home",
    "shortDescription": "A versatile 65W four-in-one fast charging cable for charging multiple device types with one lead.",
    "description": "A versatile 65W four-in-one fast charging cable for charging multiple device types with one lead. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 868,
    "compareAtPrice": 1468,
    "cogs": 568,
    "sku": "SA-399",
    "images": [
      "https://static.markaz.app/pakistan/products/2997-90-758553-product-1.webp",
      "https://static.markaz.app/pakistan/products/2997-90-758553-product-2.webp",
      "https://static.markaz.app/pakistan/products/2997-90-758553-product-3.webp",
      "https://static.markaz.app/pakistan/products/2997-90-758553-product-4.webp",
      "https://static.markaz.app/pakistan/products/2997-90-758553-product-5.webp",
      "https://static.markaz.app/pakistan/products/2997-90-758553-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v399-std",
        "name": "Standard",
        "sku": "SA-399-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 4-in-1 Fast Charging Cable 65W",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A versatile 65W four-in-one fast charging cable for charging multiple device types with one lead.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-400",
    "name": "Over-the-Door Scarf Hanger with Scrollwork Design",
    "slug": "over-the-door-scarf-hanger-with-scrollwork-design",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "An over-the-door scrollwork hanger that keeps scarves and accessories tidy without drilling.",
    "description": "An over-the-door scrollwork hanger that keeps scarves and accessories tidy without drilling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 988,
    "compareAtPrice": 1588,
    "cogs": 688,
    "sku": "SA-400",
    "images": [
      "https://static.markaz.app/pakistan/products/271-20476-114521-product-1.jpg",
      "https://static.markaz.app/pakistan/products/271-20476-114521-product-2.jpg",
      "https://static.markaz.app/pakistan/products/271-20476-114521-product-3.jpg",
      "https://static.markaz.app/pakistan/products/271-20476-114521-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/271-20476-114521-product-2.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/271-20476-114521-product-3.jpg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v400-std",
        "name": "Standard",
        "sku": "SA-400-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Over-the-Door Scarf Hanger with Scrollwork Design",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An over-the-door scrollwork hanger that keeps scarves and accessories tidy without drilling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-401",
    "name": "Plastic Baby Socks and Small Clothes Drying Hanger",
    "slug": "plastic-baby-socks-and-small-clothes-drying-hanger",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A multi-clip plastic hanger for drying baby socks and small clothes in one place.",
    "description": "A multi-clip plastic hanger for drying baby socks and small clothes in one place. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-401",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200186GNHD-797929001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200186GNHD-797929001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200186GNHD-797929001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200186GNHD-797929001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200186GNHD-797929001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5197-377-MZ5197200186GNHD-797929001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v401-std",
        "name": "Standard",
        "sku": "SA-401-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Plastic Baby Socks and Small Clothes Drying Hanger",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A multi-clip plastic hanger for drying baby socks and small clothes in one place.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-402",
    "name": "Metal Helmet Holder Wall Mounted Heavy Helmet Organizer",
    "slug": "metal-helmet-holder-wall-mounted-heavy-helmet-organizer",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A heavy-duty wall-mounted metal holder that stores a helmet neatly off the floor.",
    "description": "A heavy-duty wall-mounted metal holder that stores a helmet neatly off the floor. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-402",
    "images": [
      "https://static.markaz.app/pakistan/products/1675-192-MZ1675200216BTHE-762806001-product-1.webp",
      "https://static.markaz.app/pakistan/products/1675-192-MZ1675200216BTHE-762806001-product-2.webp",
      "https://static.markaz.app/pakistan/products/1675-192-MZ1675200216BTHE-762806001-product-3.webp",
      "https://static.markaz.app/pakistan/products/1675-192-MZ1675200216BTHE-762806001-product-4.webp",
      "https://static.markaz.app/pakistan/products/1675-192-MZ1675200216BTHE-762806001-product-5.webp",
      "https://static.markaz.app/pakistan/products/1675-192-MZ1675200216BTHE-762806001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v402-std",
        "name": "Standard",
        "sku": "SA-402-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Metal Helmet Holder Wall Mounted Heavy Helmet Organizer",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A heavy-duty wall-mounted metal holder that stores a helmet neatly off the floor.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-403",
    "name": "Small portable jewelry organizer case",
    "slug": "small-portable-jewelry-organizer-case",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A small portable case with compartments for keeping jewelry organized at home or while traveling.",
    "description": "A small portable case with compartments for keeping jewelry organized at home or while traveling. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-403",
    "images": [
      "https://static.markaz.app/pakistan/products/5144-403-MZ5144200016AN-798517001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5144-403-MZ5144200016AN-798517001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5144-403-MZ5144200016AN-798517001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5144-403-MZ5144200016AN-798517001-product-4.webp",
      "https://static.markaz.app/pakistan/products/5144-403-MZ5144200016AN-798517001-product-5.webp",
      "https://static.markaz.app/pakistan/products/5144-403-MZ5144200016AN-798517001-product-1.webp#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v403-std",
        "name": "Standard",
        "sku": "SA-403-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Small portable jewelry organizer case",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A small portable case with compartments for keeping jewelry organized at home or while traveling.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-404",
    "name": "Adjustable Non-Slip Drawer Mat Liner",
    "slug": "adjustable-non-slip-drawer-mat-liner",
    "category": "storage-organizers",
    "categoryName": "Storage & Organizers",
    "shortDescription": "A cut-to-fit non-slip liner that keeps drawer contents from sliding around.",
    "description": "A cut-to-fit non-slip liner that keeps drawer contents from sliding around. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 960,
    "compareAtPrice": 1560,
    "cogs": 660,
    "sku": "SA-404",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200115GNHD-797831001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200115GNHD-797831001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200115GNHD-797831001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200115GNHD-797831001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200115GNHD-797831001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200115GNHD-797831001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v404-std",
        "name": "Standard",
        "sku": "SA-404-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Adjustable Non-Slip Drawer Mat Liner",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A cut-to-fit non-slip liner that keeps drawer contents from sliding around.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-405",
    "name": "Egg Shell Opener Egg Separator for Raw Eggs",
    "slug": "egg-shell-opener-egg-separator-for-raw-eggs",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A manual gadget that cracks eggs cleanly and helps separate them.",
    "description": "A manual gadget that cracks eggs cleanly and helps separate them. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 798,
    "compareAtPrice": 1398,
    "cogs": 498,
    "sku": "SA-405",
    "images": [
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200006NREEAL-798217001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200006NREEAL-798217001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200006NREEAL-798217001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200006NREEAL-798217001-product-4.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200006NREEAL-798217001-product-5.webp",
      "https://static.markaz.app/pakistan/products/2712-47-MZ2712200006NREEAL-798217001-product-6.webp"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v405-std",
        "name": "Standard",
        "sku": "SA-405-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Egg Shell Opener Egg Separator for Raw Eggs",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A manual gadget that cracks eggs cleanly and helps separate them.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-406",
    "name": "Orange Snap Button Machine ABS Plastic DIY Tool",
    "slug": "orange-snap-button-machine-abs-plastic-diy-tool",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A hand press tool for attaching snap buttons to fabric at home.",
    "description": "A hand press tool for attaching snap buttons to fabric at home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 843,
    "compareAtPrice": 1443,
    "cogs": 543,
    "sku": "SA-406",
    "images": [
      "https://static.markaz.app/pakistan/products/511-46-645270-product-1.webp",
      "https://static.markaz.app/pakistan/products/511-46-645270-product-2.webp",
      "https://static.markaz.app/pakistan/products/511-46-645270-product-3.webp",
      "https://static.markaz.app/pakistan/products/511-46-645270-product-4.webp",
      "https://static.markaz.app/pakistan/products/511-46-645270-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/511-46-645270-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v406-std",
        "name": "Standard",
        "sku": "SA-406-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Orange Snap Button Machine ABS Plastic DIY Tool",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A hand press tool for attaching snap buttons to fabric at home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-407",
    "name": "Electric stove Element 1500 W Pack Of 2",
    "slug": "electric-stove-element-1500-w-pack-of-2",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A pack of two electric stove heating elements for repairing or replacing a worn-out cooker element.",
    "description": "A pack of two electric stove heating elements for repairing or replacing a worn-out cooker element. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-407",
    "images": [
      "https://static.markaz.app/pakistan/products/3273-47-MZ3273200011ALHNSE-763494001-product-3.webp",
      "https://static.markaz.app/pakistan/products/3273-47-MZ3273200011ALHNSE-763494001-product-4.webp",
      "https://static.markaz.app/pakistan/products/3273-47-MZ3273200011ALHNSE-763494001-product-3.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/3273-47-MZ3273200011ALHNSE-763494001-product-4.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/3273-47-MZ3273200011ALHNSE-763494001-product-3.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/3273-47-MZ3273200011ALHNSE-763494001-product-4.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v407-std",
        "name": "Standard",
        "sku": "SA-407-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Electric stove Element 1500 W Pack Of 2",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A pack of two electric stove heating elements for repairing or replacing a worn-out cooker element.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-408",
    "name": "Water Pressure Nozzle Black Gold ABS 3 Spray",
    "slug": "water-pressure-nozzle-black-gold-abs-3-spray",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A three-mode water pressure nozzle for stronger, adjustable cleaning spray at home.",
    "description": "A three-mode water pressure nozzle for stronger, adjustable cleaning spray at home. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 937,
    "compareAtPrice": 1537,
    "cogs": 637,
    "sku": "SA-408",
    "images": [
      "https://static.markaz.app/pakistan/products/1472-46-589754-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1472-46-589754-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1472-46-589754-product-3.webp",
      "https://static.markaz.app/pakistan/products/1472-46-589754-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1472-46-589754-product-5.jpeg",
      "https://static.markaz.app/pakistan/products/1472-46-589754-product-1.jpeg#sa-view-1"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v408-std",
        "name": "Standard",
        "sku": "SA-408-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Water Pressure Nozzle Black Gold ABS 3 Spray",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A three-mode water pressure nozzle for stronger, adjustable cleaning spray at home.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-409",
    "name": "Premium Silver Ceiling Fan Cover for Home & Office",
    "slug": "premium-silver-ceiling-fan-cover-for-home-office",
    "category": "appliances",
    "categoryName": "Appliances",
    "shortDescription": "A silver protective cover that keeps a ceiling fan clean and dust-free when it is not in use.",
    "description": "A silver protective cover that keeps a ceiling fan clean and dust-free when it is not in use. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-409",
    "images": [
      "https://static.markaz.app/pakistan/products/360-99-449958-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/360-99-449958-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/360-99-449958-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/360-99-449958-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/360-99-449958-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/360-99-449958-product-2.jpeg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v409-std",
        "name": "Standard",
        "sku": "SA-409-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Silver Ceiling Fan Cover for Home & Office",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A silver protective cover that keeps a ceiling fan clean and dust-free when it is not in use.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-410",
    "name": "Mini LED Bike Indicators Red Aluminum High Brightness",
    "slug": "mini-led-bike-indicators-red-aluminum-high-brightness",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Compact red aluminum LED indicators with high brightness for bikes.",
    "description": "Compact red aluminum LED indicators with high brightness for bikes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 818,
    "compareAtPrice": 1418,
    "cogs": 518,
    "sku": "SA-410",
    "images": [
      "https://static.markaz.app/pakistan/products/532-36802-201882-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/532-36802-201882-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/532-36802-201882-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/532-36802-201882-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/532-36802-201882-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/532-36802-201882-product-3.jpeg#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v410-std",
        "name": "Standard",
        "sku": "SA-410-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Mini LED Bike Indicators Red Aluminum High Brightness",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Compact red aluminum LED indicators with high brightness for bikes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-411",
    "name": "USB Light For Laptop",
    "slug": "usb-light-for-laptop",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "A plug-in USB light that brightens a laptop keyboard or desk.",
    "description": "A plug-in USB light that brightens a laptop keyboard or desk. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 867,
    "compareAtPrice": 1467,
    "cogs": 567,
    "sku": "SA-411",
    "images": [
      "https://static.markaz.app/pakistan/products/2674-116-756913-product-1.webp",
      "https://static.markaz.app/pakistan/products/2674-116-756913-product-2.webp",
      "https://static.markaz.app/pakistan/products/2674-116-756913-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2674-116-756913-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2674-116-756913-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/2674-116-756913-product-2.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v411-std",
        "name": "Standard",
        "sku": "SA-411-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x USB Light For Laptop",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A plug-in USB light that brightens a laptop keyboard or desk.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-412",
    "name": "T10 2 pcs RGB Four Color LED Parking Bulb for Car and Bikes",
    "slug": "t10-2-pcs-rgb-four-color-led-parking-bulb-for-car-and-bikes",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Color-changing LED parking bulbs for cars and bikes.",
    "description": "Color-changing LED parking bulbs for cars and bikes. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 967,
    "compareAtPrice": 1567,
    "cogs": 667,
    "sku": "SA-412",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200282SEHB-781196001-product-1.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200282SEHB-781196001-product-4.webp",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200282SEHB-781196001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200282SEHB-781196001-product-4.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200282SEHB-781196001-product-1.webp#sa-view-3",
      "https://static.markaz.app/pakistan/products/1155-192-MZ1155200282SEHB-781196001-product-4.webp#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v412-std",
        "name": "Standard",
        "sku": "SA-412-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x T10 2 pcs RGB Four Color LED Parking Bulb for Car and Bikes",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Color-changing LED parking bulbs for cars and bikes.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-413",
    "name": "Premium Golden LED Bike Indicators for Pakistani Riders",
    "slug": "premium-golden-led-bike-indicators-for-pakistani-riders",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Golden-finish LED turn indicators for motorcycles.",
    "description": "Golden-finish LED turn indicators for motorcycles. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 968,
    "compareAtPrice": 1568,
    "cogs": 668,
    "sku": "SA-413",
    "images": [
      "https://static.markaz.app/pakistan/products/532-36802-201881-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/532-36802-201881-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/532-36802-201881-product-1.jpeg#sa-view-1",
      "https://static.markaz.app/pakistan/products/532-36802-201881-product-2.jpeg#sa-view-2",
      "https://static.markaz.app/pakistan/products/532-36802-201881-product-1.jpeg#sa-view-3",
      "https://static.markaz.app/pakistan/products/532-36802-201881-product-2.jpeg#sa-view-4"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v413-std",
        "name": "Standard",
        "sku": "SA-413-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Premium Golden LED Bike Indicators for Pakistani Riders",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Golden-finish LED turn indicators for motorcycles.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-414",
    "name": "Multicolor LED Bike Lights with Battery",
    "slug": "multicolor-led-bike-lights-with-battery",
    "category": "lighting",
    "categoryName": "Lighting",
    "shortDescription": "Battery-powered multicolor LED wheel lights that add visibility and color to a bike at night.",
    "description": "Battery-powered multicolor LED wheel lights that add visibility and color to a bike at night. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 938,
    "compareAtPrice": 1538,
    "cogs": 638,
    "sku": "SA-414",
    "images": [
      "https://static.markaz.app/pakistan/products/1155-192-391068-product-1.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391068-product-2.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391068-product-3.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391068-product-4.jpg",
      "https://static.markaz.app/pakistan/products/1155-192-391068-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/1155-192-391068-product-2.jpg#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v414-std",
        "name": "Standard",
        "sku": "SA-414-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Multicolor LED Bike Lights with Battery",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Battery-powered multicolor LED wheel lights that add visibility and color to a bike at night.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-415",
    "name": "Modern Quartz Wall Stickers Black Gold 24Pcs Waterproof",
    "slug": "modern-quartz-wall-stickers-black-gold-24pcs-waterproof",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "Waterproof black-and-gold quartz-style wall stickers for giving bathroom walls a quick decorative update.",
    "description": "Waterproof black-and-gold quartz-style wall stickers for giving bathroom walls a quick decorative update. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 867,
    "compareAtPrice": 1467,
    "cogs": 567,
    "sku": "SA-415",
    "images": [
      "https://static.markaz.app/pakistan/products/1361-275-482635-product-1.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-482635-product-2.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-482635-product-3.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-482635-product-4.jpeg",
      "https://static.markaz.app/pakistan/products/1361-275-482635-product-5.png",
      "https://static.markaz.app/pakistan/products/1361-275-482635-product-6.png"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v415-std",
        "name": "Standard",
        "sku": "SA-415-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Modern Quartz Wall Stickers Black Gold 24Pcs Waterproof",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "Waterproof black-and-gold quartz-style wall stickers for giving bathroom walls a quick decorative update.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-416",
    "name": "Silicone Soft Bath Brush with Dispenser",
    "slug": "silicone-soft-bath-brush-with-dispenser",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A soft silicone bath brush with a built-in dispenser for gentle, convenient body washing.",
    "description": "A soft silicone bath brush with a built-in dispenser for gentle, convenient body washing. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 898,
    "compareAtPrice": 1498,
    "cogs": 598,
    "sku": "SA-416",
    "images": [
      "https://static.markaz.app/pakistan/products/2712-50-MZ2712200008NREEAL-798609001-product-1.webp",
      "https://static.markaz.app/pakistan/products/2712-50-MZ2712200008NREEAL-798609001-product-2.webp",
      "https://static.markaz.app/pakistan/products/2712-50-MZ2712200008NREEAL-798609001-product-3.webp",
      "https://static.markaz.app/pakistan/products/2712-50-MZ2712200008NREEAL-798609001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/2712-50-MZ2712200008NREEAL-798609001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/2712-50-MZ2712200008NREEAL-798609001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v416-std",
        "name": "Standard",
        "sku": "SA-416-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Soft Bath Brush with Dispenser",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A soft silicone bath brush with a built-in dispenser for gentle, convenient body washing.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-417",
    "name": "40 x 60 cm Super-Absorbent Red Floor Mat",
    "slug": "40-x-60-cm-super-absorbent-red-floor-mat",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A super-absorbent red floor mat sized for placing beside a bath or shower.",
    "description": "A super-absorbent red floor mat sized for placing beside a bath or shower. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-417",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200054GNHD-797746001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200054GNHD-797746001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200054GNHD-797746001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200054GNHD-797746001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200054GNHD-797746001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200054GNHD-797746001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v417-std",
        "name": "Standard",
        "sku": "SA-417-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x 40 x 60 cm Super-Absorbent Red Floor Mat",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A super-absorbent red floor mat sized for placing beside a bath or shower.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-418",
    "name": "Diamond Colourful Trash Can Dustbin",
    "slug": "diamond-colourful-trash-can-dustbin",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A colorful diamond-pattern dustbin that adds a bright touch to a bathroom corner.",
    "description": "A colorful diamond-pattern dustbin that adds a bright touch to a bathroom corner. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 948,
    "compareAtPrice": 1548,
    "cogs": 648,
    "sku": "SA-418",
    "images": [
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200082GNHD-797784001-product-1.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200082GNHD-797784001-product-2.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200082GNHD-797784001-product-3.webp",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200082GNHD-797784001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200082GNHD-797784001-product-2.webp#sa-view-2",
      "https://static.markaz.app/pakistan/products/5197-46-MZ5197200082GNHD-797784001-product-3.webp#sa-view-3"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v418-std",
        "name": "Standard",
        "sku": "SA-418-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Diamond Colourful Trash Can Dustbin",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A colorful diamond-pattern dustbin that adds a bright touch to a bathroom corner.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-419",
    "name": "Silicone Scalp Massager Shampoo Brush – Hair Scalp Scrubber",
    "slug": "silicone-scalp-massager-shampoo-brush-hair-scalp-scrubber",
    "category": "bathroom",
    "categoryName": "Bathroom",
    "shortDescription": "A silicone scalp brush for massaging shampoo through hair during a shower.",
    "description": "A silicone scalp brush for massaging shampoo through hair during a shower. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 877,
    "compareAtPrice": 1477,
    "cogs": 577,
    "sku": "SA-419",
    "images": [
      "https://static.markaz.app/pakistan/products/4898-55-MZ4898200003GNSE-798732001-product-1.webp",
      "https://static.markaz.app/pakistan/products/4898-55-MZ4898200003GNSE-798732001-product-2.webp",
      "https://static.markaz.app/pakistan/products/4898-55-MZ4898200003GNSE-798732001-product-3.webp",
      "https://static.markaz.app/pakistan/products/4898-55-MZ4898200003GNSE-798732001-product-4.webp",
      "https://static.markaz.app/pakistan/products/4898-55-MZ4898200003GNSE-798732001-product-1.webp#sa-view-1",
      "https://static.markaz.app/pakistan/products/4898-55-MZ4898200003GNSE-798732001-product-2.webp#sa-view-2"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v419-std",
        "name": "Standard",
        "sku": "SA-419-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Silicone Scalp Massager Shampoo Brush – Hair Scalp Scrubber",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A silicone scalp brush for massaging shampoo through hair during a shower.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-420",
    "name": "A5 Flexible Paper Notebook for Students & Professionals",
    "slug": "a5-flexible-paper-notebook-for-students-professionals",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A flexible A5 paper notebook suited to class notes, meetings, and daily planning.",
    "description": "A flexible A5 paper notebook suited to class notes, meetings, and daily planning. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 972,
    "compareAtPrice": 1572,
    "cogs": 672,
    "sku": "SA-420",
    "images": [
      "https://static.markaz.app/pakistan/products/605-315-407853-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-315-407853-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-315-407853-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-315-407853-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-315-407853-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-315-407853-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v420-std",
        "name": "Standard",
        "sku": "SA-420-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x A5 Flexible Paper Notebook for Students & Professionals",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A flexible A5 paper notebook suited to class notes, meetings, and daily planning.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-421",
    "name": "Pollyanna by Eleanor H. Porter A5 Classic Novel",
    "slug": "pollyanna-by-eleanor-h-porter-a5-classic-novel",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "An A5 edition of the classic novel Pollyanna for a desk or reading shelf.",
    "description": "An A5 edition of the classic novel Pollyanna for a desk or reading shelf. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 972,
    "compareAtPrice": 1572,
    "cogs": 672,
    "sku": "SA-421",
    "images": [
      "https://static.markaz.app/pakistan/products/605-315-404545-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-315-404545-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-315-404545-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-315-404545-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-315-404545-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-315-404545-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v421-std",
        "name": "Standard",
        "sku": "SA-421-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Pollyanna by Eleanor H. Porter A5 Classic Novel",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An A5 edition of the classic novel Pollyanna for a desk or reading shelf.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-422",
    "name": "Steal Like An Artist Book A5 Premium Quality",
    "slug": "steal-like-an-artist-book-a5-premium-quality",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A premium-quality A5 book about creativity and finding inspiration for original work.",
    "description": "A premium-quality A5 book about creativity and finding inspiration for original work. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 871,
    "compareAtPrice": 1471,
    "cogs": 571,
    "sku": "SA-422",
    "images": [
      "https://static.markaz.app/pakistan/products/605-318-407919-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-318-407919-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-318-407919-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-318-407919-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-318-407919-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-318-407919-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v422-std",
        "name": "Standard",
        "sku": "SA-422-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Steal Like An Artist Book A5 Premium Quality",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A premium-quality A5 book about creativity and finding inspiration for original work.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-423",
    "name": "The Silent Patient by Alex Michaelides",
    "slug": "the-silent-patient-by-alex-michaelides",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "A psychological thriller novel about a painter who stops speaking after a shocking crime.",
    "description": "A psychological thriller novel about a painter who stops speaking after a shocking crime. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 871,
    "compareAtPrice": 1471,
    "cogs": 571,
    "sku": "SA-423",
    "images": [
      "https://static.markaz.app/pakistan/products/605-315-280857-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-315-280857-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-315-280857-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-315-280857-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-315-280857-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-315-280857-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v423-std",
        "name": "Standard",
        "sku": "SA-423-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x The Silent Patient by Alex Michaelides",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "A psychological thriller novel about a painter who stops speaking after a shocking crime.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
  },
  {
    "id": "prod-424",
    "name": "Bonnie Garmus Lessons In Chemistry A5 Paperback Novel",
    "slug": "bonnie-garmus-lessons-in-chemistry-a5-paperback-novel",
    "category": "office-gadgets",
    "categoryName": "Office Gadgets",
    "shortDescription": "An A5 paperback of the popular novel about a chemist who becomes a television cooking host.",
    "description": "An A5 paperback of the popular novel about a chemist who becomes a television cooking host. Cash on Delivery all over Pakistan, 3-5 working days delivery and 7-day easy return.",
    "price": 972,
    "compareAtPrice": 1572,
    "cogs": 672,
    "sku": "SA-424",
    "images": [
      "https://static.markaz.app/pakistan/products/605-315-404451-product-1.jpg",
      "https://static.markaz.app/pakistan/products/605-315-404451-product-1.jpg#sa-view-1",
      "https://static.markaz.app/pakistan/products/605-315-404451-product-1.jpg#sa-view-2",
      "https://static.markaz.app/pakistan/products/605-315-404451-product-1.jpg#sa-view-3",
      "https://static.markaz.app/pakistan/products/605-315-404451-product-1.jpg#sa-view-4",
      "https://static.markaz.app/pakistan/products/605-315-404451-product-1.jpg#sa-view-5"
    ],
    "stock": 50,
    "lowStockThreshold": 5,
    "variants": [
      {
        "id": "v424-std",
        "name": "Standard",
        "sku": "SA-424-STD",
        "stock": 50
      }
    ],
    "rating": 0,
    "reviewCount": 0,
    "isNewArrival": true,
    "isPublished": true,
    "supplierName": "Markaz",
    "specifications": {
      "Package Includes": "1 x Bonnie Garmus Lessons In Chemistry A5 Paperback Novel",
      "Delivery": "3-5 working days, Cash on Delivery",
      "Returns": "7-day easy return"
    },
    "features": [
      "An A5 paperback of the popular novel about a chemist who becomes a television cooking host.",
      "Cash on Delivery all over Pakistan",
      "Free delivery",
      "7-day easy return"
    ],
    "createdAt": "2027-01-02T00:00:00Z",
    "updatedAt": "2027-01-02T00:00:00Z"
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
