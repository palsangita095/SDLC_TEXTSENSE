"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import { clearAuthError, registerUser } from "@/store/slices/auth.slice";
import { RegisterFormValues } from "@/type/type/auth.type";
import AuthNavbar from "./AuthNavbar";
import RegisterForm from "./RegisterForm";
import LoginPreview from "./LoginPreview";

type FormMessage = {
  text: string;
  type: "success" | "error";
};

const RegisterScreen = () => {
  const { isLoading } = useAppSeletor((state) => state.auth);
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);

  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleRegister = async (data: RegisterFormValues) => {
    if (isLoading) return;

    setFormMessage(null);

    try {
      const response = await dispatch(registerUser(data)).unwrap();

      if (response.status === false) {
        throw response.message || "Registration failed. Please try again.";
      }

      const successMessage = response.message || "Registration successful!";
      toast.success(successMessage);
      setFormMessage({ text: successMessage, type: "success" });
      router.push("/login");
    } catch (error) {
      const message =
        typeof error === "string" && error.trim()
          ? error
          : "Registration failed. Please try again.";

      setFormMessage({ text: message, type: "error" });
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <div className="container mx-auto w-full max-w-6xl px-4 pt-2 pb-4 sm:px-6 sm:pt-3 lg:px-8">
        <AuthNavbar hideLoginButton hideNavLinks />

        {/* MAIN */}
        <main className="relative overflow-hidden rounded-b-3xl bg-gradient-to-br from-[#91a9e9] via-[#DCE1F1] to-white">
          <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"></div>

          <div className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"></div>

          <div className="container relative mx-auto flex w-full max-w-[1600px] flex-col items-center justify-start px-5 pt-2 pb-8 sm:px-8 sm:pt-3 sm:pb-10 lg:flex-row lg:items-start lg:justify-center lg:px-10 lg:pt-3 lg:pb-8 xl:px-14">
            <div className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-300/60 to-transparent lg:block"></div>

            {/* LEFT: REGISTER FORM */}
            <section className="w-full lg:w-1/2 lg:pr-10 xl:pr-14">
              <RegisterForm
                isLoading={isLoading}
                formMessage={formMessage}
                onSubmit={handleRegister}
              />
            </section>

            {/* RIGHT: PRODUCT PREVIEW */}
            <LoginPreview />
          </div>
        </main>
      </div>
    </div>
  );
};

export default RegisterScreen;
