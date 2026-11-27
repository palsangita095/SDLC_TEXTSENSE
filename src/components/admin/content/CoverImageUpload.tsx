"use client";

import Image from "next/image";
import {
  useId,
  useRef,
  type ChangeEvent,
  type DragEvent,
} from "react";
import { toast } from "sonner";
import { createContentMaxCoverImageBytes } from "@/data/admin/createContent";

interface CoverImageUploadProps {
  value: string;
  onChange: (value: string) => void;
  onRemove: () => void;
}

export default function CoverImageUpload({
  value,
  onChange,
  onRemove,
}: CoverImageUploadProps) {
  const inputId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File | undefined) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }

    if (file.size > createContentMaxCoverImageBytes) {
      toast.error("Cover image must be 2 MB or smaller.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };

    reader.onerror = () => {
      toast.error("Unable to read that image. Please try another file.");
    };

    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    processFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    processFile(event.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    onRemove();

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="mb-7">
      <label className="mb-3 block text-sm font-semibold text-[#334155]">
        Cover Image
      </label>

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="rounded-xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-10 text-center">
        <i className="fa-solid fa-cloud-arrow-up text-3xl text-[#4338CA]"></i>

        <p className="mt-3 text-sm font-medium text-[#334155]">
          Drag and drop your image here
        </p>

        <p className="my-2 text-xs text-[#94A3B8]">or</p>

        <label
          htmlFor={inputId}
          className="inline-block cursor-pointer rounded-lg bg-[#4338CA] px-5 py-2 text-xs font-semibold text-white hover:bg-[#3730A3]">
          Upload Image
        </label>

        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        <p className="mt-3 text-[11px] text-[#94A3B8]">
          Recommended size: 1200 × 630 px
        </p>
      </div>

      {value && (
        <div className="mt-4 overflow-hidden rounded-xl border border-[#E2E5EC] bg-white">
          <Image
            src={value}
            alt="Cover preview"
            width={1200}
            height={630}
            unoptimized
            className="h-44 w-full object-cover"
          />

          <div className="flex items-center justify-between gap-3 px-3 py-2.5">
            <p className="text-[11px] font-medium text-[#64748B]">
              Cover image selected
            </p>

            <button
              type="button"
              onClick={handleRemove}
              className="text-[11px] font-semibold text-red-600 transition hover:text-red-700">
              Remove image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
