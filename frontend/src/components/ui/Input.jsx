/**
 * Form field wrapper with label and optional error
 */
export default function Input({
  label,
  error,
  className = '',
  id,
  type,
  ...props
}) {
  const inputId = id || props.name || label?.toLowerCase().replace(/\s/g, '-');
  const inputBase =
    'w-full rounded-lg border-2 border-slate-200 bg-white px-4 py-3 sm:py-2.5 text-slate-900 placeholder-slate-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 hover:border-slate-300 min-w-0';
  const inputError = error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : '';

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea
          id={inputId}
          className={`${inputBase} ${inputError} min-h-[80px] resize-y`}
          {...props}
        />
      ) : (
        <input id={inputId} type={type} className={`${inputBase} ${inputError}`} {...props} />
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
