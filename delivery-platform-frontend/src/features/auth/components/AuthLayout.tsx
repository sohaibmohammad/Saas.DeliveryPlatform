import type { ReactNode } from "react";
import { BrandMark } from "./AuthIcons";

const CURRENT_YEAR = new Date().getFullYear();

type BrandPanelProps = {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  description: string;
};

export function BrandPanel({
  imageSrc,
  imageAlt,
  eyebrow,
  headline,
  headlineAccent,
  description,
}: BrandPanelProps) {
  return (
    <aside className="relative hidden overflow-hidden bg-[#1C1410] lg:flex lg:min-h-screen">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-[#1C1410]/92" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/45 via-[#1C1410]/10 to-transparent" />

      <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
        <div className="flex items-center gap-3">
          <BrandMark light />
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">DeliveryPlatform</p>
            <p className="text-xs font-medium tracking-[0.18em] text-white/60 uppercase">Fresh. Fast. Local.</p>
          </div>
        </div>

        <div className="max-w-xl">
          <p className="dp-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            {eyebrow}
          </p>
          <h2 className="dp-fade-up-delay-1 mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white xl:text-[3.5rem]">
            {headline}
            <span className="mt-1 block text-orange-300">{headlineAccent}</span>
          </h2>
          <p className="dp-fade-up-delay-2 mt-5 max-w-md text-base leading-relaxed text-white/78 xl:text-lg">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-orange-400 text-xs font-bold text-white ring-2 ring-[#1C1410]/40">A</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 text-xs font-bold text-amber-900 ring-2 ring-[#1C1410]/40">M</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-300 text-xs font-bold text-rose-900 ring-2 ring-[#1C1410]/40">J</span>
              </div>
              <div>
                <p className="font-semibold text-white">10k+ happy customers</p>
                <p className="text-xs text-white/60">and growing every day</p>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-white/15 sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-amber-400" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-semibold text-white">4.9</span>
              <span className="text-white/60">average rating</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-white/45">© {CURRENT_YEAR} DeliveryPlatform. All rights reserved.</p>
      </div>
    </aside>
  );
}

type AuthShellProps = {
  brand: BrandPanelProps;
  mobileImageSrc: string;
  mobileImageAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({
  brand,
  mobileImageSrc,
  mobileImageAlt,
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#FFF9F3] lg:grid lg:grid-cols-2">
      <BrandPanel {...brand} />
      <main className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-10 sm:px-10 lg:px-16 xl:px-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-orange-100/70 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 left-10 h-56 w-56 rounded-full bg-amber-100/60 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-[460px]">
          <div className="mb-8 lg:hidden">
            <div className="mb-5 flex items-center gap-3">
              <BrandMark />
              <div>
                <p className="text-lg font-semibold tracking-tight text-[#242424]">DeliveryPlatform</p>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#F97316] uppercase">Fresh. Fast. Local.</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-orange-100/80 shadow-[0_18px_40px_-24px_rgba(36,36,36,0.35)]">
              <img
                src={mobileImageSrc}
                alt={mobileImageAlt}
                className="h-44 w-full object-cover object-center sm:h-56"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/70 via-[#1C1410]/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-semibold text-white">{brand.headline} <span className="text-orange-200">{brand.headlineAccent}</span></p>
              </div>
            </div>
          </div>

          <div className="mb-8 dp-fade-up">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-100">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#242424] sm:text-[2.1rem]">{title}</h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#6B625B]">{subtitle}</p>
          </div>

          <div className="dp-fade-up-delay-1">
            {children}
            {footer}
          </div>
        </div>
      </main>
    </div>
  );
}

export function AuthDivider() {
  return (
    <div className="my-7 flex items-center gap-4">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-stone-200 to-stone-200" aria-hidden="true" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-400">or</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-stone-200 to-stone-200" aria-hidden="true" />
    </div>
  );
}
