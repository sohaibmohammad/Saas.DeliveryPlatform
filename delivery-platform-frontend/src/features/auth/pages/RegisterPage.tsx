import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import { useRegisterForm } from "../hooks/useRegisterForm";
import { AuthDivider, AuthShell } from "../components/AuthLayout";
import { AuthField, AuthNotice } from "../components/AuthPrimitives";
import {
  AlertIcon,
  ArrowIcon,
  EyeIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
  SpinnerIcon,
  SuccessIcon,
  UserIcon,
} from "../components/AuthIcons";

const REGISTER_IMAGE = "/assets/images/auth-register-food.jpg";

function RegisterPage() {
  const {
    values,
    fieldErrors,
    formError,
    formSuccess,
    isSubmitting,
    activeMethod,
    showPassword,
    setShowPassword,
    handleChange,
    handleSubmit,
    handleGoogleRegister,
  } = useRegisterForm();

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmError, setConfirmError] = useState<string | undefined>(undefined);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    setConfirmError(undefined);
    if (confirmPassword !== values.password) {
      setConfirmError("Passwords do not match.");
      return;
    }
    void handleSubmit(event);
  };

  return (
    <AuthShell
      brand={{
        imageSrc: REGISTER_IMAGE,
        imageAlt: "Freshly baked pizza topped with basil and melted cheese",
        eyebrow: "Start your next craving here",
        headline: "Join us and",
        headlineAccent: "discover great food.",
        description:
          "Create your account to explore local favorites, discover new restaurants, and get delicious meals delivered with ease.",
      }}
      mobileImageSrc={REGISTER_IMAGE}
      mobileImageAlt="Freshly baked pizza topped with basil and melted cheese"
      eyebrow="Join DeliveryPlatform"
      title="Create Your Account"
      subtitle="Sign up to start discovering great food near you."
      footer={
        <>
          <p className="mt-8 text-center text-sm text-[#6B625B]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#F97316] underline decoration-orange-200 underline-offset-4 transition hover:text-[#EA580C] hover:decoration-orange-400"
            >
              Sign In
            </Link>
          </p>
          <p className="mt-10 text-center text-xs leading-relaxed text-stone-400">
            By creating an account, you agree to enjoy great food responsibly.
          </p>
        </>
      }
    >
      {formError ? (
        <AuthNotice tone="error">
          <AlertIcon />
          <span className="leading-relaxed">{formError}</span>
        </AuthNotice>
      ) : null}
      {formSuccess ? (
        <AuthNotice tone="success">
          <SuccessIcon />
          <span className="leading-relaxed">{formSuccess}</span>
        </AuthNotice>
      ) : null}

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField
          id="name"
          name="name"
          label="Full Name"
          type="text"
          autoComplete="name"
          spellCheck={false}
          placeholder="Your full name"
          value={values.name}
          onChange={handleChange}
          disabled={isSubmitting}
          error={fieldErrors.name}
          icon={<UserIcon />}
        />

        <AuthField
          id="email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          disabled={isSubmitting}
          error={fieldErrors.email}
          icon={<MailIcon />}
        />

        <AuthField
          id="password"
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Create a password"
          value={values.password}
          onChange={handleChange}
          disabled={isSubmitting}
          error={fieldErrors.password}
          icon={<LockIcon />}
          endAdornment={
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              disabled={isSubmitting}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-stone-400 transition hover:text-stone-700 focus:outline-none focus-visible:text-[#F97316] disabled:cursor-not-allowed"
            >
              <EyeIcon hidden={showPassword} />
            </button>
          }
        />

        <AuthField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            setConfirmError(undefined);
          }}
          disabled={isSubmitting}
          error={confirmError}
          icon={<LockIcon />}
        />

        <p className="-mt-1 text-xs text-stone-400">Use at least 6 characters.</p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#F97316] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_16px_30px_-12px_rgba(249,115,22,0.7)] focus:outline-none focus:ring-4 focus:ring-orange-500/20 active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none"
        >
          {activeMethod === "credentials" ? (
            <>
              <SpinnerIcon />
              Creating account...
            </>
          ) : (
            <>
              Create Account
              <ArrowIcon />
            </>
          )}
        </button>
      </form>

      <AuthDivider />

      <button
        type="button"
        onClick={handleGoogleRegister}
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-stone-700 shadow-[0_1px_2px_rgba(28,20,16,0.04)] transition duration-200 hover:border-stone-300 hover:bg-stone-50 focus:outline-none focus:ring-4 focus:ring-orange-500/10 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {activeMethod === "google" ? <SpinnerIcon /> : <GoogleIcon />}
        {activeMethod === "google" ? "Connecting to Google..." : "Continue with Google"}
      </button>
    </AuthShell>
  );
}

export default RegisterPage;
