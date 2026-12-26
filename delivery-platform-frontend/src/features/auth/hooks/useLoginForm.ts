import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth, type User } from "../../../contexts/AuthContext";
import {
  GoogleSignInError,
  requestGoogleIdToken,
} from "../../../services/auth/googleIdentity";
import {
  getLoginErrorMessage,
  type LoginErrorMessageOptions,
} from "../../../utils/authError";
import {
  validateLoginForm,
  type LoginFormErrors,
  type LoginFormValues,
} from "../../../utils/loginValidation";
import { getDashboardPath } from "../../../utils/roleRouting";

type AuthMethod = "credentials" | "google" | null;

const INITIAL_VALUES: LoginFormValues = {
  email: "",
  password: "",
};

export function useLoginForm() {
  const { login, loginWithGoogle, logout } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState<LoginFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [authMethod, setAuthMethod] = useState<AuthMethod>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    if (name !== "email" && name !== "password") {
      return;
    }

    setValues((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
    setFormError(null);
  };

  const finishAuthentication = async (
    authenticate: () => Promise<User>,
    errorOptions?: LoginErrorMessageOptions
  ): Promise<void> => {
    try {
      const authenticatedUser = await authenticate();
      const dashboardPath = getDashboardPath(authenticatedUser.role);

      if (dashboardPath) {
        navigate(dashboardPath, { replace: true });
      } else {
        logout();
        setFormError(
          "Your account role does not have access to this portal. Please contact support."
        );
      }
    } catch (error) {
      setFormError(getLoginErrorMessage(error, errorOptions));
    } finally {
      setAuthMethod(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (authMethod !== null) {
      return;
    }

    const trimmedEmail = values.email.trim();
    const errors = validateLoginForm({
      email: trimmedEmail,
      password: values.password,
    });
    setFieldErrors(errors);
    setFormError(null);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setAuthMethod("credentials");
    await finishAuthentication(() => login(trimmedEmail, values.password));
  };

  const handleGoogleLogin = async () => {
    console.log("Google login initiated");

    if (authMethod !== null) {
      return;
    }
console.log("Google login initiated");
    setFormError(null);
    setAuthMethod("google");
    

    try {
      const googleIdToken = await requestGoogleIdToken();
      await finishAuthentication(() => loginWithGoogle(googleIdToken), {
        preferBackendUnauthorizedMessage: true,
        unauthorizedMessage: "Google sign-in failed. Please try again.",
      });
    } catch (error) {
      if (error instanceof GoogleSignInError) {
        if (!error.cancelled) {
          setFormError(error.message);
        }
      } else {
        setFormError(
          "Google sign-in is unavailable right now. Please try again."
        );
      }
      setAuthMethod(null);
    }
  };

  return {
    values,
    fieldErrors,
    formError,
    isSubmitting: authMethod !== null,
    activeMethod: authMethod,
    showPassword,
    setShowPassword,
    handleChange,
    handleSubmit,
    handleGoogleLogin,
  };
}
