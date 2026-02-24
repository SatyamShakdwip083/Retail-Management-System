# FashionHub Retail — UI/UX Improvements

## Summary

The frontend was redesigned with **Tailwind CSS**, **reusable UI components**, and a consistent **enterprise-grade** look. All pages were refactored; **business logic and API usage are unchanged**.

---

## 1. Tech Stack & Setup

- **Tailwind CSS v3** — Primary styling (utility-first).
- **lucide-react** — Icons in the navbar (Dashboard, Package, ShoppingCart, etc.).
- **PostCSS + Autoprefixer** — For Tailwind build.
- **Custom theme** in `tailwind.config.js`: primary (teal), slate, font-sans (DM Sans), font-display (Playfair Display), shadow-card / shadow-card-hover.

---

## 2. Folder Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI
│   │   ├── Button.jsx         # primary, secondary, danger, ghost; sm/default
│   │   ├── Badge.jsx          # Status pills (PENDING, CONFIRMED, SHIPPED, etc.)
│   │   ├── Card.jsx           # Card, CardHeader, CardTitle
│   │   ├── Input.jsx          # Label + input/textarea, error state
│   │   ├── PageHeader.jsx     # Title, subtitle, optional action
│   │   ├── StatCard.jsx       # Dashboard stat (value + label, variant)
│   │   ├── Table.jsx          # TableContainer, Table, TableHead, TableHeaderCell,
│   │   │                       # TableBody, TableRow, TableCell, EmptyState
│   │   └── index.js           # Barrel exports
│   └── layout/
│       ├── Navbar.jsx         # Top nav with icons + active state
│       └── Layout.jsx         # Navbar + main + footer
├── pages/                     # All pages refactored to use components + Tailwind
├── api.js
├── App.jsx
├── index.css                  # Tailwind directives + minimal base
└── main.jsx
```

---

## 3. What Was Improved

### Global

- **Typography**: DM Sans (body), Playfair Display (headings); consistent sizes and weights.
- **Colors**: Primary teal (`primary-500`–`700`), slate neutrals, semantic colors for success/warning/error.
- **Spacing**: Consistent padding (e.g. `p-6` on cards, `gap-4` / `gap-6`), max-width container `max-w-7xl`.
- **Shadows**: `shadow-card`, `shadow-card-hover` for depth.
- **Responsive**: Breakpoints `sm:`, `md:`, `lg:` for grids, nav, and typography.

### Navbar

- **Icons** per route (LayoutDashboard, Package, ShoppingCart, PlusCircle, Warehouse, Truck, BarChart3).
- **Active state**: `bg-primary-50 text-primary-700` for current route.
- **Hover**: `hover:bg-slate-100`.
- **Responsive**: Label text hidden on small screens (`hidden sm:inline`), icons always visible.

### Tables

- **Zebra rows**: Even rows use `bg-slate-50/50` (via TableBody).
- **Hover**: Row hover `hover:bg-primary-50/50`.
- **Header**: Uppercase, tracking, `bg-slate-50`, `TableHeaderCell`.
- **Wrapper**: `TableContainer` with overflow-x-auto and rounded border.

### Forms (New Order)

- **Inputs**: Rounded border, focus ring (`focus:ring-2 focus:ring-primary-500/20`), consistent padding.
- **Labels**: `text-sm font-medium text-slate-700`.
- **Error**: Red border + message; form-level error in a red alert box.
- **Layout**: Grid for shipping address; flex for order lines with Add/Remove.

### Status Badges

- **Badge.jsx**: Pill style, color by status (e.g. amber PENDING, blue CONFIRMED, emerald SHIPPED/DELIVERED, red CANCELLED).
- **Used in**: Dashboard, Orders, Track Order.

### Cards & Stats

- **Card**: White background, rounded-xl, border, shadow; optional `hover` for shadow on hover.
- **CardHeader**: Title + optional action (e.g. “View all”).
- **StatCard**: Large value + label, variants (primary, success, warm, muted) for dashboard KPIs.

### Page Headers

- **PageHeader**: Bold title, optional subtitle, optional right-side action (e.g. “New Order” button).
- **Consistent** across Dashboard, Orders, Products, Create Order, Inventory, Track Order, Analytics.

---

## 4. Pages Touched

| Page         | Changes                                                                 |
|-------------|-------------------------------------------------------------------------|
| **Dashboard** | StatCards, Card + CardHeader, table with Badge, quick-action cards (Create Order, Inventory). |
| **Orders**    | PageHeader + action, filter select, table with Badge and action buttons (Process, Mark Shipped, Cancel). |
| **Products**  | PageHeader, search/category inputs in Card, table with SKU code style.   |
| **Create Order** | Form in Card, Input components, select for customer/products, grid for shipping, validation error box. |
| **Inventory** | Store select, table with inline edit (quantity input + Save/Cancel).     |
| **Track Order** | Search card, order + shipping cards with definition lists (dl/dt/dd).   |
| **Analytics** | PageHeader + period select, order summary grid, product performance table. |

---

## 5. How to Run

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Ensure the backend is running so API calls succeed.

---

## 6. Color Palette (Tailwind)

- **Primary**: `primary-50` … `primary-900` (teal).
- **Neutrals**: `slate-50` (page bg), `slate-200` (borders), `slate-700` (labels), `slate-900` (headings).
- **Semantic**: `emerald-*` (success), `amber-*` (warning), `red-*` (error/danger), `blue-*` / `indigo-*` (info/confirmed).

All of this is configured in `tailwind.config.js` and used via utility classes in components and pages.
