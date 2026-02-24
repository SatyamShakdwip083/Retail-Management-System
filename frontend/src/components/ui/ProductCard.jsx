import { useState } from 'react';
import { formatPrice } from '../../utils/format';
import { Package } from 'lucide-react';

/** Backend image proxy (reads image_url from DB). cacheBust changes per page load so updated images show. */
const getImageUrl = (product, cacheBust = '') => {
  const base = product.id ? `/api/products/${product.id}/image` : (product.imageUrl || '/api/products/1/image');
  return cacheBust ? `${base}?v=${cacheBust}` : base;
};

/**
 * Flipkart-style product card with image, name, price
 */
export default function ProductCard({ product, onClick, imageVersion }) {
  const [imgError, setImgError] = useState(false);
  const imageUrl = getImageUrl(product, imageVersion);

  return (
    <div
      onClick={() => onClick?.(product)}
      className="group cursor-pointer rounded-lg border border-slate-200 bg-white shadow-product transition-all hover:shadow-card-hover hover:border-primary-200 overflow-hidden min-w-0"
    >
      <div className="aspect-square bg-slate-100 flex items-center justify-center overflow-hidden">
        {imgError ? (
          <Package className="h-16 w-16 text-slate-300 group-hover:text-primary-300 transition-colors" />
        ) : (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-0.5">{product.category}</p>
        <h3 className="font-semibold text-slate-900 line-clamp-2 mb-1">{product.name}</h3>
        <p className="text-lg font-bold text-primary-600">{formatPrice(product.unitPrice)}</p>
        {(product.size || product.color) && (
          <p className="text-xs text-slate-500 mt-1">
            {[product.size, product.color].filter(Boolean).join(' • ')}
          </p>
        )}
      </div>
    </div>
  );
}
