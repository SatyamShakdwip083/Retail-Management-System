import { formatPrice } from '../../utils/format';

/**
 * Flipkart-style order price breakdown: Subtotal → GST → Delivery → Total
 */
export default function PriceBreakdown({ order, itemCount }) {
  const subtotal = order?.subtotal != null ? Number(order.subtotal) : 0;
  const gst = order?.taxAmount != null ? Number(order.taxAmount) : 0;
  const delivery = order?.shippingCost != null ? Number(order.shippingCost) : 0;
  const total = order?.totalAmount != null ? Number(order.totalAmount) : 0;
  const count = itemCount ?? order?.orderItems?.length ?? 0;

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Price details</p>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-slate-700">
          <span>Price {count > 0 ? `(${count} ${count === 1 ? 'item' : 'items'})` : ''}</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-700">
          <span>GST (18%)</span>
          <span>{formatPrice(gst)}</span>
        </div>
        <div className="flex justify-between text-slate-700">
          <span>Delivery</span>
          <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
            {delivery === 0 ? 'FREE' : formatPrice(delivery)}
          </span>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-3 mt-3 text-base font-semibold text-slate-900">
          <span>Total amount</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
