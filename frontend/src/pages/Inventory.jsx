import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import {
  Button,
  Card,
  PageHeader,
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

export default function Inventory() {
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const qFromUrl = searchParams.get('q') ?? '';
  const [stores, setStores] = useState([]);
  const [storeId, setStoreId] = useState('');
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editQty, setEditQty] = useState(0);
  const [productFilter, setProductFilter] = useState(qFromUrl);

  useEffect(() => {
    setProductFilter(qFromUrl);
  }, [qFromUrl]);

  const filteredInventory = productFilter.trim()
    ? inventory.filter((inv) => (inv.productName || '').toLowerCase().includes(productFilter.toLowerCase()))
    : inventory;

  useEffect(() => {
    api.stores.list(true)
      .then((data) => setStores(Array.isArray(data) ? data : []))
      .catch(() => setStores([]));
  }, []);

  useEffect(() => {
    if (!storeId) {
      setInventory([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    api.inventory.byStore(storeId)
      .then(setInventory)
      .catch((err) => {
        console.error("Failed to fetch inventory:", err);
        setInventory([]);
        toast.error('Failed to load inventory: ' + err.message);
      })
      .finally(() => setLoading(false));
  }, [storeId]);

  const saveQty = (productId, storeId, quantity) => {
    api.inventory.update(productId, storeId, quantity)
      .then(() => {
        setInventory((prev) =>
          prev.map((inv) =>
            inv.productId === productId && inv.storeId === storeId
              ? { ...inv, quantity, availableQuantity: quantity - (inv.reservedQuantity || 0) }
              : inv
          )
        );
        setEditing(null);
        toast.success('Inventory updated');
      })
      .catch((e) => toast.error(e.message || 'Failed to update inventory'));
  };

  return (
    <>
      <PageHeader
        title="Inventory"
        subtitle="Update stock levels by store location. Select a store to view and edit quantities (Warehouse Team)."
      />

      <Card className="mb-6">
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Store</label>
        <select
          value={storeId}
          onChange={(e) => setStoreId(e.target.value)}
          className="max-w-md w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        >
          <option value="">Select store</option>
          {stores.map((s) => (
            <option key={s.id} value={s.id}>{s.name} — {s.city}</option>
          ))}
        </select>
      </Card>

      <Card>
        {!storeId ? (
          <EmptyStateBlock
            icon="default"
            title="Select a store"
            message="Choose a store from the dropdown above to view and edit inventory levels."
          />
        ) : loading ? (
          <TableSkeleton rows={6} cols={5} />
        ) : inventory.length === 0 ? (
          <EmptyStateBlock
            icon="default"
            title="No inventory"
            message="No inventory records for this store. Add products to this store to get started."
          />
        ) : filteredInventory.length === 0 ? (
          <EmptyStateBlock
            icon="default"
            title="No matching products"
            message="Try a different search in the header."
          />
        ) : (
          <>
            <div className="md:hidden space-y-3">
              {filteredInventory.map((inv) => (
                <div
                  key={`${inv.productId}-${inv.storeId}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <p className="font-medium text-slate-900 truncate">{inv.productName}</p>
                  <p className="text-xs text-slate-500">{inv.productSku}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {editing?.productId === inv.productId && editing?.storeId === inv.storeId ? (
                      <>
                        <input
                          type="number"
                          min={0}
                          value={editQty}
                          onChange={(e) => setEditQty(parseInt(e.target.value, 10) || 0)}
                          className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20"
                        />
                        <Button size="sm" variant="primary" onClick={() => saveQty(inv.productId, inv.storeId, editQty)}>
                          Save
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => setEditing(null)}>
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <span className="text-sm text-slate-600">
                          Qty: <strong>{inv.quantity}</strong> · Available: {inv.availableQuantity ?? inv.quantity}
                        </span>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            setEditing({ productId: inv.productId, storeId: inv.storeId });
                            setEditQty(inv.quantity);
                          }}
                        >
                          Edit
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <TableContainer className="hidden md:block">
              <Table>
                <TableHead>
                  <TableHeaderCell>Product (SKU)</TableHeaderCell>
                  <TableHeaderCell>Quantity</TableHeaderCell>
                  <TableHeaderCell>Reserved</TableHeaderCell>
                  <TableHeaderCell>Available</TableHeaderCell>
                  <TableHeaderCell className="text-right">Actions</TableHeaderCell>
                </TableHead>
                <TableBody>
                  {filteredInventory.map((inv) => (
                    <TableRow key={`${inv.productId}-${inv.storeId}`}>
                      <TableCell>
                        <span className="font-medium">{inv.productName}</span>
                        <span className="text-slate-500"> ({inv.productSku})</span>
                      </TableCell>
                      <TableCell>
                        {editing?.productId === inv.productId && editing?.storeId === inv.storeId ? (
                          <input
                            type="number"
                            min={0}
                            value={editQty}
                            onChange={(e) => setEditQty(parseInt(e.target.value, 10) || 0)}
                            className="w-20 rounded-lg border border-slate-300 px-2 py-1.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20"
                          />
                        ) : (
                          inv.quantity
                        )}
                      </TableCell>
                      <TableCell>{inv.reservedQuantity ?? 0}</TableCell>
                      <TableCell>{inv.availableQuantity ?? inv.quantity}</TableCell>
                      <TableCell className="text-right">
                        {editing?.productId === inv.productId && editing?.storeId === inv.storeId ? (
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="primary" onClick={() => saveQty(inv.productId, inv.storeId, editQty)}>
                              Save
                            </Button>
                            <Button size="sm" variant="secondary" onClick={() => setEditing(null)}>
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                              setEditing({ productId: inv.productId, storeId: inv.storeId });
                              setEditQty(inv.quantity);
                            }}
                          >
                            Edit
                          </Button>
                        )}
                      </TableCell>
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
