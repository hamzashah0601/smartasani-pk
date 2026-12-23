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
    productCount: 4,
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
    productCount: 3,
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
    productCount: 2,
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
    productCount: 2,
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
    productCount: 1,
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
    productCount: 1,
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
    productCount: 4,
    displayOrder: 9,
    isPublished: true,
    iconName: 'Tag'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Mini Rechargeable Garlic & Vegetable Chopper',
    slug: 'mini-rechargeable-garlic-vegetable-chopper',
    category: 'kitchen-gadgets',
    categoryName: 'Kitchen Gadgets',
    shortDescription: 'Wireless USB-rechargeable food processor with 3 stainless steel blades. Chops garlic, onions, chilies, and ginger in 5 seconds.',
    description: 'Say goodbye to teary eyes and smelly hands! The SmartAsani Mini Rechargeable Garlic & Vegetable Chopper is engineered for busy Pakistani households. Equipped with a high-torque 30W motor, three ultra-sharp 304 food-grade stainless steel blades, and a 250ml BPA-free container. Simply press the top button for instantaneous blitzing of garlic cloves, ginger, green chilies, nuts, and small vegetables. Charge with any standard Type-C mobile charger.',
    price: 1399,
    compareAtPrice: 2499,
    cogs: 650,
    sku: 'SA-CHO-01',
    images: [
      '/images/product_garlic_chopper_1793262566927.jpg',
      '/images/banner_kitchen_gadgets_1793262565087.jpg'
    ],
    stock: 142,
    lowStockThreshold: 15,
    variants: [
      { id: 'v1-mint', name: 'Mint Green (250ml)', sku: 'SA-CHO-01-MNT', stock: 82 },
      { id: 'v1-white', name: 'Pearl White (250ml)', sku: 'SA-CHO-01-WHT', stock: 60 }
    ],
    rating: 4.9,
    reviewCount: 128,
    isBestSeller: true,
    isNewArrival: false,
    isPublished: true,
    supplierName: 'SmartKitchen Wholesale Lahore',
    weightGrams: 320,
    dimensions: '9cm x 9cm x 13cm',
    specifications: {
      'Battery Capacity': '1200mAh Lithium-ion (Type-C Rechargeable)',
      'Blade Material': 'Food Grade 304 Stainless Steel',
      'Container Capacity': '250ml BPA Free Plastic',
      'Rated Power': '30W High-Speed Motor',
      'Warranty': '7-Day Replacement Policy'
    },
    features: [
      'Chops garlic, ginger, & chili in under 5 seconds',
      'Completely cordless and rechargeable via standard USB-C',
      'One-touch pulse operation with safety magnetic auto-stop',
      'Waterproof cup and detachable blades for effortless rinsing'
    ],
    createdAt: '2026-09-10T10:00:00Z',
    updatedAt: '2026-10-25T14:30:00Z'
  },
  {
    id: 'prod-2',
    name: 'Wireless Motion Sensor LED Light Bar',
    slug: 'wireless-motion-sensor-led-light-bar',
    category: 'smart-home',
    categoryName: 'Smart Home',
    shortDescription: 'Ultra-thin magnetic LED light bar with PIR infrared auto motion detection. Ideal for wardrobes, kitchen counters, and stairways.',
    description: 'Transform dark cupboards, kitchen backsplashes, hallways, and closets instantly without messy wires or electricians. SmartAsani Wireless Motion Sensor Light Bar features an ultra-responsive 120° PIR motion sensor that detects movement up to 3 meters away and automatically turns off after 20 seconds of no movement. Includes a built-in magnetic strip and double-sided adhesive tape for damage-free installation on any surface.',
    price: 1299,
    compareAtPrice: 2199,
    cogs: 550,
    sku: 'SA-LED-02',
    images: [
      '/images/product_motion_sensor_light_1793262566362.jpg',
      '/images/banner_home_decor_1793262567058.jpg'
    ],
    stock: 96,
    lowStockThreshold: 10,
    variants: [
      { id: 'v2-warm', name: 'Warm White Glow (3000K)', sku: 'SA-LED-02-WRM', stock: 54 },
      { id: 'v2-day', name: 'Cool Daylight (6000K)', sku: 'SA-LED-02-DAY', stock: 42 }
    ],
    rating: 4.8,
    reviewCount: 94,
    isBestSeller: true,
    isNewArrival: false,
    isPublished: true,
    supplierName: 'Karachi Lighting Hub',
    weightGrams: 180,
    dimensions: '20cm x 4cm x 1cm',
    specifications: {
      'Sensor Range': '120° Angle, 3-meter Detection Distance',
      'Battery': '800mAh Rechargeable (lasts 30-45 days in sensor mode)',
      'Mounting': 'Built-in Magnet + 3M Metal Adhesive Base',
      'Modes': 'Constant ON / Auto Motion Sensor / OFF',
      'Material': 'Anodized Aluminum + Optical Diffuser'
    },
    features: [
      'PIR sensor activates light only in darkness when movement is detected',
      'Strong built-in magnet snaps on & off for simple USB recharging',
      'Gentle diffused light prevents glare during midnight kitchen visits',
      'Sleek 9mm ultra-slim profile hides seamlessly under cabinetry'
    ],
    createdAt: '2026-09-15T11:00:00Z',
    updatedAt: '2026-10-24T18:00:00Z'
  },
  {
    id: 'prod-3',
    name: 'Multi-Functional Rotary Vegetable Cutter & Slicer',
    slug: 'multi-functional-vegetable-cutter-slicer',
    category: 'kitchen-gadgets',
    categoryName: 'Kitchen Gadgets',
    shortDescription: 'Heavy-duty drum rotary mandoline slicer with 3 interchangeable blades. Slices, shreds, and grates vegetables and cheese effortlessly.',
    description: 'Prepare salads, coleslaw, sliced onions, shredded carrots, and grated cheese 10x faster with zero risk of finger cuts. This manual drum slicer features powerful suction base stabilization that firmly locks onto your kitchen marble or granite countertop. Includes slicing drum, coarse shredder drum, and fine grinding drum crafted from rust-resistant stainless steel.',
    price: 1499,
    compareAtPrice: 2699,
    cogs: 700,
    sku: 'SA-SLC-03',
    images: [
      '/images/product_veggie_slicer_1793262584827.jpg',
      '/images/hero_smart_kitchen_1793262564487.jpg'
    ],
    stock: 74,
    lowStockThreshold: 12,
    variants: [
      { id: 'v3-mint', name: 'Pastel Mint Green', sku: 'SA-SLC-03-MNT', stock: 48 },
      { id: 'v3-red', name: 'Ruby Red', sku: 'SA-SLC-03-RED', stock: 26 }
    ],
    rating: 4.7,
    reviewCount: 76,
    isBestSeller: true,
    isNewArrival: false,
    isPublished: true,
    supplierName: 'SmartKitchen Wholesale Lahore',
    weightGrams: 650,
    dimensions: '26cm x 12cm x 24cm',
    specifications: {
      'Drum Blades': '3 Interchangeable 430 Stainless Steel Drums',
      'Base Mechanism': 'Heavy-Duty Vacuum Suction Lock',
      'Safety': 'Pusher tool keeps hands away from sharp blades',
      'Cleaning': 'Dishwasher safe and detachable components'
    },
    features: [
      'Cuts prep time from 20 minutes to 60 seconds',
      'Vacuum suction lock keeps the base completely immobile on counters',
      'Includes 3 drums: thin slice, coarse julienne, and fine grater',
      'Completely manual — no electricity or batteries required'
    ],
    createdAt: '2026-09-20T09:30:00Z',
    updatedAt: '2026-10-26T12:00:00Z'
  },
  {
    id: 'prod-4',
    name: 'Mini Portable Handheld 2-in-1 Bag Sealing Machine',
    slug: 'mini-portable-handheld-sealing-machine',
    category: 'appliances',
    categoryName: 'Appliances',
    shortDescription: 'Pocket-sized thermal heat bag sealer and cutter. Keeps snacks, chips, and dry spices airtight and crunchy.',
    description: 'Never let opened chips, biscuits, dry fruits, or cereal get soggy again! This ingenious 2-in-1 portable device features a rapid heating element on one side to airtight-seal plastic bags and a concealed razor cutter on the other side to open packages cleanly. Magnetic base allows it to stick conveniently to your refrigerator door.',
    price: 999,
    compareAtPrice: 1799,
    cogs: 400,
    sku: 'SA-SLR-04',
    images: [
      '/images/product_handheld_sealer_1793262585505.jpg',
      '/images/banner_kitchen_gadgets_1793262565087.jpg'
    ],
    stock: 160,
    lowStockThreshold: 20,
    variants: [
      { id: 'v4-white', name: 'Classic Pure White', sku: 'SA-SLR-04-WHT', stock: 100 },
      { id: 'v4-pink', name: 'Blush Pink', sku: 'SA-SLR-04-PNK', stock: 60 }
    ],
    rating: 4.8,
    reviewCount: 112,
    isBestSeller: false,
    isNewArrival: true,
    isPublished: true,
    supplierName: 'GadgetMart Rawalpindi',
    weightGrams: 90,
    dimensions: '10cm x 4cm x 3.5cm',
    specifications: {
      'Power Source': 'Type-C USB Rechargeable (400mAh battery)',
      'Heat-Up Time': 'Instant 1-2 seconds rapid seal',
      'Magnet': 'Back-mounted neodymium fridge magnet',
      'Functions': 'Thermal Heat Sealer + Sliding Package Cutter'
    },
    features: [
      'Reseals chip bags, cereal boxes, and frozen food in 2 seconds',
      'Airtight & moisture-proof seal stops food spoilage and pests',
      'Built-in safety lock prevents accidental heating in pockets or drawers',
      'Magnetic back sticks right onto your fridge for quick access'
    ],
    createdAt: '2026-10-01T14:00:00Z',
    updatedAt: '2026-10-27T16:00:00Z'
  },
  {
    id: 'prod-5',
    name: '360° Rotating Lazy Susan Spice & Pantry Organizer',
    slug: '360-rotating-spice-pantry-organizer',
    category: 'storage-organizers',
    categoryName: 'Storage & Organizers',
    shortDescription: 'Smooth ball-bearing turntable with non-skid TPR surface. Organizes spice bottles, oil cruets, and condiments in deep kitchen cabinets.',
    description: 'No more digging through the back of crammed cabinets! This high-grade rotating turntable turns deep pantry corners into organized, easily reachable storage with one gentle spin. Featuring high-rim edge barriers that prevent tall bottles from toppling over.',
    price: 1599,
    compareAtPrice: 2499,
    cogs: 750,
    sku: 'SA-ORG-05',
    images: [
      '/images/banner_kitchen_gadgets_1793262565087.jpg',
      '/images/hero_smart_kitchen_1793262564487.jpg'
    ],
    stock: 58,
    lowStockThreshold: 10,
    variants: [
      { id: 'v5-med', name: 'Standard 25cm (Single Tier)', sku: 'SA-ORG-05-STD', stock: 35 },
      { id: 'v5-lrg', name: 'Large 30cm (Single Tier)', sku: 'SA-ORG-05-LRG', stock: 23 }
    ],
    rating: 4.9,
    reviewCount: 62,
    isBestSeller: true,
    isNewArrival: false,
    isPublished: true,
    supplierName: 'HomeStyle Wholesale Lahore',
    weightGrams: 420,
    dimensions: '25cm x 25cm x 5cm',
    specifications: {
      'Rotation': '360° Stainless Steel Ball Bearings',
      'Material': 'BPA-Free High Impact Polystyrene + Non-Slip Ribbed Rubber',
      'Capacity': 'Holds up to 15kg load without wobbling'
    },
    features: [
      'Smooth silent 360-degree rotation brings back items to front',
      'Non-slip TPR textured liner prevents glass jars from sliding',
      'Raised outer lip keeps bottles upright during quick turns',
      'Easy wipe-clean surface resistant to oil and sauce drips'
    ],
    createdAt: '2026-09-25T08:00:00Z',
    updatedAt: '2026-10-22T10:00:00Z'
  },
  {
    id: 'prod-6',
    name: 'Smart Automatic Touchless Trash Can with Motion Sensor',
    slug: 'smart-automatic-touchless-trash-can-motion-sensor',
    category: 'smart-home',
    categoryName: 'Smart Home',
    shortDescription: '14-Liter waterproof smart infrared sensor dustbin. Opens automatically in 0.3 seconds when wave of hand is detected.',
    description: 'Maintain supreme kitchen hygiene without ever touching dirty trash lids. The SmartAsani Touchless Sensor Bin detects hand proximity up to 25cm and smoothly glides open silently, closing automatically after 5 seconds. Sealed odor-trapping lid keeps kitchen air fresh.',
    price: 3499,
    compareAtPrice: 5299,
    cogs: 1850,
    sku: 'SA-TRH-06',
    images: [
      '/images/banner_home_decor_1793262567058.jpg',
      '/images/hero_smart_kitchen_1793262564487.jpg'
    ],
    stock: 35,
    lowStockThreshold: 8,
    variants: [
      { id: 'v6-wht', name: 'Nordic White (14L)', sku: 'SA-TRH-06-WHT', stock: 20 },
      { id: 'v6-gry', name: 'Slate Gray (14L)', sku: 'SA-TRH-06-GRY', stock: 15 }
    ],
    rating: 4.8,
    reviewCount: 45,
    isBestSeller: false,
    isNewArrival: true,
    isPublished: true,
    supplierName: 'Karachi Smart Imports',
    weightGrams: 1100,
    dimensions: '23cm x 20cm x 30cm',
    specifications: {
      'Sensor Response': '0.3s Rapid Infrared Sensing + Tap Sensing',
      'Capacity': '14 Liters',
      'Waterproof': 'IPX5 Splash Resistant for bathrooms and kitchens',
      'Power': 'Dual Power: USB Rechargeable or 2x AA Batteries'
    },
    features: [
      'Touch-free opening prevents germ transmission while cooking',
      'Smart delay closing timer leaves lid open during vegetable peeling',
      'Built-in trash bag ring keeps bag neatly hidden inside',
      'Airtight silicone seal blocks unpleasant food odors completely'
    ],
    createdAt: '2026-10-05T13:00:00Z',
    updatedAt: '2026-10-28T11:00:00Z'
  },
  {
    id: 'prod-7',
    name: 'Waterproof Anti-Mold Kitchen Sink Tape & Caulk Strip',
    slug: 'waterproof-anti-mold-kitchen-sink-tape-caulk-strip',
    category: 'bathroom',
    categoryName: 'Bathroom',
    shortDescription: 'Self-adhesive flexible PVC sealing tape for kitchen sinks, stoves, and bathroom joints. Prevents black mold and water leaks.',
    description: 'Keep your kitchen sink and stove borders spotless, dry, and free from gross black mold. This 3.2-meter roll of waterproof PVC tape adheres firmly to tile, marble, stainless steel, and glass, creating a professional waterproof barrier with zero caulk mess.',
    price: 699,
    compareAtPrice: 1199,
    cogs: 240,
    sku: 'SA-TAP-07',
    images: [
      '/images/banner_kitchen_gadgets_1793262565087.jpg',
      '/images/product_motion_sensor_light_1793262566362.jpg'
    ],
    stock: 210,
    lowStockThreshold: 25,
    variants: [
      { id: 'v7-wht', name: 'Solid White (3.2m x 3.8cm)', sku: 'SA-TAP-07-WHT', stock: 120 },
      { id: 'v7-gry', name: 'Modern Gray (3.2m x 3.8cm)', sku: 'SA-TAP-07-GRY', stock: 90 }
    ],
    rating: 4.6,
    reviewCount: 88,
    isBestSeller: true,
    isNewArrival: false,
    isPublished: true,
    supplierName: 'GadgetMart Rawalpindi',
    weightGrams: 160,
    dimensions: '3.2 meters length x 3.8 cm width',
    specifications: {
      'Material': 'High-Grade Flexible Mold-Resistant PVC',
      'Adhesive': 'Strong Pressure-Sensitive Butyl Rubber',
      'Crease Line': 'Pre-shaped 90-degree bend crease for corners'
    },
    features: [
      'Stops water and oil seepage behind countertops and sinks',
      'Pre-formed crease makes folding neatly into 90-degree corners effortless',
      'Oil-proof surface wipes clean with a damp cloth',
      'Peel-and-stick installation with no special tools or messy caulk gun'
    ],
    createdAt: '2026-09-08T09:00:00Z',
    updatedAt: '2026-10-18T15:00:00Z'
  },
  {
    id: 'prod-8',
    name: 'Telescopic Kitchen Sink Rack & Sponge Caddy',
    slug: 'telescopic-kitchen-sink-rack-sponge-caddy',
    category: 'storage-organizers',
    categoryName: 'Storage & Organizers',
    shortDescription: 'Adjustable length sink organizer basket with hanging towel bar. Drains sponges, scrubbers, and brushes hygienically.',
    description: 'Custom-fit this expandable drainer caddy across any kitchen sink from 23cm to 45cm. Features hollow drainage slots that allow dish sponges to dry rapidly without bacterial odor, plus a convenient hanging bar for kitchen washcloths.',
    price: 899,
    compareAtPrice: 1499,
    cogs: 360,
    sku: 'SA-SNK-08',
    images: [
      '/images/banner_kitchen_gadgets_1793262565087.jpg',
      '/images/product_veggie_slicer_1793262584827.jpg'
    ],
    stock: 92,
    lowStockThreshold: 15,
    variants: [
      { id: 'v8-teal', name: 'Nordic Teal', sku: 'SA-SNK-08-TEL', stock: 52 },
      { id: 'v8-wht', name: 'Minimalist White', sku: 'SA-SNK-08-WHT', stock: 40 }
    ],
    rating: 4.7,
    reviewCount: 51,
    isBestSeller: false,
    isNewArrival: false,
    isPublished: true,
    supplierName: 'HomeStyle Wholesale Lahore',
    weightGrams: 240,
    dimensions: 'Expands from 23.5cm to 45cm',
    specifications: {
      'Adjustable Range': '23.5cm - 45cm Sink Widths',
      'Material': 'Durable High-Grade PP Plastic',
      'Drainage': 'Bottom Honeycomb Drainage Holes + Towel Drying Bar'
    },
    features: [
      'Telescopic sliding track expands to fit almost all sink sizes in Pakistan',
      'Hollow drainage grid ensures wet sponges never sit in dirty stagnant water',
      'Integrated towel rail keeps cleaning cloths dry and aerated',
      'Detachable design makes thorough sanitizing simple'
    ],
    createdAt: '2026-09-18T12:00:00Z',
    updatedAt: '2026-10-20T17:00:00Z'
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

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    productName: 'Mini Rechargeable Garlic & Vegetable Chopper',
    customerName: 'Sana Malik',
    rating: 5,
    comment: 'Zabardast product! 5 seconds me lehsun pyaz chop ho jata hai. Battery life is also very good. Highly recommended for daily cooking in Pakistan.',
    date: '2026-10-21',
    isVerifiedPurchase: true,
    city: 'Lahore'
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    productName: 'Mini Rechargeable Garlic & Vegetable Chopper',
    customerName: 'Tariq Mehmood',
    rating: 5,
    comment: 'Super convenient! Parcel arrived within 3 days via TCS in Rawalpindi. Cash on Delivery was smooth.',
    date: '2026-10-18',
    isVerifiedPurchase: true,
    city: 'Rawalpindi'
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    productName: 'Wireless Motion Sensor LED Light Bar',
    customerName: 'Maria Farooq',
    rating: 5,
    comment: 'Bought 3 of these for my wardrobe and under kitchen cabinets. The warm glow is gorgeous and sensor detects motion immediately.',
    date: '2026-10-23',
    isVerifiedPurchase: true,
    city: 'Karachi'
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    productName: 'Multi-Functional Rotary Vegetable Cutter & Slicer',
    customerName: 'Nadia Qasim',
    rating: 5,
    comment: 'Suction base locks firmly to marble counter. Sliced 1kg salad in 2 minutes for guests. Best kitchen investment!',
    date: '2026-10-25',
    isVerifiedPurchase: true,
    city: 'Islamabad'
  }
];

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
