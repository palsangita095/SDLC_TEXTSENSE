"use client";

import React from "react";
import AosInitializer from "@/components/common/AosInitializer";
import Navbar from "./User/Navbar"
import Footer from "./User/Footer";
import { Props } from "@/type/interface/auth/auth.interface";
import { usePathname } from "next/navigation";

export default function ProviderLayout({ children }: Props) {
  // Checking which page the user is on
  const pathname = usePathname();

  // The login page reproduces the standalone login.html design (it ships its
  // own header), so the site Navbar/Footer are hidden there. Admin pages and
  // the user dashboard use their own layouts. The modal states showcases also
  // reproduce their source page headers and need no marketing chrome.
  const hideLayout =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard") ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/verification" ||
    pathname === "/set-password" ||
    pathname === "/modal" ||
    pathname === "/category-modal" ||
    pathname === "/category-detail" ||
    pathname === "/category-loading";

  const noFooterTopBorder =
    pathname.startsWith("/about") ||
    pathname === "/contact" ||
    pathname === "/howitworks" ||
    pathname === "/features" ||
    pathname === "/articles";

  return (
    <>
      <AosInitializer />
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer topBorder={!noFooterTopBorder} />}
    </>
  );
}