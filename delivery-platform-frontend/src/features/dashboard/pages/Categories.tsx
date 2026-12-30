import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import CategoryForm from "../components/CategoryForm";
import {
  ChevronRightIcon,
  EditIcon,
  InfoIcon,
  PlusIcon,
  StorefrontIcon,
  TagIcon,
} from "../../../components/common/Icons";
import businessService from "../../../services/business/businessService";
import categoryService, {
  type CategoryResponse,
  type PagedCategoryResponse,
} from "../../../services/business/categoryService";
import { getApiErrorMessage } from "../../../utils/apiError";
import { BUSINESS_PROFILE } from "../../../utils/businessPaths";

const PAGE_SIZE = 10;

type ViewMode = "view" | "create" | "edit";

interface Feedback {
  tone: "success" | "error";
  text: string;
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

function Categories() {
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [businessLoading, setBusinessLoading] = useState(true);
  const [businessError, setBusinessError] = useState<string | null>(null);

  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [pagination, setPagination] = useState<PagedCategoryResponse | null>(null);
  const [page, setPage] = useState(1);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);

  const [mode, setMode] = useState<ViewMode>("view");
  const [editingCategory, setEditingCategory] = useState<CategoryResponse | null>(null);
  const [formName, setFormName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const loadBusiness = useCallback(async () => {
    setBusinessLoading(true);
    setBusinessError(null);
    try {
      const items = await businessService.getMyBusinesses(1, 10);
      setBusinessId(items[0]?.id ?? null);
    } catch (error) {
      setBusinessError(
        getApiErrorMessage(error, "Unable to load your business information.")
      );
    } finally {
      setBusinessLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async (id: string, targetPage: number) => {
    setCategoriesLoading(true);
    setCategoriesError(null);
    try {
      const result = await categoryService.getCategories(id, targetPage, PAGE_SIZE);
      setCategories(result.items);
      setPagination(result);
    } catch (error) {
      setCategoriesError(
        getApiErrorMessage(error, "Unable to load your categories.")
      );
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => loadBusiness());
  }, [loadBusiness]);

  useEffect(() => {
    if (businessId) void Promise.resolve().then(() => loadCategories(businessId, page));
  }, [businessId, page, loadCategories]);

  const handleStartCreate = () => {
    setEditingCategory(null);
    setFormName("");
    setFeedback(null);
    setMode("create");
  };

  const handleStartEdit = (category: CategoryResponse) => {
    setEditingCategory(category);
    setFormName(category.name);
    setFeedback(null);
    setMode("edit");
  };

  const handleCancelForm = () => {
    setEditingCategory(null);
    setFeedback(null);
    setMode("view");
  };

  const handleSubmit = async (name: string) => {
    if (!businessId || isSubmitting) return;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      if (mode === "create") {
        await categoryService.createCategory(businessId, { name });
        setFeedback({
          tone: "success",
          text: "Category created successfully.",
        });
      } else if (editingCategory) {
        await categoryService.updateCategory(businessId, editingCategory.id, { name });
        setFeedback({
          tone: "success",
          text: "Category updated successfully.",
        });
      }
      setMode("view");
      setEditingCategory(null);
      await loadCategories(businessId, page);
    } catch (error) {
      setFeedback({
        tone: "error",
        text: getApiErrorMessage(error, "Unable to save the category. Please try again."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
            Categories
          </h1>
          <p className="mt-1.5 text-sm text-navy-600">
            Organize your menu into clear categories for customers.
          </p>
        </div>
        {businessId && mode === "view" ? (
          <button
            type="button"
            onClick={handleStartCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
          >
            <PlusIcon className="h-4 w-4 text-white" />
            Add Category
          </button>
        ) : null}
      </div>

      {feedback ? <FeedbackBanner feedback={feedback} /> : null}

      {businessLoading ? (
        <section className="animate-pulse rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="h-6 w-48 rounded-lg bg-slate-200" />
          <div className="mt-4 h-4 w-3/4 rounded-lg bg-slate-100" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="h-28 rounded-xl bg-slate-100" />
            <div className="h-28 rounded-xl bg-slate-100" />
            <div className="h-28 rounded-xl bg-slate-100" />
          </div>
        </section>
      ) : businessError ? (
        <section className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <p className="text-base font-bold text-slate-900">
            Could not load your business
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-rose-600">
            {businessError}
          </p>
          <button
            type="button"
            onClick={() => void loadBusiness()}
            className="mt-5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
          >
            Try Again
          </button>
        </section>
      ) : !businessId ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
            <StorefrontIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-navy-900">
            Create your restaurant first
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
            You need a restaurant profile before adding categories. Head to
            Business Profile to set up your restaurant.
          </p>
          <Link
            to={BUSINESS_PROFILE}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
          >
            Go to Business Profile
            <ChevronRightIcon className="h-4 w-4 text-white" />
          </Link>
        </section>
      ) : mode === "create" ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 border-b border-slate-100 pb-5">
            <h2 className="text-xl font-bold text-slate-900">Add a category</h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Create a new menu category for your restaurant.
            </p>
          </div>
          <CategoryForm
            key="create"
            mode="create"
            initialName={formName}
            isSubmitting={isSubmitting}
            onSubmit={(name) => void handleSubmit(name)}
            onCancel={handleCancelForm}
          />
        </section>
      ) : mode === "edit" && editingCategory ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 border-b border-slate-100 pb-5">
            <h2 className="text-xl font-bold text-slate-900">Edit category</h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Rename {editingCategory.name}.
            </p>
          </div>
          <CategoryForm
            key={editingCategory.id}
            mode="edit"
            initialName={formName}
            isSubmitting={isSubmitting}
            onSubmit={(name) => void handleSubmit(name)}
            onCancel={handleCancelForm}
          />
        </section>
      ) : categoriesError ? (
        <section className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <p className="text-base font-bold text-slate-900">
            Could not load categories
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-rose-600">
            {categoriesError}
          </p>
          <button
            type="button"
            onClick={() => void loadCategories(businessId, page)}
            className="mt-5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
          >
            Try Again
          </button>
        </section>
      ) : categoriesLoading ? (
        <section className="animate-pulse rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="h-6 w-40 rounded-lg bg-slate-200" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="h-28 rounded-xl bg-slate-100" />
            <div className="h-28 rounded-xl bg-slate-100" />
            <div className="h-28 rounded-xl bg-slate-100" />
          </div>
        </section>
      ) : categories.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
            <TagIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-navy-900">
            No categories yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
            Add your first category to start organizing your menu.
          </p>
          <button
            type="button"
            onClick={handleStartCreate}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
          >
            <PlusIcon className="h-4 w-4 text-white" />
            Add Category
          </button>
        </section>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-200"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                  <TagIcon />
                </span>
                <h2 className="mt-4 text-base font-extrabold text-navy-900">
                  {category.name}
                </h2>
                <div className="mt-auto border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(category)}
                    className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-bold text-brand-600 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                  >
                    <EditIcon />
                    Edit Category
                  </button>
                </div>
              </article>
            ))}
          </div>

          {pagination ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-navy-600 shadow-sm">
              <span>
                Showing {categories.length} of {pagination.totalCount} categories
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((current) => current - 1)}
                  disabled={!pagination.hasPrevious || categoriesLoading}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                <span>
                  Page {pagination.pageNumber} of {Math.max(pagination.totalPages, 1)}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((current) => current + 1)}
                  disabled={!pagination.hasNext || categoriesLoading}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          ) : null}
        </>
      )}

      <p className="flex items-center gap-2 text-xs text-navy-400">
        <InfoIcon className="h-3.5 w-3.5" />
        Category names must be unique within your restaurant and up to 100
        characters.
      </p>
    </div>
  );
}

export default Categories;
