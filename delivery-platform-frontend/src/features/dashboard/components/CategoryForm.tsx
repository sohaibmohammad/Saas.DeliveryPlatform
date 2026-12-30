import { useState, type FormEvent } from "react";

import {
  CATEGORY_NAME_MAX_LENGTH,
  validateCategoryName,
} from "../../../utils/categoryForm";

interface CategoryFormProps {
  mode: "create" | "edit";
  initialName: string;
  isSubmitting: boolean;
  onSubmit: (name: string) => void;
  onCancel: () => void;
}

function CategoryForm({
  mode,
  initialName,
  isSubmitting,
  onSubmit,
  onCancel,
}: CategoryFormProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | undefined>(undefined);
  const isCreate = mode === "create";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationError = validateCategoryName(name);
    setError(validationError);
    if (validationError) return;

    onSubmit(name.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="category-name" className="block text-sm font-bold text-slate-900">
          Category name <span className="text-brand-500">*</span>
        </label>
        <input
          id="category-name"
          type="text"
          required
          maxLength={CATEGORY_NAME_MAX_LENGTH + 20}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError(undefined);
          }}
          disabled={isSubmitting}
          placeholder="e.g. Drinks"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "category-name-error" : undefined}
          className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100 ${
            error
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
              : "border-slate-200 focus:border-brand-500 focus:ring-brand-500/10"
          }`}
        />
        {error ? (
          <p id="category-name-error" className="mt-1.5 text-xs font-semibold text-rose-600">
            {error}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
        >
          {isSubmitting ? "Saving..." : isCreate ? "Create Category" : "Save Changes"}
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

export default CategoryForm;
