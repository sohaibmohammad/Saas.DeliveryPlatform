import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import BranchForm from "../components/BranchForm";
import {
  BranchesIcon,
  ChevronRightIcon,
  EditIcon,
  InfoIcon,
  MapPinIcon,
  PlusIcon,
  StorefrontIcon,
} from "../../../components/common/Icons";
import businessService from "../../../services/business/businessService";
import branchService, {
  type BranchResponse,
  type CreateBranchRequest,
  type PagedBranchResponse,
  type UpdateBranchRequest,
} from "../../../services/business/branchService";
import { getApiErrorMessage } from "../../../utils/apiError";
import { BUSINESS_PROFILE } from "../../../utils/businessPaths";
import {
  EMPTY_BRANCH_FORM,
  toBranchFormValues,
  type BranchFormValues,
} from "../../../utils/branchForm";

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

function Branches() {
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [businessLoading, setBusinessLoading] = useState(true);
  const [businessError, setBusinessError] = useState<string | null>(null);

  const [branches, setBranches] = useState<BranchResponse[]>([]);
  const [pagination, setPagination] = useState<PagedBranchResponse | null>(null);
  const [page, setPage] = useState(1);
  const [branchesLoading, setBranchesLoading] = useState(false);
  const [branchesError, setBranchesError] = useState<string | null>(null);

  const [mode, setMode] = useState<ViewMode>("view");
  const [editingBranch, setEditingBranch] = useState<BranchResponse | null>(null);
  const [formValues, setFormValues] = useState<BranchFormValues>(EMPTY_BRANCH_FORM);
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

  const loadBranches = useCallback(async (id: string, targetPage: number) => {
    setBranchesLoading(true);
    setBranchesError(null);
    try {
      const result = await branchService.getBranches(id, targetPage, PAGE_SIZE);
      setBranches(result.items);
      setPagination(result);
    } catch (error) {
      setBranchesError(
        getApiErrorMessage(error, "Unable to load your branches.")
      );
    } finally {
      setBranchesLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => loadBusiness());
  }, [loadBusiness]);

  useEffect(() => {
    if (businessId) void Promise.resolve().then(() => loadBranches(businessId, page));
  }, [businessId, page, loadBranches]);

  const handleStartCreate = () => {
    setEditingBranch(null);
    setFormValues(EMPTY_BRANCH_FORM);
    setFeedback(null);
    setMode("create");
  };

  const handleStartEdit = (branch: BranchResponse) => {
    setEditingBranch(branch);
    setFormValues(toBranchFormValues(branch));
    setFeedback(null);
    setMode("edit");
  };

  const handleCancelForm = () => {
    setEditingBranch(null);
    setFeedback(null);
    setMode("view");
  };

  const handleSubmit = async (data: CreateBranchRequest | UpdateBranchRequest) => {
    if (!businessId || isSubmitting) return;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      if (mode === "create") {
        await branchService.createBranch(businessId, data);
        setFeedback({
          tone: "success",
          text: "Branch created successfully.",
        });
      } else if (editingBranch && "isActive" in data) {
        await branchService.updateBranch(businessId, editingBranch.id, data);
        setFeedback({
          tone: "success",
          text: "Branch updated successfully.",
        });
      }
      setMode("view");
      setEditingBranch(null);
      await loadBranches(businessId, page);
    } catch (error) {
      setFeedback({
        tone: "error",
        text: getApiErrorMessage(error, "Unable to save the branch. Please try again."),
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
            Branches
          </h1>
          <p className="mt-1.5 text-sm text-navy-600">
            Manage your restaurant locations, addresses, and availability.
          </p>
        </div>
        {businessId && mode === "view" ? (
          <button
            type="button"
            onClick={handleStartCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
          >
            <PlusIcon className="h-4 w-4 text-white" />
            Add Branch
          </button>
        ) : null}
      </div>

      {feedback ? <FeedbackBanner feedback={feedback} /> : null}

      {businessLoading ? (
        <section className="animate-pulse rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="h-6 w-48 rounded-lg bg-slate-200" />
          <div className="mt-4 h-4 w-3/4 rounded-lg bg-slate-100" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="h-36 rounded-xl bg-slate-100" />
            <div className="h-36 rounded-xl bg-slate-100" />
            <div className="h-36 rounded-xl bg-slate-100" />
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
            You need a restaurant profile before adding branches. Head to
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
            <h2 className="text-xl font-bold text-slate-900">Add a branch</h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Add a new location for your restaurant. New branches start active.
            </p>
          </div>
          <BranchForm
            key="create"
            mode="create"
            initialValues={formValues}
            isSubmitting={isSubmitting}
            onSubmit={(data) => void handleSubmit(data)}
            onCancel={handleCancelForm}
          />
        </section>
      ) : mode === "edit" && editingBranch ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 border-b border-slate-100 pb-5">
            <h2 className="text-xl font-bold text-slate-900">Edit branch</h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Update the details and active status of {editingBranch.name}.
            </p>
          </div>
          <BranchForm
            key={editingBranch.id}
            mode="edit"
            initialValues={formValues}
            isSubmitting={isSubmitting}
            onSubmit={(data) => void handleSubmit(data)}
            onCancel={handleCancelForm}
          />
        </section>
      ) : branchesError ? (
        <section className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <p className="text-base font-bold text-slate-900">
            Could not load branches
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-rose-600">
            {branchesError}
          </p>
          <button
            type="button"
            onClick={() => void loadBranches(businessId, page)}
            className="mt-5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
          >
            Try Again
          </button>
        </section>
      ) : branchesLoading ? (
        <section className="animate-pulse rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="h-6 w-40 rounded-lg bg-slate-200" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="h-36 rounded-xl bg-slate-100" />
            <div className="h-36 rounded-xl bg-slate-100" />
            <div className="h-36 rounded-xl bg-slate-100" />
          </div>
        </section>
      ) : branches.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
            <BranchesIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-navy-900">
            No branches yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
            Add your first branch so customers can see your locations and order
            from the nearest one.
          </p>
          <button
            type="button"
            onClick={handleStartCreate}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
          >
            <PlusIcon className="h-4 w-4 text-white" />
            Add Branch
          </button>
        </section>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {branches.map((branch) => (
              <article
                key={branch.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                    <BranchesIcon />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      branch.isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        branch.isActive ? "bg-emerald-500" : "bg-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                    {branch.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <h2 className="mt-4 text-base font-extrabold text-navy-900">
                  {branch.name}
                </h2>
                <p className="mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed text-navy-600">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{branch.address}</span>
                </p>
                <p className="mt-3 text-xs font-medium text-navy-400">
                  {branch.latitude.toFixed(4)}, {branch.longitude.toFixed(4)}
                </p>

                <div className="mt-auto border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(branch)}
                    className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-bold text-brand-600 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                  >
                    <EditIcon />
                    Edit Branch
                  </button>
                </div>
              </article>
            ))}
          </div>

          {pagination ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-navy-600 shadow-sm">
              <span>
                Showing {branches.length} of {pagination.totalCount} branches
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((current) => current - 1)}
                  disabled={!pagination.hasPrevious || branchesLoading}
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
                  disabled={!pagination.hasNext || branchesLoading}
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
        Coordinates are stored as provided and used to determine delivery
        distance.
      </p>
    </div>
  );
}

export default Branches;
