import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface SettingsSectionCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  tone?: 'default' | 'danger';
  className?: string;
}

export function SettingsSectionCard({
  title,
  description,
  children,
  footer,
  tone = 'default',
  className,
}: SettingsSectionCardProps) {
  return (
    <section
      className={cn(
        'overflow-hidden rounded-xl border bg-surface shadow-xs',
        tone === 'danger' ? 'border-error/25' : 'border-border-default',
        className,
      )}
    >
      <div className="border-b border-border-subtle px-5 py-4 sm:px-6">
        <h2
          className={cn(
            'text-base font-semibold',
            tone === 'danger' ? 'text-error' : 'text-text-primary',
          )}
        >
          {title}
        </h2>
        {description ? <p className="mt-1 text-sm text-text-tertiary">{description}</p> : null}
      </div>

      <div className="px-5 py-5 sm:px-6">{children}</div>

      {footer ? (
        <div
          className={cn(
            'flex flex-col-reverse items-stretch justify-end gap-3 border-t px-5 py-3.5 sm:flex-row sm:items-center sm:px-6',
            tone === 'danger'
              ? 'border-error/15 bg-error-subtle/40'
              : 'border-border-subtle bg-surface-muted',
          )}
        >
          {footer}
        </div>
      ) : null}
    </section>
  );
}