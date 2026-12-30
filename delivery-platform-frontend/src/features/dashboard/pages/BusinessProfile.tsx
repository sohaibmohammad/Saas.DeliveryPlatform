import { useEffect, useState, type FormEvent } from "react";

import businessService, {
  BUSINESS_TYPE,
  type BusinessResponse,
} from "../../../services/business/businessService";
import { getApiErrorMessage } from "../../../utils/apiError";

type ViewMode = "view" | "edit";

interface BusinessFormValues {
  name: string;
  description: string;
  isActive: boolean;
}

interface BusinessFormErrors {
  name?: string;
  description?: string;
}

interface Feedback {
  tone: "success" | "error";
  text: string;
}

const NAME_MAX_LENGTH = 100;
const DESCRIPTION_MAX_LENGTH = 1000;

function formatCreatedDate(createdAt: string): string {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return createdAt;
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function validateBusinessForm(values: BusinessFormValues): BusinessFormErrors {
  const errors: BusinessFormErrors = {};
  const name = values.name.trim();

  if (!name) {
    errors.name = "Restaurant name is required.";
  } else if (name.length > NAME_MAX_LENGTH) {
    errors.name = `Restaurant name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }

  if (values.description.trim().length > DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer.`;
  }

  return errors;
}

function FeedbackBanner({ feedback }: { feedback: Feedback }) {
  return (
    <div
      role="status"
      className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
        feedback.tone === "success"
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-rose-200 bg-rose-50 text-rose-800"
      }`}
    >
      {feedback.text}
    </div>
  );
}

interface BusinessFormProps {
  mode: "create" | "edit";
  initialValues: BusinessFormValues;
  errors: BusinessFormErrors;
  isSubmitting: boolean;
  onChange: (values: BusinessFormValues) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel?: () => void;
}

function BusinessForm({
  mode,
  initialValues,
  errors,
  isSubmitting,
  onChange,
  onSubmit,
  onCancel,
}: BusinessFormProps) {
  const isCreate = mode === "create";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="business-name" className="block text-sm font-bold text-slate-900">
          Restaurant name <span className="text-brand-500">*</span>
        </label>
        <input
          id="business-name"
          name="name"
          type="text"
          required
          maxLength={NAME_MAX_LENGTH + 50}
          autoComplete="organization"
          value={initialValues.name}
          onChange={(event) => onChange({ ...initialValues, name: event.target.value })}
          disabled={isSubmitting}
          placeholder="e.g. Forno Rosso"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "business-name-error" : undefined}
          className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100 ${
            errors.name
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
              : "border-slate-200 focus:border-brand-500 focus:ring-brand-500/10"
          }`}
        />
        {errors.name ? (
          <p id="business-name-error" className="mt-1.5 text-xs font-semibold text-rose-600">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="business-description" className="block text-sm font-bold text-slate-900">
            Description <span className="font-medium text-slate-400">(optional)</span>
          </label>
          <span className="text-xs text-slate-400">
            {initialValues.description.trim().length}/{DESCRIPTION_MAX_LENGTH}
          </span>
        </div>
        <textarea
          id="business-description"
          name="description"
          rows={4}
          maxLength={DESCRIPTION_MAX_LENGTH + 100}
          value={initialValues.description}
          onChange={(event) =>
            onChange({ ...initialValues, description: event.target.value })
          }
          disabled={isSubmitting}
          placeholder="Tell customers what makes your restaurant special..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "business-description-error" : undefined}
          className={`mt-2 w-full resize-y rounded-xl border px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100 ${
            errors.description
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
              : "border-slate-200 focus:border-brand-500 focus:ring-brand-500/10"
          }`}
        />
        {errors.description ? (
          <p id="business-description-error" className="mt-1.5 text-xs font-semibold text-rose-600">
            {errors.description}
          </p>
        ) : null}
      </div>

      {!isCreate ? (
        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
          <span>
            <span className="block text-sm font-bold text-slate-900">
              Active status
            </span>
            <span className="mt-0.5 block text-xs text-slate-500">
              Let customers know whether your restaurant is currently active.
            </span>
          </span>
          <input
            type="checkbox"
            name="isActive"
            checked={initialValues.isActive}
            onChange={(event) =>
              onChange({ ...initialValues, isActive: event.target.checked })
            }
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
              ? "Create Restaurant"
              : "Save Changes"}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

function BusinessProfile() {
  const [business, setBusiness] = useState<BusinessResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mode, setMode] = useState<ViewMode>("view");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [formValues, setFormValues] = useState<BusinessFormValues>({
    name: "",
    description: "",
    isActive: true,
  });
  const [formErrors, setFormErrors] = useState<BusinessFormErrors>({});

  useEffect(() => {
    let active = true;
    const load = async () => {
      setIsLoading(true);
      setLoadError(null);
      try {
        const items = await businessService.getMyBusinesses(1, 10);
        if (active) setBusiness(items[0] ?? null);
      } catch (error) {
        if (active) {
          setLoadError(
            getApiErrorMessage(error, "Unable to load your business profile.")
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const handleStartEdit = () => {
    if (!business) return;
    setFormValues({
      name: business.name,
      description: business.description ?? "",
      isActive: business.isActive,
    });
    setFormErrors({});
    setFeedback(null);
    setMode("edit");
  };

  const handleCancelEdit = () => {
    setFormErrors({});
    setMode("view");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const errors = validateBusinessForm(formValues);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const payload = {
      name: formValues.name.trim(),
      description: formValues.description.trim() || null,
      businessType: BUSINESS_TYPE.Restaurant,
    };

    setIsSubmitting(true);
    setFeedback(null);

    try {
      if (!business) {
        const created = await businessService.createBusiness(payload);
        const items = await businessService.getMyBusinesses(1, 10);
        setBusiness(
          items.find((item) => item.id === created.id) ?? items[0] ?? null
        );
        setFormValues({ name: "", description: "", isActive: true });
        setFeedback({
          tone: "success",
          text: "Your restaurant has been created successfully.",
        });
      } else {
        await businessService.updateBusiness(business.id, {
          ...payload,
          isActive: formValues.isActive,
        });
        const items = await businessService.getMyBusinesses(1, 10);
        setBusiness(
          items.find((item) => item.id === business.id) ?? items[0] ?? null
        );
        setMode("view");
        setFeedback({
          tone: "success",
          text: "Your restaurant profile has been updated.",
        });
      }
    } catch (error) {
      setFeedback({
        tone: "error",
        text: getApiErrorMessage(error, "Unable to save your restaurant. Please try again."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
          Business Profile
        </h1>
        <p className="mt-1.5 text-sm text-navy-600">
          Set up and manage your restaurant information and availability.
        </p>
      </div>
      {feedback ? <FeedbackBanner feedback={feedback} /> : null}

        {isLoading ? (
          <section className="animate-pulse rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="h-6 w-48 rounded-lg bg-slate-200" />
            <div className="mt-5 h-4 w-full rounded-lg bg-slate-100" />
            <div className="mt-3 h-4 w-3/4 rounded-lg bg-slate-100" />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="h-16 rounded-xl bg-slate-100" />
              <div className="h-16 rounded-xl bg-slate-100" />
              <div className="h-16 rounded-xl bg-slate-100" />
            </div>
          </section>
        ) : loadError ? (
          <section className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
            <p className="text-base font-bold text-slate-900">
              Could not load your business profile
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-rose-600">
              {loadError}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Try Again
            </button>
          </section>
        ) : business === null ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 border-b border-slate-100 pb-5">
              <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">
                Get started
              </span>
              <h2 className="mt-3 text-xl font-bold text-slate-900">
                Create your restaurant
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                You don&apos;t have a restaurant yet. Add your details below to
                set up your business profile.
              </p>
            </div>
            <BusinessForm
              mode="create"
              initialValues={formValues}
              errors={formErrors}
              isSubmitting={isSubmitting}
              onChange={(values) => {
                setFormValues(values);
                setFormErrors({});
              }}
              onSubmit={(event) => void handleSubmit(event)}
            />
          </section>
        ) : mode === "edit" ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 border-b border-slate-100 pb-5">
              <h2 className="text-xl font-bold text-slate-900">
                Edit restaurant profile
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Update your restaurant name, description, and active status.
              </p>
            </div>
            <BusinessForm
              mode="edit"
              initialValues={formValues}
              errors={formErrors}
              isSubmitting={isSubmitting}
              onChange={(values) => {
                setFormValues(values);
                setFormErrors({});
              }}
              onSubmit={(event) => void handleSubmit(event)}
              onCancel={handleCancelEdit}
            />
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-start gap-4">
                <span
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-500 text-xl font-extrabold text-white shadow-sm shadow-brand-500/25"
                  aria-hidden="true"
                >
                  {business.name.charAt(0).toUpperCase()}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                      {business.name}
                    </h2>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        business.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          business.isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                        aria-hidden="true"
                      />
                      {business.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
                    Restaurant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleStartEdit}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              >
                Edit
              </button>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Description
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
                {business.description || "No description provided."}
              </p>
            </div>

            <dl className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Status
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-slate-900">
                  {business.isActive ? "Active" : "Inactive"}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Created date
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-slate-900">
                  {formatCreatedDate(business.createdAt)}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Business type
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-slate-900">
                  Restaurant
                </dd>
              </div>
            </dl>
          </section>
        )}
    </div>
  );
}

export default BusinessProfile;
