import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const iconBase = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function BrandMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/30 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4.5 7.5 12 12l7.5-4.5L12 3Z" />
        <path d="M4.5 16.5 12 21l7.5-4.5" />
        <path d="M4.5 12 12 16.5 19.5 12" />
      </svg>
    </span>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4 fill-amber-400 text-amber-400" {...props}>
      <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function BikeIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <circle cx="5.5" cy="17.5" r="3" />
      <circle cx="18.5" cy="17.5" r="3" />
      <path d="M8.5 17.5h5l3-8h-4" />
      <path d="M12.5 9.5 11 6.5H8" />
      <path d="M15.5 6.5h2.5" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" {...props}>
      <path d="M4 12h15m0 0-5-5m5 5-5 5" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M20 12H5m0 0 5-5m-5 5 5 5" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M4 7h16M10 4h4M6 7l1 13h10l1-13" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export function ShoppingBagIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function TagIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M20 13 12.5 20.5a2 2 0 0 1-2.8 0L3 13.8V4h9.8l7.2 7.2a1.3 1.3 0 0 1 0 1.8Z" />
      <circle cx="7.5" cy="8.5" r="1.2" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M5 5 19 19M19 5 5 19" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function LogOutIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

export function ReceiptIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M12 20.5s-7.5-4.6-9.2-9A5.1 5.1 0 0 1 12 7.2a5.1 5.1 0 0 1 9.2 4.3c-1.7 4.4-9.2 9-9.2 9Z" />
    </svg>
  );
}

export function FlameIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M12 22c4 0 7-2.8 7-6.8 0-3.5-2.2-6.4-4.5-8.7-.4 2-1.5 3.3-2.8 3.9.3-3-1-5.8-3.7-7.4.4 3.6-.8 5.7-2.3 7.6A8 8 0 0 0 5 15.2C5 19.2 8 22 12 22Z" />
    </svg>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M4 7h16M4 17h16" />
      <circle cx="9" cy="7" r="2" fill="white" />
      <circle cx="15" cy="17" r="2" fill="white" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-3.5 w-3.5" {...props}>
      <path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z" />
      <path d="M4 20c4-5 8-8 13-11" />
    </svg>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <rect x="3" y="9" width="18" height="12" rx="2" />
      <path d="M3 13h18M12 9v12" />
      <path d="M12 9S9.5 3.5 7.5 5.2C5.8 6.7 8.2 9 12 9Zm0 0s2.5-5.5 4.5-3.8C18.2 6.7 15.8 9 12 9Z" />
    </svg>
  );
}

export function PackageIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z" />
      <path d="M3 7.5 12 12l9-4.5M12 12v9" />
    </svg>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M4 20h4l11-11a2.1 2.1 0 0 0-3-3L5 17v3Z" />
      <path d="m13.5 6.5 4 4" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="7.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function StorefrontIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M3 10 4.5 4h15L21 10" />
      <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 13v7h14v-7" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

export function BranchesIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M4 21V6l6-3 6 3v15" />
      <path d="M16 10h4v11" />
      <path d="M2 21h20" />
      <path d="M7 9h2M7 13h2M7 17h2M18 14h.01M18 17h.01" />
    </svg>
  );
}

export function InventoryIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" />
      <path d="M3 7.5 12 12l9-4.5" />
      <path d="M12 12v9" />
      <path d="M7.5 5.25 16.5 9.75" />
    </svg>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21a2 2 0 1 1-4 0v-.04a1.7 1.7 0 0 0-1-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3a2 2 0 1 1 0-4h.04a1.7 1.7 0 0 0 1.56-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3a2 2 0 1 1 4 0v.04a1.7 1.7 0 0 0 1 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.56 1H21a2 2 0 1 1 0 4h-.04a1.7 1.7 0 0 0-1.56 1Z" />
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </svg>
  );
}

export function PanelLeftIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-5 w-5" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
    </svg>
  );
}

export function TrendingUpIcon(props: IconProps) {
  return (
    <svg {...iconBase} className="h-4 w-4" {...props}>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  );
}
