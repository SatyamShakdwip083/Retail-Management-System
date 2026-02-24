/**
 * Page title and optional subtitle + right-side action (e.g. primary button)
 */
export default function PageHeader({ title, subtitle, action, className = '' }) {
  return (
    <div
      className={`mb-5 sm:mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between ${className}`}
    >
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 max-w-2xl text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
