"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import { forgotPassword } from "@/store/slices/auth.slice";
import { ForgotPasswordFormValues } from "@/type/type/auth.type";
import ForgotPasswordForm, { type AuthFormMessage } from "./ForgotPasswordForm";
import AuthNavbar from "./AuthNavbar";
import AuthProductPreview from "./AuthProductPreview";

const rememberResetEmail = (email: string) => {
  try {
    window.sessionStorage.setItem("resetEmail", email);
  } catch {
    return;
  }
};

const ForgotPasswordScreen = () => {
  const { isLoading } = useAppSeletor((state) => state.auth);
  const [formMessage, setFormMessage] = useState<AuthFormMessage | null>(null);

  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleSubmit = async (data: ForgotPasswordFormValues) => {
    if (isLoading) return;

    setFormMessage(null);

    try {
      const response = await dispatch(forgotPassword(data)).unwrap();
      const message =
        response.message ||
        "If an account exists for this email, a verification code has been sent.";

      setFormMessage({ text: message, type: "success" });
      toast.success(message);
      rememberResetEmail(data.email);
      router.push(`/verification?email=${encodeURIComponent(data.email)}`);
    } catch (error) {
      const message =
        typeof error === "string" && error.trim()
          ? error
          : "Unable to send the verification code. Please try again.";

      setFormMessage({ text: message, type: "error" });
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-white font-inter text-slate-800">
      <div className="container mx-auto w-full max-w-6xl px-4 pb-4 pt-2 sm:px-6 sm:pt-3 lg:px-8">
        <AuthNavbar />

        <main className="relative min-h-[750px] overflow-hidden rounded-b-3xl bg-gradient-to-br from-[#91a9e9] via-[#DCE1F1] to-white">
          {/* BACKGROUND EFFECTS */}
          <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"></div>

          <div className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"></div>

          <div className="container relative mx-auto flex min-h-[750px] w-full max-w-[1600px] flex-col items-center justify-start px-5 py-6 sm:px-8 lg:flex-row lg:items-start lg:justify-center lg:px-10 lg:py-8 xl:px-14">
            {/* VERTICAL DIVIDER */}
            <div className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-300/60 to-transparent lg:block"></div>

            {/* LEFT: FORGOT PASSWORD FORM */}
            <section className="flex w-full items-center lg:mt-6 lg:w-1/2 lg:self-start lg:pr-10 xl:mt-8 xl:pr-14">
              <ForgotPasswordForm
                isLoading={isLoading}
                formMessage={formMessage}
                onSubmit={handleSubmit}
              />
            </section>

            {/* RIGHT: PRODUCT PREVIEW */}
            <AuthProductPreview />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;
