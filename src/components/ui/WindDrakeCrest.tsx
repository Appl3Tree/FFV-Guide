import { useId } from 'react';

interface WindDrakeCrestProps {
  className?: string;
  decorative?: boolean;
}

export function WindDrakeCrest({
  className = 'h-9 w-9 shrink-0',
  decorative = true,
}: WindDrakeCrestProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const diskId = `${uid}-drake-disk`;
  const goldRimId = `${uid}-crystal-rim`;
  const wingGradId = `${uid}-drake-wing`;
  const windFacetId = `${uid}-wind-facet`;
  const waterFacetId = `${uid}-water-facet`;
  const fireFacetId = `${uid}-fire-facet`;
  const earthFacetId = `${uid}-earth-facet`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={
        decorative
          ? undefined
          : 'Wind Drake emerald wings framing the Four-Facet Crystal Prism emblem'
      }
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={diskId} cx="48%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#135d55" />
          <stop offset="56%" stopColor="#0b3836" />
          <stop offset="100%" stopColor="#06191b" />
        </radialGradient>
        <linearGradient id={goldRimId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#92590c" />
        </linearGradient>
        <linearGradient id={wingGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="48%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient id={windFacetId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id={waterFacetId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id={fireFacetId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id={earthFacetId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>

      {/* Outer Pine-Viridian & Crystal-Gold Seal */}
      <circle
        cx="32"
        cy="32"
        r="29"
        fill={`url(#${diskId})`}
        stroke={`url(#${goldRimId})`}
        strokeWidth="2.3"
      />
      <circle
        cx="32"
        cy="32"
        r="24.2"
        fill="none"
        stroke="#6ee7b7"
        strokeWidth="0.85"
        strokeOpacity="0.5"
        strokeDasharray="3 2.2"
      />

      {/* Sweeping Wind Drake Wings */}
      <path
        d="M32 37 L21 28 C14 23 11 17 13 15 C16 14 21 18 25 22 C18 20 13 24 12 31 C15 29 19 30 23 32 C17 34 15 39 18 44 C22 41 26 41 32 45 Z"
        fill={`url(#${wingGradId})`}
        stroke="#ecfdf5"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />
      <path
        d="M32 37 L43 28 C50 23 53 17 51 15 C48 14 43 18 39 22 C46 20 51 24 52 31 C49 29 45 30 41 32 C47 34 49 39 46 44 C42 41 38 41 32 45 Z"
        fill={`url(#${wingGradId})`}
        stroke="#ecfdf5"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />

      {/* Tail Plume */}
      <polygon
        points="32,44 35.5,52 32,58 28.5,52"
        fill={`url(#${goldRimId})`}
        stroke="#071a1c"
        strokeWidth="0.7"
      />

      {/* Four-Facet Crystal Prism (Wind / Water / Fire / Earth) */}
      <polygon
        points="32,9 24.5,27 32,27"
        fill={`url(#${windFacetId})`}
        stroke="#f0fdf9"
        strokeWidth="0.75"
      />
      <polygon
        points="32,9 39.5,27 32,27"
        fill={`url(#${waterFacetId})`}
        stroke="#f0fdf9"
        strokeWidth="0.75"
      />
      <polygon
        points="24.5,27 32,44 32,27"
        fill={`url(#${fireFacetId})`}
        stroke="#f0fdf9"
        strokeWidth="0.75"
      />
      <polygon
        points="39.5,27 32,44 32,27"
        fill={`url(#${earthFacetId})`}
        stroke="#f0fdf9"
        strokeWidth="0.75"
      />

      {/* Central Prism Spark */}
      <circle cx="32" cy="27" r="2.5" fill="#ffffff" stroke="#fbbf24" strokeWidth="0.9" />
    </svg>
  );
}
