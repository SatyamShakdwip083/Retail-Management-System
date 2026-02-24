/**
 * Modern table: zebra rows, hover, sticky header, responsive wrapper
 */
export function TableContainer({ children, className = '' }) {
  return (
    <div className={`overflow-x-auto rounded-lg border border-slate-200 scrollbar-thin ${className}`}>
      {children}
    </div>
  );
}

export function Table({ children, className = '' }) {
  return (
    <table className={`min-w-full divide-y divide-slate-200 ${className}`}>
      {children}
    </table>
  );
}

export function TableHead({ children }) {
  return (
    <thead className="bg-slate-50">
      <tr>{children}</tr>
    </thead>
  );
}

export function TableHeaderCell({ children, className = '' }) {
  return (
    <th
      className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 ${className}`}
    >
      {children}
    </th>
  );
}

export function TableBody({ children, zebra = true }) {
  return (
    <tbody className={`divide-y divide-slate-200 bg-white ${zebra ? '[&>tr:nth-child(even)]:bg-slate-50/50' : ''}`}>
      {children}
    </tbody>
  );
}

export function TableRow({ children, highlight, className = '' }) {
  return (
    <tr
      className={`transition-colors hover:bg-primary-50/50 ${highlight ? 'bg-primary-50' : ''} ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className = '' }) {
  return (
    <td className={`whitespace-nowrap px-4 py-3.5 text-sm text-slate-900 ${className}`}>
      {children}
    </td>
  );
}

export function EmptyState({ message }) {
  return (
    <tr>
      <td colSpan={100} className="px-4 py-12 text-center text-sm text-slate-500">
        {message}
      </td>
    </tr>
  );
}
