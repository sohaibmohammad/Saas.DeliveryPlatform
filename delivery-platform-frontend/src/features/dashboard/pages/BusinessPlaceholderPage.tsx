import { Link } from "react-router-dom";

import type { ComponentType, SVGProps } from "react";

import { ArrowRightIcon, GridIcon } from "../../../components/common/Icons";
import { BUSINESS_HOME } from "../../../utils/businessPaths";

interface BusinessPlaceholderPageProps {
  title: string;
  description: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}

function BusinessPlaceholderPage({
  title,
  description,
  icon: Icon = GridIcon,
}: BusinessPlaceholderPageProps) {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
      <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
        <Icon className="h-6 w-6" />
      </span>
      <span className="mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-navy-400">
        Coming in a later phase
      </span>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
        {description}
      </p>
      <Link
        to={BUSINESS_HOME}
        className="group mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
      >
        Back to Overview
        <ArrowRightIcon className="h-4 w-4 text-white" />
      </Link>
    </section>
  );
}

export default BusinessPlaceholderPage;
