import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPKR,
  calculateGrossProfit,
  calculateNetProfit,
  validatePakistaniPhone,
  validateDiscount,
  calculateCartTotals
} from './ecommerce';
import { CartItem, DiscountCode, Product } from '../types';

test('formatPKR correctly formats numbers with Rs. and commas', () => {
  assert.equal(formatPKR(1399), 'Rs. 1,399');
  assert.equal(formatPKR(0), 'Rs. 0');
  assert.equal(formatPKR(15000), 'Rs. 15,000');
});

test('calculateGrossProfit calculates revenue minus COGS accurately', () => {
  const revenue = 10000;
  const cogs = 4500;
  assert.equal(calculateGrossProfit(revenue, cogs), 5500);
});

test('calculateNetProfit subtracts expenses, shipping and payment fees', () => {
  const revenue = 10000;
  const cogs = 4000;
  const expenses = 1200;
  const shipping = 800;
  const paymentFees = 200;
  assert.equal(calculateNetProfit(revenue, cogs, expenses, shipping, paymentFees), 3800);
});

test('validatePakistaniPhone validates various mobile formats', () => {
  const valid1 = validatePakistaniPhone('03001234567');
  assert.equal(valid1.isValid, true);
  assert.equal(valid1.formatted, '0300-1234567');

  const valid2 = validatePakistaniPhone('+923129876543');
  assert.equal(valid2.isValid, true);
  assert.equal(valid2.formatted, '0312-9876543');

  const invalid = validatePakistaniPhone('0213456789'); // Karachi landline or invalid length
  assert.equal(invalid.isValid, false);
});

test('validateDiscount checks minimum order value and percentage calculation', () => {
  const promo: DiscountCode = {
    id: 'd1',
    code: 'SAVE10',
    type: 'percentage',
    value: 10,
    minOrderValue: 2000,
    isActive: true,
    usageCount: 0
  };

  const belowMin = validateDiscount(promo, 1500);
  assert.equal(belowMin.isValid, false);

  const aboveMin = validateDiscount(promo, 3000);
  assert.equal(aboveMin.isValid, true);
  assert.equal(aboveMin.discountAmount, 300); // 10% of 3000
});

test('calculateCartTotals defaults to 100% free shipping for all products and amounts', () => {
  const sampleProduct: Product = {
    id: 'p1',
    name: 'Mini Garlic Chopper',
    slug: 'mini-garlic-chopper',
    category: 'kitchen-gadgets',
    categoryName: 'Kitchen Gadgets',
    shortDescription: 'Quick chopper',
    description: 'Cordless chopper',
    price: 1399,
    compareAtPrice: 2499,
    cogs: 650,
    sku: 'SA-GC-01',
    images: ['/img1.jpg'],
    stock: 50,
    lowStockThreshold: 10,
    variants: [],
    rating: 4.8,
    reviewCount: 34,
    isPublished: true,
    specifications: {},
    features: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const items: CartItem[] = [
    {
      productId: 'p1',
      product: sampleProduct,
      unitPrice: 1399,
      quantity: 1
    }
  ];

  // Default parameters: Free shipping on all products (shippingCharges: 0)
  const resultDefault = calculateCartTotals(items);
  assert.equal(resultDefault.subtotal, 1399);
  assert.equal(resultDefault.shippingCharges, 0);
  assert.equal(resultDefault.total, 1399);

  // When explicit custom threshold and rate are passed, verify boundary logic
  const resultCustomBelow = calculateCartTotals(items, null, 2500, 199);
  assert.equal(resultCustomBelow.subtotal, 1399);
  assert.equal(resultCustomBelow.shippingCharges, 199);
  assert.equal(resultCustomBelow.total, 1598);

  // When subtotal meets custom threshold, free shipping applies
  const items2: CartItem[] = [
    {
      productId: 'p1',
      product: sampleProduct,
      unitPrice: 1399,
      quantity: 2
    }
  ];
  const resultCustomAbove = calculateCartTotals(items2, null, 2500, 199);
  assert.equal(resultCustomAbove.subtotal, 2798);
  assert.equal(resultCustomAbove.shippingCharges, 0);
  assert.equal(resultCustomAbove.total, 2798);
});

test('formatOrderSummary and mailto URL include Hamza Shah email and COD total', async () => {
  const {
    formatOrderSummary,
    createAdminOrderMailtoUrl,
    normalizeInstagramHandle,
    createInstagramProfileUrl,
    createInstagramDmUrl
  } = await import('./notifications');
  const dummyOrder = {
    id: 'SA-TEST1',
    orderNumber: 'SA-TEST1',
    customer: {
      fullName: 'Muhammad Ali',
      phone: '0300-1234567',
      email: 'ali@example.com',
      city: 'Karachi',
      province: 'Sindh',
      area: 'Clifton Block 2',
      address: 'House 123, Street 4, Clifton'
    },
    items: [
      {
        productId: 'p1',
        product: {
          id: 'p1',
          name: 'Mini Garlic Chopper',
          slug: 'mini-garlic-chopper',
          category: 'kitchen-gadgets' as const,
          categoryName: 'Kitchen',
          shortDescription: '',
          description: '',
          price: 1399,
          compareAtPrice: 2000,
          cogs: 600,
          sku: 'SKU1',
          images: [],
          stock: 10,
          lowStockThreshold: 2,
          variants: [],
          rating: 5,
          reviewCount: 1,
          isPublished: true,
          specifications: {},
          features: [],
          createdAt: '',
          updatedAt: ''
        },
        unitPrice: 1399,
        quantity: 2
      }
    ],
    subtotal: 2798,
    discountAmount: 0,
    shippingCharges: 0,
    total: 2798,
    paymentMethod: 'Cash on Delivery' as const,
    paymentStatus: 'Pending COD Collection' as const,
    orderStatus: 'Pending Confirmation' as const,
    fulfilmentStatus: 'Unfulfilled' as const,
    cogsTotal: 1200,
    supplierCost: 1200,
    internalNotes: 'Test order',
    timeline: [],
    createdAt: '2026-10-31T00:00:00Z',
    updatedAt: '2026-10-31T00:00:00Z'
  };

  const summary = formatOrderSummary(dummyOrder);
  assert.ok(summary.includes('SA-TEST1'));
  assert.ok(summary.includes('Muhammad Ali'));
  assert.ok(summary.includes('0300-1234567'));
  assert.ok(summary.includes('Rs. 2,798'));
  assert.ok(summary.includes('hamzashah0601@gmail.com'));

  assert.equal(/whatsapp/i.test(summary), false);

  const mailto = createAdminOrderMailtoUrl(dummyOrder);
  assert.ok(mailto.startsWith('mailto:hamzashah0601@gmail.com'));
  assert.ok(mailto.includes('SA-TEST1'));

  assert.equal(normalizeInstagramHandle('@smartasani.pk'), 'smartasani.pk');
  assert.equal(normalizeInstagramHandle('https://www.instagram.com/my.store/?hl=en'), 'my.store');
  assert.equal(normalizeInstagramHandle('https://ig.me/m/my_shop'), 'my_shop');
  assert.equal(normalizeInstagramHandle(''), 'smartasani.pk');
  assert.equal(createInstagramProfileUrl('@my_shop'), 'https://www.instagram.com/my_shop/');
  assert.equal(createInstagramDmUrl('@my_shop'), 'https://ig.me/m/my_shop');
});

test('admin password validates Syedhamza90123$ and rejects unauthorized passwords', async () => {
  const { StorageService } = await import('./storage');
  assert.equal(StorageService.validateAdminPin('Syedhamza90123$'), true);
  assert.equal(StorageService.validateAdminPin('wrongPassword123'), false);
  assert.equal(StorageService.validateAdminPin('7860'), false);
});

test('default store address uses basic Sargodha location without private details', async () => {
  const { StorageService } = await import('./storage');
  const settings = StorageService.getSettings();
  assert.equal(settings.storeAddress, 'Farooka, Sahiwal, Sargodha, Pakistan');
  assert.equal(/ward|dera|sohara|muslim town|clifton/i.test(settings.storeAddress), false);
});

test('all seed images use production-safe /images/ paths and legacy paths normalize cleanly', async () => {
  const { normalizeAssetUrl } = await import('./storage');
  const { INITIAL_PRODUCTS, INITIAL_CATEGORIES } = await import('../data/seedData');
  assert.equal(normalizeAssetUrl('/src/assets/images/hero.jpg'), '/images/hero.jpg');
  for (const cat of INITIAL_CATEGORIES) {
    assert.ok(cat.image.startsWith('/images/'), `Category ${cat.id} image invalid: ${cat.image}`);
  }
  for (const prod of INITIAL_PRODUCTS) {
    for (const img of prod.images) {
      assert.ok(img.startsWith('/images/') || img.startsWith('https://static.markaz.app/'), `Product ${prod.id} image invalid: ${img}`);
    }
  }
});
