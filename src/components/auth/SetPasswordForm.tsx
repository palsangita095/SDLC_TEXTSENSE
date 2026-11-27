"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { setPasswordSchema } from "@/services/validations/auth.validation";
import { SetPasswordFormValues } from "@/type/type/auth.type";
import PasswordVisibilityToggle from "@/components/common/PasswordVisibilityToggle";

export type AuthFormMessage = {
  text: string;
  type: "success" | "error";
};

type SetPasswordFormProps = {
  isLoading: boolean;
  formMessage: AuthFormMessage | null;
  onSubmit: (data: SetPasswordFormValues) => void | Promise<void>;
};

const SetPasswordForm = ({
  isLoading,
  formMessage,
  onSubmit,
}: SetPasswordFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SetPasswordFormValues>({
    resolver: yupResolver(setPasswordSchema),
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const queryEmail = params.get("email");
    const storedEmail = window.sessionStorage.getItem("resetEmail");
    const emailToSet = queryEmail || storedEmail;
    if (emailToSet) {
      setValue("email", emailToSet.trim());
    }
  }, [setValue]);

  return (
    <div className="mx-auto w-full max-w-[450px]">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold leading-tight tracking-normal text-slate-900 sm:text-4xl">
          Set Password
        </h2>

        <p className="mt-4 max-w-[390px] text-sm leading-6 text-slate-600 sm:text-base">
          Create a new password to secure your account. Your password must
          contain at least 8 characters, including uppercase letters, numbers
          and symbols.
        </p>
      </div>

      <form id="setPasswordForm" noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-5">
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Email Address
          </label>

          <div className="relative">
            <input
              type="email"
              id="email"
              placeholder="Enter your email address"
              autoComplete="email"
              aria-describedby="emailError"
              required
              aria-invalid={errors.email ? true : undefined}
              {...register("email")}
              className="h-[42px] w-full rounded-xl border border-slate-800/80 bg-white/60 px-3 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <p
            id="emailError"
            className={`mt-1 text-xs text-red-600 ${
              errors.email ? "" : "hidden"
            }`}
            aria-live="polite"
          >
            {errors.email?.message}
          </p>
        </div>
        <div className="mb-5">
          <label
            htmlFor="password"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              autoComplete="new-password"
              aria-describedby="passwordError"
              required
              aria-invalid={errors.password ? true : undefined}
              {...register("password")}
              className="h-[42px] w-full rounded-xl border border-slate-800/80 bg-white/60 px-3 pr-12 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />

            <PasswordVisibilityToggle
              id="togglePassword"
              visible={showPassword}
              onToggle={() => setShowPassword((current) => !current)}
            />
          </div>

          <p
            id="passwordError"
            className={`mt-1 text-xs text-red-600 ${
              errors.password ? "" : "hidden"
            }`}
            aria-live="polite"
          >
            {errors.password?.message}
          </p>
        </div>

        <div className="mb-6">
          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Confirm Password
          </label>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder="Confirm your password"
              autoComplete="new-password"
              aria-describedby="confirmPasswordError"
              required
              aria-invalid={errors.confirmPassword ? true : undefined}
              {...register("confirmPassword")}
              className="h-[42px] w-full rounded-xl border border-slate-800/80 bg-white/60 px-3 pr-12 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />

            <PasswordVisibilityToggle
              id="toggleConfirmPassword"
              visible={showConfirmPassword}
              onToggle={() => setShowConfirmPassword((current) => !current)}
              labelVisible="Hide confirm password"
              labelHidden="Show confirm password"
            />
          </div>

          <p
            id="confirmPasswordError"
            className={`mt-1 text-xs text-red-600 ${
              errors.confirmPassword ? "" : "hidden"
            }`}
            aria-live="polite"
          >
            {errors.confirmPassword?.message}
          </p>
        </div>

        {formMessage && (
          <p
            id="formMessage"
            role="status"
            aria-live="polite"
            className={`mb-4 rounded-xl px-4 py-3 text-sm ${
              formMessage.type === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {formMessage.text}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200/70 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-indigo-300/60 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default SetPasswordForm;
