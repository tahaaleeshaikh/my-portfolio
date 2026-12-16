// TS monogram. The letters draw themselves on load (see .logo-stroke in index.css).
export const Logo = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="logo-gradient" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#2563eb" />
        <stop offset="0.6" stopColor="#4f46e5" />
        <stop offset="1" stopColor="#10b981" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="12" fill="url(#logo-gradient)" />
    <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path className="logo-stroke" pathLength="1" d="M9 13h9M13.5 13v14" />
      <path className="logo-stroke" pathLength="1" d="M32 14.5C30.5 11.5 23 11.5 23 16s9 3.500 9 8-7.500 4.500-9.500 1.500" />
    </g>
  </svg>
);
