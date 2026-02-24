import { motion } from 'framer-motion';

/**
 * Card container with optional header (title + action), padding, shadow, hover
 */
export function Card({ children, className = '', hover = false, variant = 'default' }) {
  const Comp = motion.div;

  const variants = {
    default: 'bg-white border-slate-100 shadow-soft',
    glass: 'glass border-white/20',
    outlined: 'bg-transparent border-slate-200'
  };

  return (
    <Comp
      whileHover={hover ? { y: -2, transition: { duration: 0.2 } } : undefined}
      className={`rounded-2xl border p-4 sm:p-6 ${variants[variant]} ${hover ? 'transition-all hover:shadow-card-hover' : ''} ${className}`}
    >
      {children}
    </Comp>
  );
}

export function CardHeader({ title, action, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 mb-4 ${className}`}>
      <h2 className="font-display text-lg font-semibold text-slate-900">{title}</h2>
      {action && <div>{action}</div>}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`font-display text-base font-semibold text-slate-900 ${className}`}>
      {children}
    </h3>
  );
}
