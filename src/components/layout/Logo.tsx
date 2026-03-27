export default function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-label="Logo Pequeños Exploradores"
      role="img"
    >
      {/* Sun circle */}
      <circle cx="32" cy="32" r="22" fill="#FFC857" />
      {/* Sun rays */}
      <g stroke="#E6B34E" strokeWidth="3" strokeLinecap="round">
        <line x1="32" y1="4" x2="32" y2="10" />
        <line x1="32" y1="54" x2="32" y2="60" />
        <line x1="4" y1="32" x2="10" y2="32" />
        <line x1="54" y1="32" x2="60" y2="32" />
        <line x1="12.2" y1="12.2" x2="16.5" y2="16.5" />
        <line x1="47.5" y1="47.5" x2="51.8" y2="51.8" />
        <line x1="12.2" y1="51.8" x2="16.5" y2="47.5" />
        <line x1="47.5" y1="16.5" x2="51.8" y2="12.2" />
      </g>
      {/* Smile */}
      <circle cx="25" cy="28" r="2.5" fill="#2D3436" />
      <circle cx="39" cy="28" r="2.5" fill="#2D3436" />
      <path
        d="M 23 36 Q 32 44 41 36"
        stroke="#2D3436"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Cheeks */}
      <circle cx="19" cy="34" r="3" fill="#FF6B6B" opacity="0.4" />
      <circle cx="45" cy="34" r="3" fill="#FF6B6B" opacity="0.4" />
    </svg>
  );
}
