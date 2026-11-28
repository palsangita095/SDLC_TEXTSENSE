"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import { verifyResetOtp } from "@/store/slices/auth.slice";
import { VerificationFormValues } from "@/type/type/auth.type";
import AuthNavbar from "./AuthNavbar";
import AuthProductPreview from "./AuthProductPreview";
import VerificationForm, { type AuthFormMessage } from "./VerificationForm";

const RESET_EMAIL_STORAGE_KEY = "resetEmail";
const RESET_TOKEN_STORAGE_KEY = "resetToken";
const resetContextKeys = ["token", "uid", "uidb64", "reset_token"] as const;

const VerificationScreen = () => {
  const { isLoading } = useAppSeletor((state) => state.auth);
  const [formMessage, setFormMessage] = useState<AuthFormMessage | null>(null);

  const dispatch = useAppDispatch();
  const router = useRouter();

  const getResetEmail = () => {
    const params = new URLSearchParams(window.location.search);
    const queryEmail = params.get("email")?.trim();

    if (queryEmail) return queryEmail;

    try {
      return window.sessionStorage.getItem(RESET_EMAIL_STORAGE_KEY)?.trim() ?? "";
    } catch {
      return "";
    }
  };

  const handleSubmit = async (data: VerificationFormValues) => {
    if (isLoading) return;

    setFormMessage(null);

    const email = getResetEmail();

    if (!email) {
      const message =
        "We couldn't find the email address for this verification. Please request a new code.";
      setFormMessage({ text: message, type: "error" });
      toast.error(message);
      return;
    }

    try {
      const response = await dispatch(
        verifyResetOtp({ email, otp: data.otp }),
      ).unwrap();
      const message = response.message || "Verification successful.";

      setFormMessage({ text: message, type: "success" });
      toast.success(message);

      const nextParams = new URLSearchParams({ email, otp: data.otp });
      const responseRecord = response as unknown as Record<string, unknown>;

      resetContextKeys.forEach((key) => {
        const value = responseRecord[key];

        if (typeof value === "string" && value) {
          nextParams.set(key, value);
          if (key === "reset_token") {
            try {
              window.sessionStorage.setItem(RESET_TOKEN_STORAGE_KEY, value);
            } catch {
              // ignore storage errors
            }
          }
        }
      });

      router.push(`/set-password?${nextParams.toString()}`);
    } catch (error) {
      const message =
        typeof error === "string" && error.trim()
          ? error
          : "The verification code is invalid or has expired. Please try again.";

      setFormMessage({ text: message, type: "error" });
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-white font-inter text-slate-800">
      <div className="container mx-auto w-full max-w-6xl px-4 pt-2 pb-4 sm:px-6 sm:pt-3 lg:px-8">
        <AuthNavbar />

        <main className="relative min-h-[750px] overflow-hidden rounded-b-3xl bg-gradient-to-br from-[#91a9e9] via-[#DCE1F1] to-white">
          <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"></div>

          <div className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"></div>

          <div className="container relative mx-auto flex min-h-[750px] w-full max-w-[1600px] flex-col items-center justify-center px-5 py-12 sm:px-8 lg:flex-row lg:justify-center lg:px-10 lg:py-12 xl:px-14">
            <div className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-300/60 to-transparent lg:block"></div>

            <section className="flex w-full items-center lg:mt-[150px] lg:w-1/2 lg:self-start lg:pr-10 xl:mt-[170px] xl:pr-14">
              <VerificationForm
                isLoading={isLoading}
                formMessage={formMessage}
                onSubmit={handleSubmit}
              />
            </section>

            <AuthProductPreview />
          </div>
        </main>
      </div>
    </div>
  );
};

export default VerificationScreen;
