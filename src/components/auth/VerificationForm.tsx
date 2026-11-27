"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { VerificationFormValues } from "@/type/type/auth.type";

const OTP_LENGTH = 6;

export type AuthFormMessage = {
  text: string;
  type: "success" | "error";
};

type VerificationFormProps = {
  isLoading: boolean;
  formMessage: AuthFormMessage | null;
  onSubmit: (data: VerificationFormValues) => void | Promise<void>;
};

const VerificationForm = ({
  isLoading,
  formMessage,
  onSubmit,
}: VerificationFormProps) => {
  const [otp, setOtp] = useState<string[]>(() => Array(OTP_LENGTH).fill(""));
  const [otpError, setOtpError] = useState("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const focusInput = (index: number) => {
    inputRefs.current[index]?.focus();
  };

  const handleChange = (
    index: number,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const digit = event.target.value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];

    nextOtp[index] = digit;
    setOtp(nextOtp);
    setOtpError("");

    if (digit && index < OTP_LENGTH - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      event.preventDefault();

      const nextOtp = [...otp];
      nextOtp[index - 1] = "";
      setOtp(nextOtp);
      setOtpError("");
      focusInput(index - 1);
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusInput(index - 1);
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (
    index: number,
    event: ClipboardEvent<HTMLInputElement>,
  ) => {
    event.preventDefault();

    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!digits) return;

    const nextOtp = [...otp];

    digits.split("").forEach((digit, offset) => {
      const targetIndex = index + offset;

      if (targetIndex < OTP_LENGTH) {
        nextOtp[targetIndex] = digit;
      }
    });

    setOtp(nextOtp);
    setOtpError("");
    focusInput(Math.min(index + digits.length, OTP_LENGTH - 1));
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading) return;

    const firstEmptyIndex = otp.findIndex((digit) => !digit);

    if (firstEmptyIndex !== -1) {
      setOtpError("Please enter the complete 6-digit verification code.");
      focusInput(firstEmptyIndex);
      return;
    }

    setOtpError("");
    onSubmit({ otp: otp.join("") });
  };

  return (
    <div className="mx-auto w-full max-w-[450px]">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold leading-tight tracking-normal text-slate-900 sm:text-4xl">
          Verification Code
        </h2>

        <p className="mt-4 max-w-[390px] text-sm leading-6 text-slate-600 sm:text-base">
          Enter the 6-digit verification code sent to your email address to
          continue.
        </p>
      </div>

      <form id="verificationForm" noValidate onSubmit={handleFormSubmit}>
        <div className="mb-5">
          <div className="flex gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                id={`otp${index + 1}`}
                name="otp"
                value={digit}
                onChange={(event) => handleChange(index, event)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={(event) => handlePaste(index, event)}
                onFocus={(event) => event.target.select()}
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                pattern="[0-9]*"
                aria-label={`Verification code digit ${index + 1}`}
                aria-invalid={otpError ? true : undefined}
                aria-describedby="otpError"
                className="h-[48px] w-[44px] rounded-lg border border-slate-800 bg-[#CBD5EB] text-center text-xl font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:h-[52px] sm:w-[52px]"
              />
            ))}
          </div>

          <p
            id="otpError"
            role="alert"
            aria-live="polite"
            className={`mt-2 text-xs text-red-600 ${
              otpError ? "" : "hidden"
            }`}
          >
            {otpError}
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

export default VerificationForm;
