import { useState, type FormEvent } from "react";

import {
  CheckIcon,
  EditIcon,
  MapPinIcon,
  PhoneIcon,
  PlusIcon,
  TrashIcon,
  UserIcon,
  WalletIcon,
} from "../../../components/common/Icons";
import { useAuth } from "../../../contexts/AuthContext";
import { savedAddresses as initialAddresses } from "../../../mocks/addresses";
import { getDisplayName, getInitials } from "../../../utils/format";
import type { SavedAddress } from "../../../types/customer";

interface AddressDraft {
  label: string;
  street: string;
  area: string;
  city: string;
  phone: string;
}

const EMPTY_DRAFT: AddressDraft = {
  label: "",
  street: "",
  area: "",
  city: "Amman",
  phone: "",
};

function Profile() {
  const { user, isAuthenticated } = useAuth();
  const displayName = getDisplayName(user?.email);
  const initials = getInitials(user?.email);

  const [fullName, setFullName] = useState(displayName === "there" ? "" : displayName);
  const [phone, setPhone] = useState("+962 79 123 4567");
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [profileSaved, setProfileSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [addresses, setAddresses] = useState<SavedAddress[]>(initialAddresses);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [draft, setDraft] = useState<AddressDraft>(EMPTY_DRAFT);

  const handleSaveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileSaved(true);
    setIsEditing(false);
    window.setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleAddAddress = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.label.trim() || !draft.street.trim() || !draft.area.trim()) return;
    const newAddress: SavedAddress = {
      id: `addr-${Date.now()}`,
      label: draft.label.trim(),
      recipient: fullName || displayName,
      phone: draft.phone.trim() || phone,
      street: draft.street.trim(),
      area: draft.area.trim(),
      city: draft.city.trim() || "Amman",
      isDefault: addresses.length === 0,
    };
    setAddresses((current) => [...current, newAddress]);
    setDraft(EMPTY_DRAFT);
    setShowAddressForm(false);
  };

  const handleSetDefault = (id: string) => {
    setAddresses((current) =>
      current.map((address) => ({ ...address, isDefault: address.id === id }))
    );
  };

  const handleRemoveAddress = (id: string) => {
    setAddresses((current) => {
      const remaining = current.filter((address) => address.id !== id);
      if (remaining.length > 0 && !remaining.some((address) => address.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return remaining;
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">
          Your account
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Profile
        </h1>
        <p className="mt-2 text-sm text-navy-600">
          Manage your account details, preferences, and saved delivery addresses.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_-20px_rgba(17,28,51,0.2)] sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <span className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-brand-500 text-2xl font-extrabold text-white shadow-lg shadow-brand-500/25">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-extrabold text-navy-900">
                {fullName || displayName}
              </h2>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">
                {user?.role ?? "Customer"}
              </span>
            </div>
            <p className="mt-1 truncate text-sm text-navy-600">{user?.email}</p>
            <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {isAuthenticated ? "Signed in · Active account" : "Signed out"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsEditing((current) => !current)}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-navy-600 transition hover:border-brand-200 hover:text-brand-600 sm:self-center"
          >
            <EditIcon className="h-4 w-4" />
            {isEditing ? "Cancel editing" : "Edit Profile"}
          </button>
        </div>

        <dl className="mt-8 grid gap-6 border-t border-slate-100 pt-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-400">
              Email address
            </dt>
            <dd className="mt-1.5 break-all text-sm font-semibold text-navy-900">
              {user?.email ?? "Not available"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-400">
              Role
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-navy-900">
              {user?.role ?? "Not available"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-400">
              User ID
            </dt>
            <dd className="mt-1.5 truncate text-sm font-semibold text-navy-900" title={user?.id}>
              {user?.id ?? "Not available"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-400">
              Favorite cuisine
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-navy-900">Italian & Levantine</dd>
          </div>
        </dl>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_-20px_rgba(17,28,51,0.2)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-navy-900">Edit Profile</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-600">
              <UserIcon className="h-3 w-3" />
              Local demo
            </span>
          </div>
          <p className="mt-1 text-xs text-navy-400">
            Changes are stored in this session only and are not sent to the backend.
          </p>

          {profileSaved ? (
            <div className="mt-5 inline-flex w-full items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
              <CheckIcon className="h-4 w-4" />
              Profile details saved locally.
            </div>
          ) : null}

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <label className="block">
              <span className="text-xs font-bold text-navy-900">Full name</span>
              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                disabled={!isEditing}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:text-navy-600"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-navy-900">Email address</span>
              <input
                type="email"
                value={user?.email ?? ""}
                readOnly
                disabled
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-medium text-navy-400 outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-navy-900">Phone number</span>
              <div className="relative mt-1.5">
                <PhoneIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  disabled={!isEditing}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm font-medium text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:text-navy-600"
                />
              </div>
            </label>

            <div className="space-y-2.5 rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-bold text-navy-900">Notifications</p>
              <label className="flex cursor-pointer items-center justify-between text-xs font-medium text-navy-600">
                Order status updates
                <input
                  type="checkbox"
                  checked={orderUpdates}
                  onChange={(event) => setOrderUpdates(event.target.checked)}
                  disabled={!isEditing}
                  className="h-4 w-4 accent-brand-500"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs font-medium text-navy-600">
                Offers & promotions
                <input
                  type="checkbox"
                  checked={emailUpdates}
                  onChange={(event) => setEmailUpdates(event.target.checked)}
                  disabled={!isEditing}
                  className="h-4 w-4 accent-brand-500"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={!isEditing}
              className="w-full rounded-xl bg-brand-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-navy-400"
            >
              Save Changes
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_-20px_rgba(17,28,51,0.2)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Saved Addresses</h2>
              <p className="mt-1 text-xs text-navy-400">
                Choose where you want your food delivered.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddressForm((open) => !open)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-600 transition hover:bg-brand-500 hover:text-white"
            >
              <PlusIcon className="h-4 w-4" />
              Add Address
            </button>
          </div>

          {showAddressForm ? (
            <form
              onSubmit={handleAddAddress}
              className="mt-5 space-y-3 rounded-xl border border-brand-200 bg-brand-50/40 p-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={draft.label}
                  onChange={(event) => setDraft({ ...draft, label: event.target.value })}
                  placeholder="Label (Home, Work...)"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-navy-900 outline-none focus:border-brand-500"
                />
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
                  placeholder="Phone number"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-navy-900 outline-none focus:border-brand-500"
                />
              </div>
              <input
                type="text"
                required
                value={draft.street}
                onChange={(event) => setDraft({ ...draft, street: event.target.value })}
                placeholder="Building & street"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-navy-900 outline-none focus:border-brand-500"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={draft.area}
                  onChange={(event) => setDraft({ ...draft, area: event.target.value })}
                  placeholder="Area"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-navy-900 outline-none focus:border-brand-500"
                />
                <input
                  type="text"
                  value={draft.city}
                  onChange={(event) => setDraft({ ...draft, city: event.target.value })}
                  placeholder="City"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-navy-900 outline-none focus:border-brand-500"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-brand-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-600"
                >
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddressForm(false)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-navy-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : null}

          <ul className="mt-5 space-y-3">
            {addresses.map((address) => (
              <li
                key={address.id}
                className={`rounded-xl border p-4 transition ${
                  address.isDefault
                    ? "border-brand-200 bg-brand-50/40"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-500 ring-1 ring-slate-200">
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-navy-900">{address.label}</p>
                        {address.isDefault ? (
                          <span className="rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            Default
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-navy-600">
                        {address.street}, {address.area}, {address.city}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-navy-400">
                        <PhoneIcon className="h-3 w-3" />
                        {address.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    {!address.isDefault ? (
                      <button
                        type="button"
                        onClick={() => handleSetDefault(address.id)}
                        className="text-[11px] font-bold text-brand-600 hover:underline"
                      >
                        Set default
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleRemoveAddress(address.id)}
                      aria-label={`Remove ${address.label} address`}
                      className="text-navy-400 transition hover:text-brand-600"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-xs text-navy-600">
            <WalletIcon className="h-4 w-4 text-brand-500" />
            Payment method: <span className="font-bold text-navy-900">Cash on delivery</span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;
