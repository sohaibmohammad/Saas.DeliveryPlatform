import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth, type User } from "../../../contexts/AuthContext";
import authService from "../../../services/auth/authService";
import {
  GoogleSignInError,
  requestGoogleIdToken,
} from "../../../services/auth/googleIdentity";
import {
  getLoginErrorMessage,
  type LoginErrorMessageOptions,
} from "../../../utils/authError";
import {
  validateRegisterForm,
  type RegisterFormErrors,
  type RegisterFormValues,
} from "../../../utils/registerValidation";
import { getDashboardPath } from "../../../utils/roleRouting";

type AuthMethod = "credentials" | "google" | null;

const INITIAL_VALUES: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
};

export function useRegisterForm() {
  const { registerWithGoogle, logout } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<RegisterFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [authMethod, setAuthMethod] = useState<AuthMethod>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    if (name !== "name" && name !== "email" && name !== "password") {
      return;
    }

    setValues((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
    setFormError(null);
    setFormSuccess(null);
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
          "Your account was created, but your role does not have access to this portal."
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

    const trimmedValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
    };
    const errors = validateRegisterForm(trimmedValues);
    setFieldErrors(errors);
    setFormError(null);
    setFormSuccess(null);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setAuthMethod("credentials");
    var response;
    try {
      response=await authService.register(trimmedValues);
console.log("Register response:", response);
      setFormSuccess("Account created successfully. You can now sign in.");
      setValues(INITIAL_VALUES);
    } catch (error) {
      setFormError(
        getLoginErrorMessage(error, {
          unauthorizedMessage: "Unable to create your account. Please try again.",
        })
      );
    } finally {
      setAuthMethod(null);
    }
  };

  const handleGoogleRegister = async () => {
    console.log("tracking");
    
    if (authMethod !== null) {
      return;
    }

    setFormError(null);
    setFormSuccess(null);
    setAuthMethod("google");

    try {
      const googleIdToken = await requestGoogleIdToken();
      await finishAuthentication(() => registerWithGoogle(googleIdToken), {
        preferBackendUnauthorizedMessage: true,
        unauthorizedMessage: "Google sign-up failed. Please try again.",
      });
    } catch (error) {
      
      if (error instanceof GoogleSignInError) {
        if (!error.cancelled) {
          setFormError(error.message);
        }
      } else {
        setFormError(
          "Google sign-up is unavailable right now. Please try again."
        );
      }
      setAuthMethod(null);
    }
  };

  return {
    values,
    fieldErrors,
    formError,
    formSuccess,
    isSubmitting: authMethod !== null,
    activeMethod: authMethod,
    showPassword,
    setShowPassword,
    handleChange,
    handleSubmit,
    handleGoogleRegister,
  };
}
