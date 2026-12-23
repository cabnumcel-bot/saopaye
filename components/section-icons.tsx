import type { ReactNode } from "react";

export type SectionId =
  | "market"
  | "hotels"
  | "education"
  | "travel"
  | "daily"
  | "sport"
  | "sao"
  | "sne"
  | "ste"
  | "airtel"
  | "moov"
  | "health";

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function Star({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.45;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
  return <polygon points={pts} fill="#FFC107" stroke="#B88700" strokeWidth="0.8" />;
}

function MarketIcon() {
  return (
    <Svg>
      <circle cx="22" cy="22" r="8" fill="#E53935" />
      <path d="M22 14c0-3 2-5 5-5-1 3-2 5-5 5z" fill="#178A3C" />
      <circle cx="38" cy="22" r="8" fill="#FB8C00" />
      <circle cx="30" cy="16" r="7" fill="#7B1FA2" />
      <path d="M8 28h48l-6 26a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3z" fill="#A9692B" />
      <path d="M12 36h40M14 44h36M24 28l2 29M34 28v29M44 28l-2 29" stroke="#6E3F12" strokeWidth="1.6" fill="none" />
      <rect x="6" y="26" width="52" height="5" rx="2.5" fill="#8A531C" />
    </Svg>
  );
}

function HotelIcon() {
  const windows = [0, 1, 2].flatMap((row) =>
    [0, 1, 2].map((col) => (
      <rect key={`${row}-${col}`} x={18 + col * 10} y={22 + row * 10} width="6" height="6" rx="1" fill="#FFFFFF" />
    )),
  );
  return (
    <Svg>
      <Star cx={20} cy={9} r={6} />
      <Star cx={32} cy={7} r={7} />
      <Star cx={44} cy={9} r={6} />
      <rect x="12" y="16" width="40" height="42" rx="2" fill="#2B5CFF" />
      {windows}
      <rect x="27" y="48" width="10" height="10" rx="1" fill="#FFC107" />
    </Svg>
  );
}

function EducationIcon() {
  return (
    <Svg>
      <rect x="8" y="46" width="48" height="8" rx="1.5" fill="#D32F2F" />
      <rect x="12" y="38" width="42" height="8" rx="1.5" fill="#1976D2" />
      <rect x="10" y="54" width="46" height="4" rx="1" fill="#F5F5F5" stroke="#9E9E9E" strokeWidth="0.8" />
      <path d="M32 8 6 20l26 12 26-12z" fill="#1F2937" />
      <path d="M16 27v8c0 4 8 7 16 7s16-3 16-7v-8l-16 7z" fill="#374151" />
      <path d="M54 22v14" stroke="#FFC107" strokeWidth="2" />
      <circle cx="54" cy="38" r="2.5" fill="#FFC107" />
    </Svg>
  );
}

function TravelIcon() {
  return (
    <Svg>
      <path
        d="M56 10c-2-2-6-1-9 2l-9 9-20-5-4 4 15 8-7 8-7-1-3 3 8 3 3 8 3-3-1-7 8-7 8 15 4-4-5-20 9-9c3-3 4-7 2-9z"
        fill="#0E6B63"
        transform="translate(-4 -2) scale(0.95)"
      />
      <path d="M6 46h6l3-6h26l5 6h6a3 3 0 0 1 3 3v5H6v-5a3 3 0 0 1 0-3z" fill="#E53935" />
      <path d="M18 40l3-6h16l4 6z" fill="#FFCDD2" />
      <circle cx="18" cy="54" r="5" fill="#1F2937" />
      <circle cx="46" cy="54" r="5" fill="#1F2937" />
      <circle cx="18" cy="54" r="2" fill="#E5E7EB" />
      <circle cx="46" cy="54" r="2" fill="#E5E7EB" />
    </Svg>
  );
}

function DailyIcon() {
  return (
    <Svg>
      <g transform="rotate(45 32 32)">
        <rect x="29" y="14" width="6" height="42" rx="3" fill="#8D5524" />
        <rect x="19" y="8" width="26" height="12" rx="2" fill="#4B5563" />
        <rect x="19" y="8" width="8" height="12" rx="2" fill="#6B7280" />
      </g>
      <g transform="rotate(-45 32 32)">
        <rect x="29" y="22" width="6" height="36" rx="3" fill="#9CA3AF" />
        <circle cx="32" cy="14" r="10" fill="#9CA3AF" />
        <rect x="28" y="2" width="8" height="12" fill="#FFFFFF" />
        <circle cx="32" cy="56" r="4" fill="#9CA3AF" />
      </g>
    </Svg>
  );
}

function SportIcon() {
  const outer = [0, 1, 2, 3, 4].map((i) => {
    const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    return { x: 32 + 14 * Math.cos(a), y: 32 + 14 * Math.sin(a), ex: 32 + 28 * Math.cos(a), ey: 32 + 28 * Math.sin(a) };
  });
  const pentagon = outer.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  return (
    <Svg>
      <circle cx="32" cy="32" r="28" fill="#FFFFFF" stroke="#111827" strokeWidth="2.5" />
      <polygon points={pentagon} fill="#111827" />
      {outer.map((p, i) => (
        <g key={i}>
          <line x1={p.x} y1={p.y} x2={p.ex} y2={p.ey} stroke="#111827" strokeWidth="2" />
          <circle cx={32 + 24 * Math.cos((Math.PI * 2 * i) / 5 - Math.PI / 2)} cy={32 + 24 * Math.sin((Math.PI * 2 * i) / 5 - Math.PI / 2)} r="3.2" fill="#111827" />
        </g>
      ))}
    </Svg>
  );
}

function SaoIcon() {
  return (
    <Svg>
      <circle cx="32" cy="32" r="26" fill="#FFC107" stroke="#B88700" strokeWidth="2" />
      <circle cx="32" cy="32" r="19" fill="none" stroke="#B88700" strokeWidth="1.5" />
      <text x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="800" fill="#5B3A00">
        SAO
      </text>
    </Svg>
  );
}

function PowerIcon() {
  return (
    <Svg>
      <path d="M36 4 14 36h14l-4 24 26-34H35z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
    </Svg>
  );
}

function WaterIcon() {
  return (
    <Svg>
      <path d="M32 6C22 20 14 29 14 40a18 18 0 0 0 36 0C50 29 42 20 32 6z" fill="#0284C7" />
      <path d="M22 40a10 10 0 0 0 8 10" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

function PhoneIcon({ color }: { color: string }) {
  return (
    <Svg>
      <rect x="18" y="4" width="28" height="56" rx="6" fill="#1F2937" />
      <rect x="21" y="11" width="22" height="38" rx="2" fill={color} />
      <circle cx="32" cy="55" r="2.2" fill="#E5E7EB" />
      <text x="32" y="36" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">
        π
      </text>
    </Svg>
  );
}

function HealthIcon() {
  return (
    <Svg>
      <rect x="8" y="8" width="48" height="48" rx="12" fill="#FFFFFF" stroke="#DB2777" strokeWidth="3" />
      <path d="M26 16h12v10h10v12H38v10H26V38H16V26h10z" fill="#DB2777" />
    </Svg>
  );
}

const icons: Record<SectionId, () => ReactNode> = {
  sao: SaoIcon,
  sne: PowerIcon,
  ste: WaterIcon,
  airtel: () => <PhoneIcon color="#E40000" />,
  moov: () => <PhoneIcon color="#EA580C" />,
  health: HealthIcon,
  market: MarketIcon,
  hotels: HotelIcon,
  education: EducationIcon,
  travel: TravelIcon,
  daily: DailyIcon,
  sport: SportIcon,
};

export function SectionIcon({ id }: { id: SectionId }) {
  const Icon = icons[id];
  return (
    <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-surface">
      <Icon />
    </span>
  );
}
