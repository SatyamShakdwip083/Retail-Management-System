import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../context/ToastContext';
import {
  Button,
  Card,
  CardHeader,
  Input,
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

const defaultForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  zip: '',
  country: 'India',
};

export default function Customers() {
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const qFromUrl = searchParams.get('q') ?? '';
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [searchQuery, setSearchQuery] = useState(qFromUrl);

  useEffect(() => {
    setSearchQuery(qFromUrl);
  }, [qFromUrl]);

  const filteredCustomers = searchQuery.trim()
    ? customers.filter((c) => {
        const name = `${c.firstName || ''} ${c.lastName || ''}`.toLowerCase();
        const email = (c.email || '').toLowerCase();
        const q = searchQuery.toLowerCase();
        return name.includes(q) || email.includes(q) || (c.city && c.city.toLowerCase().includes(q));
      })
    : customers;

  const loadCustomers = () => {
    setLoading(true);
    setError(null);
    api.customers
      .list({ size: 200 })
      .then((data) => setCustomers(data?.content ?? data ?? []))
      .catch((err) => {
        setCustomers([]);
        setError(err.message || 'Could not load customers.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSubmitError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!form.firstName?.trim() || !form.lastName?.trim() || !form.email?.trim()) {
      setSubmitError('First name, last name, and email are required.');
      return;
    }
    setSubmitting(true);
    api.customers
      .create({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() || undefined,
        addressLine1: form.addressLine1?.trim() || undefined,
        addressLine2: form.addressLine2?.trim() || undefined,
        city: form.city?.trim() || undefined,
        state: form.state?.trim() || undefined,
        zip: form.zip?.trim() || undefined,
        country: form.country?.trim() || undefined,
      })
      .then(() => {
        setForm(defaultForm);
        loadCustomers();
        toast.success('Customer added successfully');
      })
      .catch((err) => {
        setSubmitError(err.message || 'Failed to add customer.');
        toast.error(err.message || 'Failed to add customer');
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle="Add and view customers. New customers can be selected when creating an order."
      />

      <Card className="mb-6">
        <CardHeader title="Add customer" />
        <form onSubmit={handleSubmit}>
          {submitError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="First name *"
              placeholder="e.g. Priya"
              value={form.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              required
            />
            <Input
              label="Last name *"
              placeholder="e.g. Sharma"
              value={form.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              required
            />
            <Input
              label="Email *"
              type="email"
              placeholder="e.g. priya.sharma@gmail.com"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
            />
            <Input
              label="Phone"
              placeholder="e.g. +91-98765-43210"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
            <Input
              label="Address line 1"
              placeholder="Street, building, area"
              value={form.addressLine1}
              onChange={(e) => handleChange('addressLine1', e.target.value)}
              className="sm:col-span-2"
            />
            <Input
              label="Address line 2"
              placeholder="Landmark, floor (optional)"
              value={form.addressLine2}
              onChange={(e) => handleChange('addressLine2', e.target.value)}
              className="sm:col-span-2"
            />
            <Input
              label="City"
              placeholder="e.g. Mumbai"
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
            />
            <Input
              label="State"
              placeholder="e.g. Maharashtra"
              value={form.state}
              onChange={(e) => handleChange('state', e.target.value)}
            />
            <Input
              label="ZIP / PIN"
              placeholder="e.g. 400069"
              value={form.zip}
              onChange={(e) => handleChange('zip', e.target.value)}
            />
            <Input
              label="Country"
              placeholder="e.g. India"
              value={form.country}
              onChange={(e) => handleChange('country', e.target.value)}
            />
          </div>
          <div className="mt-4">
            <Button type="submit" loading={submitting}>
              Add customer
            </Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <CardHeader title="All customers" />
          <input
            type="text"
            placeholder="Search by name, email, city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xs w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
        {loading ? (
          <TableSkeleton rows={6} cols={5} />
        ) : error ? (
          <div className="py-8 text-center">
            <p className="font-medium text-red-600">{error}</p>
            <p className="mt-2 text-sm text-slate-500">Ensure the backend is running.</p>
          </div>
        ) : customers.length === 0 ? (
          <EmptyStateBlock
            icon="default"
            title="No customers yet"
            message="Add a customer using the form above. New customers can be selected when creating an order."
          />
        ) : filteredCustomers.length === 0 ? (
          <EmptyStateBlock
            icon="default"
            title="No matching customers"
            message="Try a different search."
          />
        ) : (
          <>
            <div className="md:hidden space-y-3">
              {filteredCustomers.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <p className="font-semibold text-slate-900">
                    {c.firstName} {c.lastName}
                  </p>
                  <p className="text-sm text-slate-600 truncate mt-0.5">{c.email}</p>
                  {(c.phone || c.city) && (
                    <p className="text-xs text-slate-500 mt-2">
                      {[c.phone, c.city].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <TableContainer className="hidden md:block">
              <Table>
                <TableHead>
                  <TableHeaderCell>Name</TableHeaderCell>
                  <TableHeaderCell>Email</TableHeaderCell>
                  <TableHeaderCell>Phone</TableHeaderCell>
                  <TableHeaderCell>City</TableHeaderCell>
                  <TableHeaderCell>State / Country</TableHeaderCell>
                </TableHead>
                <TableBody>
                  {filteredCustomers.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>
                        <span className="font-semibold">
                          {c.firstName} {c.lastName}
                        </span>
                      </TableCell>
                      <TableCell>{c.email}</TableCell>
                      <TableCell>{c.phone || '—'}</TableCell>
                      <TableCell>{c.city || '—'}</TableCell>
                      <TableCell>
                        {[c.state, c.country].filter(Boolean).join(', ') || '—'}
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
