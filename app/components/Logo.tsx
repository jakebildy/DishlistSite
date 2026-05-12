type Props = { className?: string };

export default function Logo({ className }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0C3D29" />
          <stop offset="55%" stopColor="#1B6B47" />
          <stop offset="100%" stopColor="#F25A1B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#dl-grad)" />
      {/* dish */}
      <path
        d="M8 19.5c0-3.59 3.58-6.5 8-6.5s8 2.91 8 6.5"
        stroke="#FBF8F3"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M6.5 21.5h19"
        stroke="#FBF8F3"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* sparkle */}
      <path
        d="M22 8.5l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7z"
        fill="#FFC09A"
      />
    </svg>
  );
}
