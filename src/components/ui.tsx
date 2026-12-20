import React from 'react';

/**
 * Shared presentation primitives. Every page is built from these so the site
 * reads as one product instead of a pile of one-off screens: one container
 * width, one heading scale, one accent colour, flat surfaces.
 */

const WIDTHS = {
  narrow: 'max-w-2xl',
  default: 'max-w-4xl',
  wide: 'max-w-6xl',
} as const;

export const Page: React.FC<{
  children: React.ReactNode;
  width?: keyof typeof WIDTHS;
  className?: string;
}> = ({ children, width = 'default', className = '' }) => (
  <div className={`mx-auto w-full min-w-0 ${WIDTHS[width]} px-4 py-6 sm:px-8 sm:py-14 ${className}`}>
    {children}
  </div>
);

export const PageHeader: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
}> = ({ eyebrow, title, description, actions }) => (
  <header className="mb-6 border-b border-slate-800/80 pb-6 sm:mb-10 sm:pb-8">
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-900 dark:text-emerald-400">{eyebrow}</p>}
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  </header>
);

export const Section: React.FC<{
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ title, description, actions, children, className = '' }) => (
  <section className={`mb-10 last:mb-0 ${className}`}>
    {(title || actions) && (
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          {title && <h2 className="text-sm font-semibold text-slate-100">{title}</h2>}
          {description && <p className="mt-1 text-xs text-slate-400">{description}</p>}
        </div>
        {actions}
      </div>
    )}
    {children}
  </section>
);

export const Label: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`text-xs font-bold uppercase tracking-wider text-slate-400 ${className}`}>{children}</p>
);

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
}> = ({ children, className = '', as: Tag = 'div' }) => (
  <Tag className={`glass-panel rounded-2xl border border-slate-800/80 bg-slate-900/60 shadow-xl backdrop-blur-sm ${className}`}>{children}</Tag>
);

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]';

const BUTTON_VARIANTS = {
  primary: 'glass-primary font-semibold text-slate-950 shadow-md shadow-emerald-500/20 hover:bg-emerald-400 hover:shadow-emerald-500/30',
  secondary: 'glass-control border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-slate-600 hover:bg-slate-800 hover:text-white shadow-sm',
  ghost: 'text-slate-400 hover:bg-slate-900/80 hover:text-white',
} as const;

const BUTTON_SIZES = {
  sm: 'min-h-8 px-3 text-xs',
  md: 'min-h-10 px-4',
} as const;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof BUTTON_VARIANTS;
  size?: keyof typeof BUTTON_SIZES;
};

export const Button: React.FC<ButtonProps> = ({ variant = 'secondary', size = 'md', className = '', ...rest }) => (
  <button className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`} {...rest} />
);

export const ButtonLink: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: keyof typeof BUTTON_VARIANTS;
    size?: keyof typeof BUTTON_SIZES;
  }
> = ({ variant = 'secondary', size = 'md', className = '', ...rest }) => (
  <a className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`} {...rest} />
);

export const inputClass =
  'glass-input w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 focus:outline-none transition-all';

export const Field: React.FC<{
  label: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
}> = ({ label, hint, htmlFor, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium text-slate-300">
      {label}
    </label>
    {children}
    {hint && <p className="mt-1.5 text-[11px] text-slate-500">{hint}</p>}
  </div>
);

export const Progress: React.FC<{ value: number; max: number; label: string }> = ({ value, max, label }) => (
  <progress
    aria-label={label}
    value={value}
    max={max || 1}
    className="track-progress block h-1 w-full"
  />
);

export const EmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="rounded-lg border border-dashed border-slate-800 px-6 py-12 text-center">
    {icon && <div className="mb-3 flex justify-center text-slate-600">{icon}</div>}
    <p className="text-sm font-medium text-slate-200">{title}</p>
    {description && <p className="mx-auto mt-1.5 max-w-sm text-sm text-slate-500">{description}</p>}
    {action && <div className="mt-5 flex justify-center">{action}</div>}
  </div>
);

/** Key/value row used in stat blocks and lists. */
export const Stat: React.FC<{ label: string; value: React.ReactNode; hint?: string }> = ({
  label,
  value,
  hint,
}) => (
  <div className="border-t border-slate-800 pt-3 first:border-0 first:pt-0">
    <Label>{label}</Label>
    <p className="mt-1 font-mono text-lg text-slate-100">{value}</p>
    {hint && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
  </div>
);

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse rounded-md bg-slate-800/80 ${className}`} aria-hidden="true" />
);

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 shadow-sm space-y-3 ${className}`} aria-hidden="true">
    <div className="flex items-center gap-3">
      <Skeleton className="h-10 w-10 rounded-xl" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-4/5" />
  </div>
);

export const SkeletonList: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div className="space-y-3" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i} className="h-20" />
    ))}
  </div>
);
