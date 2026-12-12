import type { Costume, Sprite } from '../types/project';

const toSvgDataUrl = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

export interface SpriteTemplate {
  key: string;
  name: string;
  costumes: Costume[];
}

export const SPRITE_TEMPLATES: SpriteTemplate[] = [
  {
    key: 'cat',
    name: 'Cat',
    costumes: [
      {
        id: 'cat-1',
        name: 'Cat Walk 1',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <g>
              <!-- Tail -->
              <path d="M22 68 Q8 55 15 40" stroke="#FF8C1A" stroke-width="7" fill="none" stroke-linecap="round"/>
              <!-- Body -->
              <ellipse cx="50" cy="68" rx="22" ry="18" fill="#FFAB19"/>
              <ellipse cx="50" cy="70" rx="13" ry="11" fill="#FFF3D6"/>
              <!-- Legs -->
              <rect x="35" y="80" width="8" height="14" rx="4" fill="#FF8C1A"/>
              <rect x="57" y="80" width="8" height="14" rx="4" fill="#FF8C1A"/>
              <!-- Head -->
              <circle cx="50" cy="38" r="22" fill="#FFAB19"/>
              <!-- Ears -->
              <polygon points="30,26 26,6 42,18" fill="#FF8C1A"/>
              <polygon points="70,26 74,6 58,18" fill="#FF8C1A"/>
              <polygon points="31,22 29,11 39,18" fill="#FFB8C6"/>
              <polygon points="69,22 71,11 61,18" fill="#FFB8C6"/>
              <!-- Eyes -->
              <circle cx="42" cy="36" r="4.5" fill="#1E293B"/>
              <circle cx="58" cy="36" r="4.5" fill="#1E293B"/>
              <circle cx="43.5" cy="34.5" r="1.5" fill="#FFFFFF"/>
              <circle cx="59.5" cy="34.5" r="1.5" fill="#FFFFFF"/>
              <!-- Nose & Mouth -->
              <polygon points="47,42 53,42 50,46" fill="#FF6B8B"/>
              <path d="M44 48 Q50 53 56 48" stroke="#1E293B" stroke-width="2" fill="none" stroke-linecap="round"/>
              <!-- Whiskers -->
              <line x1="25" y1="40" x2="36" y2="42" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
              <line x1="25" y1="46" x2="36" y2="45" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
              <line x1="75" y1="40" x2="64" y2="42" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
              <line x1="75" y1="46" x2="64" y2="45" stroke="#1E293B" stroke-width="1.5" stroke-linecap="round"/>
            </g>
          </svg>
        `),
      },
      {
        id: 'cat-2',
        name: 'Cat Walk 2',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <g>
              <path d="M22 65 Q10 48 20 35" stroke="#FF8C1A" stroke-width="7" fill="none" stroke-linecap="round"/>
              <ellipse cx="50" cy="66" rx="22" ry="18" fill="#FFAB19"/>
              <ellipse cx="50" cy="68" rx="13" ry="11" fill="#FFF3D6"/>
              <rect x="30" y="78" width="8" height="14" rx="4" transform="rotate(18 34 78)" fill="#FF8C1A"/>
              <rect x="60" y="78" width="8" height="14" rx="4" transform="rotate(-18 64 78)" fill="#FF8C1A"/>
              <circle cx="50" cy="36" r="22" fill="#FFAB19"/>
              <polygon points="30,24 26,4 42,16" fill="#FF8C1A"/>
              <polygon points="70,24 74,4 58,16" fill="#FF8C1A"/>
              <polygon points="31,20 29,9 39,16" fill="#FFB8C6"/>
              <polygon points="69,20 71,9 61,16" fill="#FFB8C6"/>
              <circle cx="42" cy="34" r="4.5" fill="#1E293B"/>
              <circle cx="58" cy="34" r="4.5" fill="#1E293B"/>
              <circle cx="43.5" cy="32.5" r="1.5" fill="#FFFFFF"/>
              <circle cx="59.5" cy="32.5" r="1.5" fill="#FFFFFF"/>
              <polygon points="47,40 53,40 50,44" fill="#FF6B8B"/>
              <path d="M44 46 Q50 52 56 46" stroke="#1E293B" stroke-width="2" fill="none" stroke-linecap="round"/>
            </g>
          </svg>
        `),
      },
    ],
  },
  {
    key: 'dog',
    name: 'Dog',
    costumes: [
      {
        id: 'dog-1',
        name: 'Dog Stand',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <path d="M22 64 Q10 52 16 42" stroke="#92400E" stroke-width="7" fill="none" stroke-linecap="round"/>
            <ellipse cx="50" cy="68" rx="24" ry="17" fill="#D97706"/>
            <rect x="33" y="80" width="8" height="14" rx="4" fill="#B45309"/>
            <rect x="59" y="80" width="8" height="14" rx="4" fill="#B45309"/>
            <circle cx="50" cy="38" r="21" fill="#D97706"/>
            <ellipse cx="28" cy="40" rx="7" ry="14" fill="#78350F"/>
            <ellipse cx="72" cy="40" rx="7" ry="14" fill="#78350F"/>
            <ellipse cx="50" cy="44" rx="11" ry="8" fill="#FDE68A"/>
            <circle cx="42" cy="34" r="4" fill="#1E293B"/>
            <circle cx="58" cy="34" r="4" fill="#1E293B"/>
            <ellipse cx="50" cy="41" rx="4" ry="3" fill="#1E293B"/>
            <path d="M45 47 Q50 51 55 47" stroke="#1E293B" stroke-width="2" fill="none"/>
          </svg>
        `),
      },
      {
        id: 'dog-2',
        name: 'Dog Happy',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <path d="M22 60 Q12 45 20 35" stroke="#92400E" stroke-width="7" fill="none" stroke-linecap="round"/>
            <ellipse cx="50" cy="66" rx="24" ry="17" fill="#D97706"/>
            <rect x="30" y="77" width="8" height="14" rx="4" transform="rotate(15 34 77)" fill="#B45309"/>
            <rect x="61" y="77" width="8" height="14" rx="4" transform="rotate(-15 65 77)" fill="#B45309"/>
            <circle cx="50" cy="36" r="21" fill="#D97706"/>
            <ellipse cx="27" cy="36" rx="7" ry="14" transform="rotate(-10 27 36)" fill="#78350F"/>
            <ellipse cx="73" cy="36" rx="7" ry="14" transform="rotate(10 73 36)" fill="#78350F"/>
            <ellipse cx="50" cy="42" rx="11" ry="8" fill="#FDE68A"/>
            <circle cx="42" cy="32" r="4" fill="#1E293B"/>
            <circle cx="58" cy="32" r="4" fill="#1E293B"/>
            <ellipse cx="50" cy="39" rx="4" ry="3" fill="#1E293B"/>
            <ellipse cx="50" cy="47" rx="4" ry="5" fill="#FB7185"/>
          </svg>
        `),
      },
    ],
  },
  {
    key: 'robot',
    name: 'Robot',
    costumes: [
      {
        id: 'robot-1',
        name: 'Robot Idle',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <line x1="50" y1="8" x2="50" y2="20" stroke="#64748B" stroke-width="3"/>
            <circle cx="50" cy="8" r="5" fill="#EF4444"/>
            <rect x="28" y="20" width="44" height="32" rx="8" fill="#3B82F6"/>
            <rect x="34" y="27" width="32" height="14" rx="4" fill="#0F172A"/>
            <circle cx="42" cy="34" r="4" fill="#38BDF8"/>
            <circle cx="58" cy="34" r="4" fill="#38BDF8"/>
            <rect x="30" y="55" width="40" height="28" rx="6" fill="#60A5FA"/>
            <rect x="40" y="62" width="20" height="12" rx="3" fill="#E0F2FE"/>
            <rect x="18" y="58" width="10" height="20" rx="4" fill="#94A3B8"/>
            <rect x="72" y="58" width="10" height="20" rx="4" fill="#94A3B8"/>
            <rect x="35" y="83" width="10" height="12" rx="3" fill="#475569"/>
            <rect x="55" y="83" width="10" height="12" rx="3" fill="#475569"/>
          </svg>
        `),
      },
      {
        id: 'robot-2',
        name: 'Robot Glow',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <line x1="50" y1="8" x2="50" y2="20" stroke="#64748B" stroke-width="3"/>
            <circle cx="50" cy="8" r="6" fill="#FACC15"/>
            <rect x="28" y="20" width="44" height="32" rx="8" fill="#2563EB"/>
            <rect x="34" y="27" width="32" height="14" rx="4" fill="#0F172A"/>
            <circle cx="42" cy="34" r="4.5" fill="#4ADE80"/>
            <circle cx="58" cy="34" r="4.5" fill="#4ADE80"/>
            <rect x="30" y="55" width="40" height="28" rx="6" fill="#3B82F6"/>
            <rect x="40" y="62" width="20" height="12" rx="3" fill="#FEF08A"/>
            <rect x="16" y="48" width="10" height="20" rx="4" transform="rotate(-25 21 58)" fill="#94A3B8"/>
            <rect x="74" y="48" width="10" height="20" rx="4" transform="rotate(25 79 58)" fill="#94A3B8"/>
            <rect x="35" y="83" width="10" height="12" rx="3" fill="#475569"/>
            <rect x="55" y="83" width="10" height="12" rx="3" fill="#475569"/>
          </svg>
        `),
      },
    ],
  },
  {
    key: 'dinosaur',
    name: 'Dinosaur',
    costumes: [
      {
        id: 'dino-1',
        name: 'Dino 1',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <path d="M18 72 Q30 78 40 70" stroke="#16A34A" stroke-width="12" fill="none" stroke-linecap="round"/>
            <ellipse cx="48" cy="65" rx="20" ry="20" fill="#22C55E"/>
            <ellipse cx="52" cy="67" rx="11" ry="13" fill="#BBF7D0"/>
            <circle cx="56" cy="32" r="18" fill="#22C55E"/>
            <ellipse cx="68" cy="35" rx="12" ry="10" fill="#22C55E"/>
            <polygon points="38,20 44,10 48,20" fill="#15803D"/>
            <polygon points="32,32 38,24 42,34" fill="#15803D"/>
            <circle cx="60" cy="28" r="3.5" fill="#1E293B"/>
            <circle cx="61" cy="27" r="1.2" fill="#FFFFFF"/>
            <path d="M62 40 Q70 43 75 39" stroke="#1E293B" stroke-width="2" fill="none"/>
            <rect x="36" y="80" width="9" height="14" rx="4" fill="#16A34A"/>
            <rect x="52" y="80" width="9" height="14" rx="4" fill="#16A34A"/>
          </svg>
        `),
      },
      {
        id: 'dino-2',
        name: 'Dino 2',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <path d="M18 68 Q30 76 40 68" stroke="#16A34A" stroke-width="12" fill="none" stroke-linecap="round"/>
            <ellipse cx="48" cy="63" rx="20" ry="20" fill="#22C55E"/>
            <ellipse cx="52" cy="65" rx="11" ry="13" fill="#BBF7D0"/>
            <circle cx="56" cy="30" r="18" fill="#22C55E"/>
            <ellipse cx="68" cy="33" rx="12" ry="10" fill="#22C55E"/>
            <polygon points="38,18 44,8 48,18" fill="#15803D"/>
            <circle cx="60" cy="26" r="3.5" fill="#1E293B"/>
            <rect x="33" y="78" width="9" height="14" rx="4" transform="rotate(15 37 78)" fill="#16A34A"/>
            <rect x="55" y="78" width="9" height="14" rx="4" transform="rotate(-15 59 78)" fill="#16A34A"/>
          </svg>
        `),
      },
    ],
  },
  {
    key: 'alien',
    name: 'Alien',
    costumes: [
      {
        id: 'alien-1',
        name: 'Alien 1',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <line x1="40" y1="12" x2="44" y2="24" stroke="#8B5CF6" stroke-width="3"/>
            <line x1="60" y1="12" x2="56" y2="24" stroke="#8B5CF6" stroke-width="3"/>
            <circle cx="40" cy="10" r="4" fill="#34D399"/>
            <circle cx="60" cy="10" r="4" fill="#34D399"/>
            <ellipse cx="50" cy="38" rx="22" ry="18" fill="#A78BFA"/>
            <ellipse cx="41" cy="36" rx="5" ry="7" fill="#0F172A"/>
            <ellipse cx="59" cy="36" rx="5" ry="7" fill="#0F172A"/>
            <circle cx="42" cy="34" r="1.8" fill="#FFFFFF"/>
            <circle cx="60" cy="34" r="1.8" fill="#FFFFFF"/>
            <path d="M44 47 Q50 51 56 47" stroke="#0F172A" stroke-width="2" fill="none"/>
            <ellipse cx="50" cy="68" rx="16" ry="18" fill="#8B5CF6"/>
            <rect x="38" y="82" width="8" height="12" rx="4" fill="#7C3AED"/>
            <rect x="54" y="82" width="8" height="12" rx="4" fill="#7C3AED"/>
          </svg>
        `),
      },
      {
        id: 'alien-2',
        name: 'Alien 2',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <line x1="38" y1="10" x2="44" y2="24" stroke="#8B5CF6" stroke-width="3"/>
            <line x1="62" y1="10" x2="56" y2="24" stroke="#8B5CF6" stroke-width="3"/>
            <circle cx="38" cy="8" r="5" fill="#FACC15"/>
            <circle cx="62" cy="8" r="5" fill="#FACC15"/>
            <ellipse cx="50" cy="36" rx="22" ry="18" fill="#A78BFA"/>
            <ellipse cx="41" cy="34" rx="5" ry="7" fill="#0F172A"/>
            <ellipse cx="59" cy="34" rx="5" ry="7" fill="#0F172A"/>
            <circle cx="50" cy="46" r="4" fill="#0F172A"/>
            <ellipse cx="50" cy="66" rx="16" ry="18" fill="#8B5CF6"/>
            <rect x="35" y="80" width="8" height="12" rx="4" transform="rotate(12 39 80)" fill="#7C3AED"/>
            <rect x="57" y="80" width="8" height="12" rx="4" transform="rotate(-12 61 80)" fill="#7C3AED"/>
          </svg>
        `),
      },
    ],
  },
  {
    key: 'butterfly',
    name: 'Butterfly',
    costumes: [
      {
        id: 'butterfly-1',
        name: 'Wings Open',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <ellipse cx="32" cy="38" rx="20" ry="16" fill="#EC4899"/>
            <ellipse cx="68" cy="38" rx="20" ry="16" fill="#EC4899"/>
            <ellipse cx="34" cy="64" rx="15" ry="13" fill="#F472B6"/>
            <ellipse cx="66" cy="64" rx="15" ry="13" fill="#F472B6"/>
            <circle cx="30" cy="36" r="6" fill="#FDE047"/>
            <circle cx="70" cy="36" r="6" fill="#FDE047"/>
            <ellipse cx="50" cy="52" rx="5" ry="22" fill="#312E81"/>
            <path d="M48 32 Q42 18 36 20" stroke="#312E81" stroke-width="2" fill="none"/>
            <path d="M52 32 Q58 18 64 20" stroke="#312E81" stroke-width="2" fill="none"/>
          </svg>
        `),
      },
      {
        id: 'butterfly-2',
        name: 'Wings Closed',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <ellipse cx="42" cy="40" rx="10" ry="18" fill="#EC4899"/>
            <ellipse cx="58" cy="40" rx="10" ry="18" fill="#EC4899"/>
            <ellipse cx="43" cy="64" rx="8" ry="12" fill="#F472B6"/>
            <ellipse cx="57" cy="64" rx="8" ry="12" fill="#F472B6"/>
            <ellipse cx="50" cy="52" rx="5" ry="22" fill="#312E81"/>
            <path d="M48 32 Q42 18 36 20" stroke="#312E81" stroke-width="2" fill="none"/>
            <path d="M52 32 Q58 18 64 20" stroke="#312E81" stroke-width="2" fill="none"/>
          </svg>
        `),
      },
    ],
  },
  {
    key: 'ball',
    name: 'Ball',
    costumes: [
      {
        id: 'ball-1',
        name: 'Yellow Ball',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="34" fill="#FACC15" stroke="#EAB308" stroke-width="4"/>
            <path d="M22 38 Q50 55 78 38" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
            <circle cx="38" cy="34" r="7" fill="#FFFFFF" opacity="0.5"/>
          </svg>
        `),
      },
      {
        id: 'ball-2',
        name: 'Blue Ball',
        dataUrl: toSvgDataUrl(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="34" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
            <path d="M22 38 Q50 55 78 38" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
            <circle cx="38" cy="34" r="7" fill="#FFFFFF" opacity="0.5"/>
          </svg>
        `),
      },
    ],
  },
];

export function createSpriteFromTemplate(
  templateKey: string,
  overrides: Partial<Sprite> = {}
): Sprite {
  const tpl = SPRITE_TEMPLATES.find((t) => t.key === templateKey) || SPRITE_TEMPLATES[0];
  return {
    id: `sprite-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: tpl.name,
    x: 0,
    y: 0,
    direction: 90,
    size: 100,
    visible: true,
    costumeIndex: 0,
    costumes: tpl.costumes.map((c) => ({ ...c })),
    speechBubble: null,
    workspaceState: null,
    ...overrides,
  };
}
