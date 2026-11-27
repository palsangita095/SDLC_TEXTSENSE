"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Link from "next/link";
import { registerSchema } from "@/services/validations/auth.validation";
import { RegisterFormValues } from "@/type/type/auth.type";
import PasswordVisibilityToggle from "@/components/common/PasswordVisibilityToggle";

type FormMessage = {
  text: string;
  type: "success" | "error";
};

type RegisterFormProps = {
  isLoading: boolean;
  formMessage: FormMessage | null;
  onSubmit: (data: RegisterFormValues) => void | Promise<void>;
};

const inputClasses =
  "h-12 w-full rounded-xl border border-slate-300/80 bg-white/65 pl-11 pr-4 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

const RegisterForm = ({
  isLoading,
  formMessage,
  onSubmit,
}: RegisterFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
  });

  return (
    <div className="register-card mx-auto w-full max-w-[450px]">
      {/* HEADING */}
      <div className="mb-7">
        <span className="mb-4 inline-flex items-center rounded-full border border-indigo-200/70 bg-white/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-700 sm:text-xs">
          <i className="fa-solid fa-user-plus mr-2"></i>
          Get started for free
        </span>

        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          Create account
        </h2>

        <p className="mt-3 max-w-[390px] text-sm leading-6 text-slate-600 sm:text-base">
          Enter your details to access your feedback intelligence dashboard.
        </p>
      </div>

      {/* REGISTER FORM */}
      <form id="registerForm" noValidate onSubmit={handleSubmit(onSubmit)}>
        {/* FULL NAME */}
        <div className="mb-5">
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Full Name
          </label>

          <div className="relative">
            <i className="fa-regular fa-user pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"></i>

            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              autoComplete="name"
              aria-describedby="nameError"
              aria-invalid={errors.name ? true : undefined}
              {...register("name")}
              className={inputClasses}
            />
          </div>

          <p
            id="nameError"
            className={`mt-1 text-xs text-red-600 ${errors.name ? "" : "hidden"}`}
            aria-live="polite"
          >
            {errors.name?.message}
          </p>
        </div>

        {/* EMAIL */}
        <div className="mb-5">
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Email Address
          </label>

          <div className="relative">
            <i className="fa-regular fa-envelope pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"></i>

            <input
              type="email"
              id="email"
              placeholder="you@company.com"
              autoComplete="email"
              aria-describedby="emailError"
              aria-invalid={errors.email ? true : undefined}
              {...register("email")}
              className={inputClasses}
            />
          </div>

          <p
            id="emailError"
            className={`mt-1 text-xs text-red-600 ${errors.email ? "" : "hidden"}`}
            aria-live="polite"
          >
            {errors.email?.message}
          </p>
        </div>

        {/* PHONE */}
        <div className="mb-5">
          <label
            htmlFor="phone"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Phone Number
          </label>

          <div className="relative">
            <i className="fa-solid fa-phone pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"></i>

            <input
              type="tel"
              id="phone"
              placeholder="10-digit mobile number"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel"
              aria-describedby="phoneError"
              aria-invalid={errors.phone ? true : undefined}
              {...register("phone")}
              className={inputClasses}
            />
          </div>

          <p
            id="phoneError"
            className={`mt-1 text-xs text-red-600 ${errors.phone ? "" : "hidden"}`}
            aria-live="polite"
          >
            {errors.phone?.message}
          </p>
        </div>

        {/* PASSWORD */}
        <div className="mb-5">
          <label
            htmlFor="registerPassword"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Password
          </label>

          <div className="relative">
            <i className="fa-solid fa-lock pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"></i>

            <input
              type={showPassword ? "text" : "password"}
              id="registerPassword"
              placeholder="Create a password"
              autoComplete="new-password"
              aria-describedby="registerPasswordError registerPasswordHint"
              aria-invalid={errors.password ? true : undefined}
              {...register("password")}
              className={`${inputClasses} pr-12`}
            />

            <PasswordVisibilityToggle
              visible={showPassword}
              onToggle={() => setShowPassword((prev) => !prev)}
            />
          </div>

          <p
            id="registerPasswordHint"
            className="mt-1.5 text-[11px] text-slate-400"
          >
            Use at least 8 characters, including uppercase, lowercase, number
            and special character.
          </p>

          <p
            id="registerPasswordError"
            className={`mt-1 text-xs text-red-600 ${errors.password ? "" : "hidden"}`}
            aria-live="polite"
          >
            {errors.password?.message}
          </p>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-5">
          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Confirm Password
          </label>

          <div className="relative">
            <i className="fa-solid fa-shield-halved pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"></i>

            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              aria-describedby="confirmPasswordError"
              aria-invalid={errors.confirm_password ? true : undefined}
              {...register("confirm_password")}
              className={`${inputClasses} pr-12`}
            />

            <PasswordVisibilityToggle
              visible={showConfirmPassword}
              onToggle={() => setShowConfirmPassword((prev) => !prev)}
              labelVisible="Hide confirm password"
              labelHidden="Show confirm password"
            />
          </div>

          <p
            id="confirmPasswordError"
            className={`mt-1 text-xs text-red-600 ${errors.confirm_password ? "" : "hidden"}`}
            aria-live="polite"
          >
            {errors.confirm_password?.message}
          </p>
        </div>

        {/* TERMS */}
        <div className="mb-5 pt-1">
          <label
            htmlFor="terms"
            className="flex cursor-pointer items-start text-slate-700"
          >
            <input
              type="checkbox"
              id="terms"
              {...register("terms")}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />

            <span className="ml-2.5 text-xs leading-5 text-slate-500">
              I agree to share the above details with TEXTSENSE and accept the
              applicable terms and privacy policy.
            </span>
          </label>

          <p
            id="termsError"
            className={`mt-1 text-xs text-red-600 ${errors.terms ? "" : "hidden"}`}
            aria-live="polite"
          >
            {errors.terms?.message}
          </p>
        </div>

        {/* FORM MESSAGE */}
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

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={isLoading}
          className="mb-6 flex h-[52px] w-full items-center justify-center rounded-xl bg-slate-900 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200/70 transition duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-indigo-300/60 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Create Account
          {isLoading ? (
            <i className="fa-solid fa-spinner fa-spin ml-3 text-xs"></i>
          ) : (
            <i className="fa-solid fa-arrow-right ml-3 text-xs"></i>
          )}
        </button>
      </form>

      {/* LOGIN LINK */}
      <div className="text-center">
        <p className="text-xs text-slate-600 sm:text-sm">
          Already have an account?
          <Link
            href="/login"
            className="ml-1 font-bold text-indigo-600 transition hover:text-indigo-800"
          >
            Sign in
          </Link>
        </p>
      </div>

      {/* SECURITY NOTE */}
      <div className="mt-7 flex items-center justify-center text-[10px] text-slate-500 sm:text-xs">
        <i className="fa-solid fa-shield-halved mr-2 text-emerald-600"></i>
        Your information is protected and secure.
      </div>
    </div>
  );
};

export default RegisterForm;
