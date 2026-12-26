import { useState } from "react";
import { Link } from "react-router-dom";

import { useLoginForm } from "../hooks/useLoginForm";
import { AuthDivider, AuthShell } from "../components/AuthLayout";
import { AuthField, AuthNotice } from "../components/AuthPrimitives";
import {
  AlertIcon,
  ArrowIcon,
  CheckIcon,
  EyeIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
  SpinnerIcon,
} from "../components/AuthIcons";

const LOGIN_IMAGE = "/assets/images/auth-login-food.jpg";

function LoginPage() {
  const {
    values,
    fieldErrors,
    formError,
    isSubmitting,
    activeMethod,
    showPassword,
    setShowPassword,
    handleChange,
    handleSubmit,
    handleGoogleLogin,
  } = useLoginForm();

  const [rememberMe, setRememberMe] = useState(false);

  return (
    <AuthShell
      brand={{
        imageSrc: LOGIN_IMAGE,
        imageAlt: "A spread of fresh gourmet dishes on a rustic table",
        eyebrow: "Loved by food lovers everywhere",
        headline: "Your favorite food,",
        headlineAccent: "delivered fresh.",
        description:
          "Discover great restaurants nearby and enjoy delicious meals delivered right to your door, fast and fresh.",
      }}
      mobileImageSrc={LOGIN_IMAGE}
      mobileImageAlt="A spread of fresh gourmet dishes on a rustic table"
      eyebrow="Welcome to DeliveryPlatform"
      title="Welcome Back!"
      subtitle="Sign in to continue your food journey."
      footer={
        <>
          <p className="mt-8 text-center text-sm text-[#6B625B]">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#F97316] underline decoration-orange-200 underline-offset-4 transition hover:text-[#EA580C] hover:decoration-orange-400"
            >
              Sign Up
            </Link>
          </p>
          <p className="mt-10 text-center text-xs leading-relaxed text-stone-400">
            By signing in, you agree to enjoy great food responsibly.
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

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
          disabled={isSubmitting}
          error={fieldErrors.password}
          icon={<LockIcon />}
          labelExtra={
            <button
              type="button"
              className="rounded text-sm font-semibold text-[#F97316] transition hover:text-[#EA580C] focus:outline-none focus-visible:underline"
            >
              Forgot Password?
            </button>
          }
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

        <div className="flex items-center justify-between gap-4 pt-1">
          <label className="group inline-flex cursor-pointer items-center gap-3 text-sm text-[#6B625B]">
            <span className="relative flex h-5 w-5 shrink-0">
              <input
                type="checkbox"
                name="rememberMe"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                disabled={isSubmitting}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-stone-300 bg-white shadow-sm transition checked:border-[#F97316] checked:bg-[#F97316] hover:border-stone-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 transition peer-checked:opacity-100">
                <CheckIcon />
              </span>
            </span>
            <span className="select-none font-medium text-stone-600 transition group-hover:text-stone-800">
              Remember Me
            </span>
          </label>
          <span className="hidden text-xs text-stone-400 sm:inline">Secure sign-in</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#F97316] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_16px_30px_-12px_rgba(249,115,22,0.7)] focus:outline-none focus:ring-4 focus:ring-orange-500/20 active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none"
        >
          {activeMethod === "credentials" ? (
            <>
              <SpinnerIcon />
              Signing in...
            </>
          ) : (
            <>
              Sign In
              <ArrowIcon />
            </>
          )}
        </button>
      </form>

      <AuthDivider />

      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-stone-700 shadow-[0_1px_2px_rgba(28,20,16,0.04)] transition duration-200 hover:border-stone-300 hover:bg-stone-50 focus:outline-none focus:ring-4 focus:ring-orange-500/10 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {activeMethod === "google" ? <SpinnerIcon /> : <GoogleIcon />}
        {activeMethod === "google" ? "Connecting to Google..." : "Continue with Google"}
      </button>
    </AuthShell>
  );
}

export default LoginPage;
