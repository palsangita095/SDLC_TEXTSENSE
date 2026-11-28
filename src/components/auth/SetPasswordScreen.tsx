"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import { resetPassword } from "@/store/slices/auth.slice";
import { ResetPasswordPayload, SetPasswordFormValues } from "@/type/type/auth.type";
import AuthNavbar from "./AuthNavbar";
import AuthProductPreview from "./AuthProductPreview";
import SetPasswordForm, { type AuthFormMessage } from "./SetPasswordForm";

const resetContextKeys = ["token", "uid", "uidb64", "email", "otp"] as const;

const SetPasswordScreen = () => {
  const { isLoading } = useAppSeletor((state) => state.auth);
  const [formMessage, setFormMessage] = useState<AuthFormMessage | null>(null);

  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleSubmit = async (data: SetPasswordFormValues) => {
    if (isLoading) return;

    setFormMessage(null);

    const payload: ResetPasswordPayload = {
      password: data.password,
      confirm_password: data.confirmPassword,
      email: data.email.trim(),
    };

    const params = new URLSearchParams(window.location.search);

    resetContextKeys.forEach((key) => {
      const value = params.get(key);

      if (value) {
        payload[key] = value;
      }
    });

    // Also support new_password and reset_token as expected by API
    (payload as Record<string, unknown>).new_password = data.password;
    let storedResetToken = "";
    try {
      storedResetToken = window.sessionStorage.getItem("resetToken")?.trim() ?? "";
    } catch {
      storedResetToken = "";
    }
    if (params.get("reset_token")) {
      (payload as Record<string, unknown>).reset_token = params.get("reset_token");
    } else if (storedResetToken) {
      (payload as Record<string, unknown>).reset_token = storedResetToken;
    } else if (payload.token) {
      (payload as Record<string, unknown>).reset_token = payload.token;
    } else if (payload.otp) {
      (payload as Record<string, unknown>).reset_token = payload.otp;
    }

    try {
      const response = await dispatch(resetPassword(payload)).unwrap();
      const message =
        response.message || "Your password has been updated successfully.";

      setFormMessage({ text: message, type: "success" });
      toast.success(message);
      try {
        window.sessionStorage.removeItem("resetToken");
        window.sessionStorage.removeItem("resetEmail");
      } catch {
        // ignore storage errors
      }
      router.push("/login");
    } catch (error) {
      const message =
        typeof error === "string" && error.trim()
          ? error
          : "Unable to update your password. Please try again.";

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
              <SetPasswordForm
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

export default SetPasswordScreen;
