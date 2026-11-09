import type { ReactNode } from 'react';

import { cn } from '../cn';

// Ícones do 07: traço de 2 px, grade de 24 px, cantos arredondados. A cor vem do contexto (currentColor).
function Svg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-5 shrink-0', className)}
    >
      {children}
    </svg>
  );
}

export const FileIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 13h6" />
  </Svg>
);
export const CalendarIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Svg>
);
export const CheckIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);
export const RefundIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M4 12a8 8 0 1 0 2.3-5.6" />
    <path d="M4 4v4h4" />
  </Svg>
);
export const LockIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </Svg>
);
export const ErrorIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5v.01" />
  </Svg>
);
export const OfflineIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4-2.6M19 13a10 10 0 0 0-2.4-1.9M2 9.5a15 15 0 0 1 4.4-2.8M22 9.5A15 15 0 0 0 11 5.1M12 20h.01" />
  </Svg>
);
export const MenuIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
export const CloseIcon = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
export const PlusIcon = ({ open, className }: { open: boolean; className?: string }) => (
  <Svg className={className}>
    <path d="M5 12h14" />
    {!open && <path d="M12 5v14" />}
  </Svg>
);
