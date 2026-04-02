"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/Button";
import { validateContactInput } from "@/lib/validation";

type FormState = {
  firstName: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  firstName: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleChange =
    (field: keyof FormState) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      const value = event.target.value;
      setFormState((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    setServerMessage(null);

    const result = validateContactInput(formState);

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});

    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(result.data),
        });

        const payload = (await response.json()) as {
          ok?: boolean;
          message?: string;
          errors?: Record<string, string>;
        };

        if (!response.ok || !payload.ok) {
          setServerError(
            payload.message ??
              "Something went wrong while sending your message. Please try again.",
          );
          setErrors(payload.errors ?? {});
          return;
        }

        setServerMessage(payload.message ?? "Your message has been sent.");
        setFormState(initialState);
      } catch {
        setServerError(
          "Something went wrong while sending your message. Please try again.",
        );
      }
    });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div>
        <label
          htmlFor="firstName"
          className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
        >
          First name
        </label>
        <input
          id="firstName"
          name="firstName"
          value={formState.firstName}
          onChange={handleChange("firstName")}
          aria-invalid={Boolean(errors.firstName)}
          aria-describedby={errors.firstName ? "firstName-error" : undefined}
          className="w-full rounded-2xl border border-[var(--color-border-soft)] bg-white/80 px-4 py-3 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-accent)]"
        />
        {errors.firstName ? (
          <p id="firstName-error" className="mt-2 text-sm text-[#8b4b3d]">
            {errors.firstName}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formState.email}
          onChange={handleChange("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="w-full rounded-2xl border border-[var(--color-border-soft)] bg-white/80 px-4 py-3 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-accent)]"
        />
        {errors.email ? (
          <p id="email-error" className="mt-2 text-sm text-[#8b4b3d]">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"
        >
          What would you like to share?
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={formState.message}
          onChange={handleChange("message")}
          className="w-full rounded-[1.5rem] border border-[var(--color-border-soft)] bg-white/80 px-4 py-3 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-accent)]"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={isPending} className="disabled:opacity-70">
          {isPending ? "Sending..." : "Send message"}
        </Button>
        <p className="text-sm text-[var(--color-text-secondary)]">
          I personally read every message and will respond with care.
        </p>
      </div>

      {serverMessage ? (
        <p className="rounded-2xl bg-[rgba(200,169,106,0.14)] px-4 py-3 text-sm text-[var(--color-text-primary)]">
          {serverMessage}
        </p>
      ) : null}

      {serverError ? (
        <p className="rounded-2xl bg-[rgba(139,75,61,0.1)] px-4 py-3 text-sm text-[#7e3e31]">
          {serverError}
        </p>
      ) : null}
    </form>
  );
}
