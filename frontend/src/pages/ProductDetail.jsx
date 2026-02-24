import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { formatPrice } from '../utils/format';
import { Button, Card, PageHeader } from '../components/ui';
import { Package } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);
  const [imageVersion, setImageVersion] = useState(0);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    api.products
      .get(id)
      .then((p) => {
        setProduct(p);
        setImageVersion(Date.now());
      })
      .catch((e) => {
        setError(e.message || 'Product not found');
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <PageHeader title="Product" subtitle="Loading…" />;
  }

  if (error || !product) {
    return (
      <>
        <PageHeader title="Product" subtitle="Could not load this product." />
        <Card className="border-amber-200 bg-amber-50">
          <p className="text-sm text-amber-800">{error}</p>
          <Link to="/products" className="mt-3 inline-block">
            <Button variant="secondary">Back to Products</Button>
          </Link>
        </Card>
      </>
    );
  }

  const base = product.id ? `/api/products/${product.id}/image` : (product.imageUrl || '/api/products/1/image');
  const imageUrl = imageVersion ? `${base}?v=${imageVersion}` : base;

  return (
    <>
      <PageHeader
        title={product.name}
        subtitle={product.category}
        action={
          <Link to="/products">
            <Button variant="secondary">Back to Products</Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden p-0">
          <div className="aspect-square bg-slate-100 flex items-center justify-center overflow-hidden relative">
            {!imgError ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <Package className="h-24 w-24 text-slate-300" />
            )}
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">Details</h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">SKU</dt>
              <dd className="font-mono mt-0.5">{product.sku}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Category</dt>
              <dd className="mt-0.5">{product.category}</dd>
            </div>
            {product.description && (
              <div>
                <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Description</dt>
                <dd className="mt-0.5 text-slate-700">{product.description}</dd>
              </div>
            )}
            <div>
              <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Price</dt>
              <dd className="mt-0.5 text-lg font-bold text-primary-600">{formatPrice(product.unitPrice)}</dd>
            </div>
            {(product.size || product.color) && (
              <div>
                <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Size / Color</dt>
                <dd className="mt-0.5">{[product.size, product.color].filter(Boolean).join(' • ') || '—'}</dd>
              </div>
            )}
            {product.brand && (
              <div>
                <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Brand</dt>
                <dd className="mt-0.5">{product.brand}</dd>
              </div>
            )}
            {product.costPrice != null && Number(product.costPrice) > 0 && (
              <div>
                <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Cost price</dt>
                <dd className="mt-0.5 text-slate-600">{formatPrice(product.costPrice)}</dd>
              </div>
            )}
            <div>
              <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status</dt>
              <dd className="mt-0.5">{product.isActive !== false ? 'Active' : 'Inactive'}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </>
  );
}
