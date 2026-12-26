import type { InputHTMLAttributes, ReactNode } from "react";
import { FieldIcon } from "./AuthIcons";

export const INPUT_BASE =
  "block w-full rounded-2xl border bg-white py-3.5 pl-12 pr-4 text-[15px] text-stone-900 placeholder:text-stone-400 shadow-[0_1px_2px_rgba(28,20,16,0.04)] transition duration-200 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-stone-50 disabled:text-stone-500";
export const INPUT_VALID =
  "border-stone-200 hover:border-stone-300 focus:border-orange-500 focus:ring-orange-500/10";
export const INPUT_INVALID =
  "border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-500/10";

type AuthFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  labelExtra?: ReactNode;
  endAdornment?: ReactNode;
};

export function AuthField({
  id,
  label,
  icon,
  error,
  labelExtra,
  endAdornment,
  ...inputProps
}: AuthFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <label htmlFor={id} className="block text-sm font-semibold text-stone-700">
          {label}
        </label>
        {labelExtra}
      </div>
      <div className="group relative">
        <FieldIcon>{icon}</FieldIcon>
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${INPUT_BASE} ${endAdornment ? "pr-12" : ""} ${error ? INPUT_INVALID : INPUT_VALID}`}
          {...inputProps}
        />
        {endAdornment}
      </div>
      {error ? (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600">
          <span className="inline-block h-1 w-1 rounded-full bg-rose-500" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function AuthNotice({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: ReactNode;
}) {
  const styles =
    tone === "error"
      ? "border-rose-200 bg-rose-50 text-rose-800"
      : "border-emerald-200 bg-emerald-50 text-emerald-800";
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`mb-6 flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm ${styles}`}
    >
      {children}
    </div>
  );
}
