import { useState, type FormEvent } from "react";

import {
  type CreateBranchRequest,
  type UpdateBranchRequest,
} from "../../../services/business/branchService";
import {
  validateBranchForm,
  type BranchFormErrors,
  type BranchFormValues,
} from "../../../utils/branchForm";

interface BranchFormProps {
  mode: "create" | "edit";
  initialValues: BranchFormValues;
  isSubmitting: boolean;
  onSubmit: (data: CreateBranchRequest | UpdateBranchRequest) => void;
  onCancel: () => void;
}

function BranchForm({
  mode,
  initialValues,
  isSubmitting,
  onSubmit,
  onCancel,
}: BranchFormProps) {
  const [values, setValues] = useState<BranchFormValues>(initialValues);
  const [errors, setErrors] = useState<BranchFormErrors>({});
  const isCreate = mode === "create";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const { errors: nextErrors, parsed } = validateBranchForm(values);
    setErrors(nextErrors);

    if (
      nextErrors.name ||
      nextErrors.address ||
      nextErrors.latitude ||
      nextErrors.longitude ||
      parsed.latitude === undefined ||
      parsed.longitude === undefined
    ) {
      return;
    }

    onSubmit(
      isCreate
        ? {
            name: parsed.name,
            address: parsed.address,
            latitude: parsed.latitude,
            longitude: parsed.longitude,
          }
        : {
            name: parsed.name,
            address: parsed.address,
            latitude: parsed.latitude,
            longitude: parsed.longitude,
            isActive: values.isActive,
          }
    );
  };

  const updateField = <K extends keyof BranchFormValues>(
    field: K,
    value: BranchFormValues[K]
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const inputClass = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100 ${
      hasError
        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
        : "border-slate-200 focus:border-brand-500 focus:ring-brand-500/10"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="branch-name" className="block text-sm font-bold text-slate-900">
          Branch name <span className="text-brand-500">*</span>
        </label>
        <input
          id="branch-name"
          type="text"
          required
          maxLength={160}
          autoComplete="organization"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          disabled={isSubmitting}
          placeholder="e.g. Downtown Branch"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "branch-name-error" : undefined}
          className={inputClass(Boolean(errors.name))}
        />
        {errors.name ? (
          <p id="branch-name-error" className="mt-1.5 text-xs font-semibold text-rose-600">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="branch-address" className="block text-sm font-bold text-slate-900">
          Address <span className="text-brand-500">*</span>
        </label>
        <textarea
          id="branch-address"
          rows={3}
          required
          maxLength={510}
          value={values.address}
          onChange={(event) => updateField("address", event.target.value)}
          disabled={isSubmitting}
          placeholder="Street, building, and area details"
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? "branch-address-error" : undefined}
          className={`${inputClass(Boolean(errors.address))} resize-y`}
        />
        {errors.address ? (
          <p id="branch-address-error" className="mt-1.5 text-xs font-semibold text-rose-600">
            {errors.address}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="branch-latitude" className="block text-sm font-bold text-slate-900">
            Latitude <span className="text-brand-500">*</span>
          </label>
          <input
            id="branch-latitude"
            type="number"
            step="any"
            required
            value={values.latitude}
            onChange={(event) => updateField("latitude", event.target.value)}
            disabled={isSubmitting}
            placeholder="e.g. 31.9454"
            aria-invalid={Boolean(errors.latitude)}
            aria-describedby={errors.latitude ? "branch-latitude-error" : undefined}
            className={inputClass(Boolean(errors.latitude))}
          />
          {errors.latitude ? (
            <p id="branch-latitude-error" className="mt-1.5 text-xs font-semibold text-rose-600">
              {errors.latitude}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="branch-longitude" className="block text-sm font-bold text-slate-900">
            Longitude <span className="text-brand-500">*</span>
          </label>
          <input
            id="branch-longitude"
            type="number"
            step="any"
            required
            value={values.longitude}
            onChange={(event) => updateField("longitude", event.target.value)}
            disabled={isSubmitting}
            placeholder="e.g. 35.9284"
            aria-invalid={Boolean(errors.longitude)}
            aria-describedby={errors.longitude ? "branch-longitude-error" : undefined}
            className={inputClass(Boolean(errors.longitude))}
          />
          {errors.longitude ? (
            <p id="branch-longitude-error" className="mt-1.5 text-xs font-semibold text-rose-600">
              {errors.longitude}
            </p>
          ) : null}
        </div>
      </div>

      {!isCreate ? (
        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
          <span>
            <span className="block text-sm font-bold text-slate-900">Active status</span>
            <span className="mt-0.5 block text-xs text-slate-500">
              Disable this branch to pause orders from this location.
            </span>
          </span>
          <input
            type="checkbox"
            name="isActive"
            checked={values.isActive}
            onChange={(event) => updateField("isActive", event.target.checked)}
            disabled={isSubmitting}
            className="h-5 w-5 shrink-0 accent-brand-500"
          />
        </label>
      ) : null}

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
        >
          {isSubmitting
            ? "Saving..."
            : isCreate
              ? "Create Branch"
              : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default BranchForm;
