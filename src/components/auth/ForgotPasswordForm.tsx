"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { forgotPasswordSchema } from "@/services/validations/auth.validation";
import { ForgotPasswordFormValues } from "@/type/type/auth.type";

export type AuthFormMessage = {
  text: string;
  type: "success" | "error";
};

type ForgotPasswordFormProps = {
  isLoading: boolean;
  formMessage: AuthFormMessage | null;
  onSubmit: (data: ForgotPasswordFormValues) => void | Promise<void>;
};

const ForgotPasswordForm = ({
  isLoading,
  formMessage,
  onSubmit,
}: ForgotPasswordFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: yupResolver(forgotPasswordSchema),
  });

  return (
    <div className="mx-auto w-full max-w-[450px]">
      {/* HEADING */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold leading-tight tracking-normal text-slate-900 sm:text-4xl">
          Forget Password
        </h2>

        <p className="mt-4 max-w-[390px] text-sm leading-6 text-slate-600 sm:text-base">
          Enter the email address associated with your account, and we will
          email you a verification code to reset your password.
        </p>
      </div>

      {/* FORGOT PASSWORD FORM */}
      <form id="forgotPasswordForm" noValidate onSubmit={handleSubmit(onSubmit)}>
        {/* EMAIL */}
        <div className="mb-5">
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
          >
            Email Address
          </label>

          <input
            type="email"
            id="email"
            placeholder="name@company.com"
            autoComplete="email"
            aria-describedby="emailError"
            aria-invalid={errors.email ? true : undefined}
            {...register("email")}
            className="h-[42px] w-full rounded-xl border border-slate-800/80 bg-white/60 px-3 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />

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

        {/* CONTINUE BUTTON */}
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

export default ForgotPasswordForm;
