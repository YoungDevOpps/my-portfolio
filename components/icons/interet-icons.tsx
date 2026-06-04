// components/icons/interet-icons.tsx
export function BasketballIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M4.93 4.93c4.08 2.38 8.58 2.38 14.14 0" />
      <path d="M4.93 19.07c4.08-2.38 8.58-2.38 14.14 0" />
      <path d="M12 2v20" />
      <path d="M2 12h20" />
    </svg>
  )
}

export function InvestIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 20h18" />
      <path d="M6 16l4-6 4 4 4-8" />
      <circle cx="18" cy="6" r="2" />
    </svg>
  )
}

export function TicIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
    </svg>
  )
}
