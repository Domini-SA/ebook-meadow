import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';
import { ErrorIcon } from './Icons';

/*
 * Field (07): rótulo visível acima, input de 52 px, borda forte; foco 3 px. Erro nunca só por cor: ícone dentro
 * do campo + texto ligado por aria-describedby.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn('on-light', className)}>
      <label htmlFor={id} className="block text-field font-semibold">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          ref={inputRef}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'block min-h-[3.25rem] w-full rounded-md border bg-surface-light px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) placeholder:text-muted read-only:bg-bg-light hover:border-ink disabled:border-disabled disabled:bg-disabled',
            error ? 'border-error pr-11' : 'border-border-strong',
          )}
          {...input}
        />
        {error && <ErrorIcon className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-error" />}
      </div>
      {error ? (
        <p id={`${id}-err`} className="mt-2 text-body-s text-error">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body-s text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
