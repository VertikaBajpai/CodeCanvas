import type { Background } from '../types/project';

const toSvgDataUrl = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

export const PRESET_BACKGROUNDS: Background[] = [
  {
    id: 'bg-blank',
    name: 'Blank Stage',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <rect width="480" height="360" fill="#FFFFFF"/>
      </svg>
    `),
  },
  {
    id: 'bg-city',
    name: 'City',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#BAE6FD"/>
          </linearGradient>
        </defs>
        <rect width="480" height="360" fill="url(#sky)"/>
        <circle cx="410" cy="60" r="28" fill="#FDE047"/>
        <rect x="20" y="130" width="70" height="180" fill="#64748B"/>
        <rect x="100" y="90" width="85" height="220" fill="#475569"/>
        <rect x="195" y="150" width="65" height="160" fill="#94A3B8"/>
        <rect x="270" y="75" width="90" height="235" fill="#334155"/>
        <rect x="370" y="120" width="85" height="190" fill="#64748B"/>
        <!-- Windows -->
        <rect x="115" y="110" width="16" height="20" fill="#FEF08A"/>
        <rect x="145" y="110" width="16" height="20" fill="#FEF08A"/>
        <rect x="115" y="145" width="16" height="20" fill="#E0F2FE"/>
        <rect x="145" y="145" width="16" height="20" fill="#FEF08A"/>
        <rect x="290" y="95" width="18" height="22" fill="#FEF08A"/>
        <rect x="322" y="95" width="18" height="22" fill="#E0F2FE"/>
        <!-- Road -->
        <rect x="0" y="300" width="480" height="60" fill="#1E293B"/>
        <line x1="20" y1="330" x2="70" y2="330" stroke="#FACC15" stroke-width="4" stroke-dasharray="20 15"/>
        <line x1="120" y1="330" x2="460" y2="330" stroke="#FACC15" stroke-width="4" stroke-dasharray="20 15"/>
      </svg>
    `),
  },
  {
    id: 'bg-forest',
    name: 'Forest',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <rect width="480" height="360" fill="#BAE6FD"/>
        <circle cx="80" cy="60" r="24" fill="#FDE047"/>
        <rect x="0" y="260" width="480" height="100" fill="#4ADE80"/>
        <!-- Trees -->
        <rect x="60" y="190" width="20" height="80" fill="#78350F"/>
        <circle cx="70" cy="170" r="42" fill="#16A34A"/>
        <rect x="180" y="170" width="24" height="100" fill="#78350F"/>
        <circle cx="192" cy="145" r="50" fill="#15803D"/>
        <rect x="330" y="185" width="22" height="85" fill="#78350F"/>
        <circle cx="341" cy="160" r="46" fill="#22C55E"/>
        <rect x="420" y="200" width="18" height="70" fill="#78350F"/>
        <circle cx="429" cy="180" r="36" fill="#16A34A"/>
      </svg>
    `),
  },
  {
    id: 'bg-ocean',
    name: 'Ocean',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <rect width="480" height="200" fill="#7DD3FC"/>
        <circle cx="390" cy="65" r="30" fill="#FACC15"/>
        <rect x="0" y="190" width="480" height="170" fill="#0284C7"/>
        <path d="M0 190 Q60 175 120 190 T240 190 T360 190 T480 190 L480 210 L0 210 Z" fill="#0EA5E9"/>
        <rect x="0" y="310" width="480" height="50" fill="#FDE68A"/>
      </svg>
    `),
  },
  {
    id: 'bg-space',
    name: 'Space',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <rect width="480" height="360" fill="#0F172A"/>
        <circle cx="50" cy="50" r="2" fill="#FFFFFF"/>
        <circle cx="130" cy="90" r="1.5" fill="#FFFFFF"/>
        <circle cx="210" cy="40" r="2.5" fill="#FEF08A"/>
        <circle cx="310" cy="80" r="2" fill="#FFFFFF"/>
        <circle cx="420" cy="45" r="2" fill="#FFFFFF"/>
        <circle cx="90" cy="220" r="1.5" fill="#FFFFFF"/>
        <circle cx="260" cy="260" r="2" fill="#FFFFFF"/>
        <circle cx="390" cy="210" r="2.5" fill="#BAE6FD"/>
        <!-- Planet -->
        <circle cx="360" cy="110" r="38" fill="#8B5CF6"/>
        <ellipse cx="360" cy="110" rx="62" ry="12" fill="none" stroke="#C4B5FD" stroke-width="5" transform="rotate(-18 360 110)"/>
        <!-- Moon -->
        <circle cx="100" cy="280" r="55" fill="#475569"/>
        <circle cx="85" cy="265" r="10" fill="#334155"/>
        <circle cx="115" cy="290" r="14" fill="#334155"/>
      </svg>
    `),
  },
  {
    id: 'bg-classroom',
    name: 'Classroom',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <rect width="480" height="270" fill="#FEF3C7"/>
        <rect x="0" y="270" width="480" height="90" fill="#D97706"/>
        <!-- Chalkboard -->
        <rect x="90" y="40" width="300" height="150" rx="6" fill="#14532D" stroke="#78350F" stroke-width="8"/>
        <text x="240" y="122" font-family="sans-serif" font-size="24" fill="#FFFFFF" text-anchor="middle" opacity="0.85">CodeCanvas 101</text>
        <!-- Desk -->
        <rect x="170" y="235" width="140" height="16" rx="4" fill="#B45309"/>
        <rect x="185" y="251" width="12" height="50" fill="#78350F"/>
        <rect x="283" y="251" width="12" height="50" fill="#78350F"/>
      </svg>
    `),
  },
  {
    id: 'bg-playground',
    name: 'Playground',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <rect width="480" height="250" fill="#93C5FD"/>
        <circle cx="70" cy="60" r="26" fill="#FDE047"/>
        <rect x="0" y="250" width="480" height="110" fill="#86EFAC"/>
        <!-- Swing set -->
        <line x1="80" y1="260" x2="120" y2="120" stroke="#EF4444" stroke-width="6"/>
        <line x1="160" y1="260" x2="120" y2="120" stroke="#EF4444" stroke-width="6"/>
        <line x1="120" y1="120" x2="220" y2="120" stroke="#EF4444" stroke-width="6"/>
        <line x1="220" y1="120" x2="200" y2="260" stroke="#EF4444" stroke-width="6"/>
        <line x1="170" y1="120" x2="170" y2="210" stroke="#475569" stroke-width="2"/>
        <rect x="155" y="210" width="30" height="6" rx="2" fill="#FACC15"/>
      </svg>
    `),
  },
  {
    id: 'bg-underwater',
    name: 'Underwater World',
    type: 'preset',
    dataUrl: toSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
        <defs>
          <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </linearGradient>
        </defs>
        <rect width="480" height="360" fill="url(#deep)"/>
        <rect x="0" y="310" width="480" height="50" fill="#FDE68A"/>
        <!-- Bubbles -->
        <circle cx="90" cy="140" r="8" fill="none" stroke="#BAE6FD" stroke-width="2"/>
        <circle cx="105" cy="100" r="5" fill="none" stroke="#BAE6FD" stroke-width="2"/>
        <circle cx="380" cy="160" r="10" fill="none" stroke="#BAE6FD" stroke-width="2"/>
        <circle cx="365" cy="110" r="6" fill="none" stroke="#BAE6FD" stroke-width="2"/>
        <!-- Seaweed -->
        <path d="M50 320 Q40 270 55 240 Q65 210 50 180" stroke="#22C55E" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M420 320 Q435 280 415 240 Q405 210 420 190" stroke="#16A34A" stroke-width="10" fill="none" stroke-linecap="round"/>
      </svg>
    `),
  },
];
