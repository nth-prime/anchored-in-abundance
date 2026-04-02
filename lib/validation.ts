const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactInput = {
  firstName?: unknown;
  email?: unknown;
  message?: unknown;
};

type ContactSuccess = {
  success: true;
  data: {
    firstName: string;
    email: string;
    message: string;
  };
};

type ContactFailure = {
  success: false;
  errors: Record<string, string>;
};

export function validateContactInput(input: ContactInput | null | undefined):
  | ContactSuccess
  | ContactFailure {
  const firstName = typeof input?.firstName === "string" ? input.firstName.trim() : "";
  const email = typeof input?.email === "string" ? input.email.trim() : "";
  const message = typeof input?.message === "string" ? input.message.trim() : "";

  const errors: Record<string, string> = {};

  if (!firstName) {
    errors.firstName = "Please share your first name.";
  }

  if (!email) {
    errors.email = "Please share your email address.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: { firstName, email, message },
  };
}

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}
