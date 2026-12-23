import { Order } from '../types';
import { formatPKR } from './ecommerce';

const OWNER_EMAIL = 'hamzashah0601@gmail.com';
export const DEFAULT_INSTAGRAM_HANDLE = 'smartasani.pk';

export interface NotificationResult {
  success: boolean;
  message: string;
}

/**
 * Formats a clean, readable text receipt for an order
 */
export function formatOrderSummary(order: Order): string {
  const itemsText = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name}${
          item.variantName ? ` (${item.variantName})` : ''
        } x ${item.quantity} = ${formatPKR(item.unitPrice * item.quantity)}`
    )
    .join('\n');

  return `📦 NEW SMARTASANI ORDER NOTIFICATION
---------------------------------------
Order Number: ${order.orderNumber}
Date & Time: ${new Date(order.createdAt).toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })}
Payment Method: 100% Cash on Delivery (COD)
Total Payable Amount: ${formatPKR(order.total)}
Shipping: FREE Delivery All Over Pakistan

CUSTOMER DETAILS:
- Name: ${order.customer.fullName}
- Mobile: ${order.customer.phone}
- Email: ${order.customer.email || 'N/A'}
- City: ${order.customer.city}
- Province: ${order.customer.province}
- Area: ${order.customer.area || 'N/A'}
- Delivery Address: ${order.customer.address}
${order.customer.postalCode ? `- Postal Code: ${order.customer.postalCode}\n` : ''}${
    order.customer.deliveryNotes ? `- Delivery Instructions: ${order.customer.deliveryNotes}\n` : ''
  }
ITEMS ORDERED:
${itemsText}

Subtotal: ${formatPKR(order.subtotal)}
Discount: ${order.discountAmount > 0 ? formatPKR(order.discountAmount) : 'Rs. 0'}
Shipping Fee: Rs. 0 (Free Delivery)
TOTAL COD CASH TO COLLECT: ${formatPKR(order.total)}
---------------------------------------
SmartAsani.pk Store Management
Owner: Hamza Shah (hamzashah0601@gmail.com)`;
}

/**
 * Sends order notification email directly to Hamza Shah's Gmail (hamzashah0601@gmail.com)
 * Uses FormSubmit Ajax endpoint which routes straight into Gmail inbox without requiring user interaction.
 */
export async function sendOrderNotificationToAdmin(order: Order): Promise<NotificationResult> {
  const itemsDetailed = order.items
    .map(
      (item) =>
        `${item.quantity}x ${item.product.name}${
          item.variantName ? ` [${item.variantName}]` : ''
        } - ${formatPKR(item.unitPrice * item.quantity)}`
    )
    .join('; ');

  const payload = {
    _subject: `🚨 New SmartAsani Order #${order.orderNumber} - ${formatPKR(order.total)} (COD) - ${order.customer.fullName}`,
    _template: 'table',
    _captcha: 'false',
    Order_Number: order.orderNumber,
    Customer_Name: order.customer.fullName,
    Phone_Number: order.customer.phone,
    Email: order.customer.email || 'N/A',
    City: order.customer.city,
    Province: order.customer.province,
    Delivery_Address: `${order.customer.address}, ${order.customer.area || ''}, ${order.customer.city}`,
    Payable_Amount_COD: formatPKR(order.total),
    Items_Ordered: itemsDetailed,
    Payment_Method: 'Cash on Delivery (COD)',
    Delivery_Notes: order.customer.deliveryNotes || 'None',
    Store_Owner: 'Hamza Shah (hamzashah0601@gmail.com)',
    Order_Time: new Date(order.createdAt).toISOString()
  };

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      return {
        success: true,
        message: `Order email dispatched to ${OWNER_EMAIL}`
      };
    } else {
      return {
        success: false,
        message: `Service returned ${response.status}`
      };
    }
  } catch (err: any) {
    // Non-blocking network catch
    return {
      success: false,
      message: err?.message || 'Network dispatch deferred'
    };
  }
}

/**
 * Generates direct pre-filled mailto URL for Gmail / email clients
 */
export function createAdminOrderMailtoUrl(order: Order): string {
  const subject = encodeURIComponent(`SmartAsani Order #${order.orderNumber} - ${order.customer.fullName} - ${formatPKR(order.total)}`);
  const body = encodeURIComponent(formatOrderSummary(order));
  return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Normalizes an Instagram username or full Instagram URL to a clean handle without leading '@'
 */
export function normalizeInstagramHandle(input?: string): string {
  const raw = (input || '').trim();
  if (!raw) return DEFAULT_INSTAGRAM_HANDLE;

  // Strip full instagram.com or ig.me URLs if pasted
  const withoutProtocol = raw
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/^https?:\/\/(www\.)?ig\.me\/m\//i, '')
    .replace(/^@+/, '');

  const handle = withoutProtocol.split(/[/?#]/)[0].trim().replace(/[^a-zA-Z0-9._]/g, '');
  return handle || DEFAULT_INSTAGRAM_HANDLE;
}

/**
 * Generates direct Instagram profile URL
 */
export function createInstagramProfileUrl(handle?: string): string {
  const cleanHandle = normalizeInstagramHandle(handle);
  return `https://www.instagram.com/${cleanHandle}/`;
}

/**
 * Generates direct Instagram DM URL (opens Instagram Direct chat with the store account)
 */
export function createInstagramDmUrl(handle?: string): string {
  const cleanHandle = normalizeInstagramHandle(handle);
  return `https://ig.me/m/${cleanHandle}`;
}
