import { CartItem } from './models/cart.model';

// TODO: replace with the business's real number.
// International format, digits only: no "+", no spaces. Example: 254712345678
export const WHATSAPP_NUMBER = '254735703995';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function cartOrderMessage(items: CartItem[], total: number): string {
  const lines = items.map(
    item => `• ${item.quantity} x ${item.name} (KES ${formatKes(item.price * item.quantity)})`
  );

  return [
    'Hello Elohim Computers, I would like to order:',
    '',
    ...lines,
    '',
    `Total: KES ${formatKes(total)}`,
  ].join('\n');
}

function formatKes(amount: number): string {
  return amount.toLocaleString('en-KE', { maximumFractionDigits: 0 });
}