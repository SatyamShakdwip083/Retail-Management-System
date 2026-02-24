import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List } from 'lucide-react';
import { api } from '../api';
import { formatPrice } from '../utils/format';
import {
  Card,
  Input,
  PageHeader,
  ProductCard,
  TableContainer,
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  TableSkeleton,
  EmptyStateBlock,
} from '../components/ui';

export default function Products() {
  const [searchParams] = useSearchParams();
  const qFromUrl = searchParams.get('q') ?? '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState(qFromUrl);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [imageVersion, setImageVersion] = useState(() => Date.now()); // cache-bust so updated DB images show

  useEffect(() => {
    setSearch(qFromUrl);
  }, [qFromUrl]);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.products.list({ category: category || undefined, search: search || undefined, size: 50 })
      .then((data) => {
        setProducts(data.content ?? data ?? []);
        setImageVersion(Date.now());
      })
      .catch((err) => {
        setProducts([]);
        setError(err.message || 'Could not load products. Is the backend running?');
      })
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Browse catalog: Western wear, Sarees, Kurtas, Ethnic Wear & more. Search by name or category."
      />

      <Card className="mb-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
          <div className="grid gap-4 sm:grid-cols-2 flex-1 min-w-0">
            <Input
            label="Search by name"
            placeholder="e.g. Saree, Kurta, Sherwani..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Input
            label="Category"
            placeholder="e.g. Sarees, Kurtas, Ethnic Wear"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          </div>
          <div className="hidden md:flex rounded-lg border border-slate-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
              title="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`p-2 ${viewMode === 'table' ? 'bg-primary-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
              title="Table view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Card>

      <Card>
        {loading ? (
          <TableSkeleton rows={8} cols={5} />
        ) : error ? (
          <div className="py-8 text-center">
            <p className="text-red-600 font-medium">{error}</p>
            <p className="mt-2 text-sm text-slate-500">Start the backend with: cd backend then mvn spring-boot:run</p>
          </div>
        ) : products.length === 0 ? (
          <EmptyStateBlock
            icon="search"
            title="No products found"
            message="Try a different search or category. Ensure the database schema (database/schema.sql) is loaded."
          />
        ) : (
          <>
            {/* Mobile: always grid. Desktop: grid when viewMode is grid */}
            <div className={`grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 min-w-0 ${viewMode === 'table' ? 'md:hidden' : ''}`}>
              {products.map((p) => (
                <Link key={p.id} to={`/products/${p.id}`} className="block min-w-0">
                  <ProductCard product={p} imageVersion={imageVersion} />
                </Link>
              ))}
            </div>
            {/* Desktop only: table when viewMode is table */}
            <TableContainer className={viewMode === 'table' ? 'hidden md:block' : 'hidden'}>
            <Table>
              <TableHead>
                <TableHeaderCell>SKU</TableHeaderCell>
                <TableHeaderCell>Name</TableHeaderCell>
                <TableHeaderCell>Category</TableHeaderCell>
                <TableHeaderCell>Price</TableHeaderCell>
                <TableHeaderCell>Size / Color</TableHeaderCell>
              </TableHead>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell><code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium">{p.sku}</code></TableCell>
                    <TableCell>
                      <Link to={`/products/${p.id}`} className="font-semibold text-primary-600 hover:text-primary-700 hover:underline">{p.name}</Link>
                    </TableCell>
                    <TableCell>{p.category}</TableCell>
                    <TableCell className="font-semibold text-primary-600">{formatPrice(p.unitPrice)}</TableCell>
                    <TableCell>{[p.size, p.color].filter(Boolean).join(' / ') || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            </TableContainer>
          </>
        )}
      </Card>
    </>
  );
}
