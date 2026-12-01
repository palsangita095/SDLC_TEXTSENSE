"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "How it works", href: "/howitworks" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

type AuthNavbarProps = {
  hideLoginButton?: boolean;
  hideNavLinks?: boolean;
};

const AuthNavbar = ({
  hideLoginButton = false,
  hideNavLinks = false,
}: AuthNavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header>
      <div className="w-full rounded-t-3xl border border-white/70 bg-gradient-to-b from-[#849EE0] via-[#EDF1FC] to-white">
        <div className="container mx-auto">
          <nav className="relative flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
            <div className="flex w-full items-center justify-between lg:w-auto">
              <div className="shrink-0">
                <Link href="/" className="flex items-center">
                  <Image
                    src="/assets/images/home_page/logo.png"
                    alt="TEXTSENSE Logo"
                    width={175}
                    height={66}
                    priority
                    className="block h-auto w-[165px] sm:w-[175px]"
                  />
                </Link>
              </div>

              {!hideNavLinks && (
                <button
                  type="button"
                  aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((current) => !current)}
                  className="cursor-pointer text-3xl lg:hidden"
                >
                  <i className={mobileOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
                </button>
              )}
            </div>

            {!hideNavLinks && (
              <div
                className={
                  mobileOpen
                    ? "absolute left-0 top-full z-50 w-full border-b border-white/70 bg-white px-5 py-4 shadow-lg lg:static lg:block lg:w-auto lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
                    : "hidden lg:block"
                }
              >
                <ul className="flex flex-col lg:flex-row lg:items-center">
                  {navLinks.map((link) => (
                    <li key={link.label} className="py-2 lg:ml-6 lg:py-0 xl:ml-8">
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-inter font-semibold text-[#475569] hover:text-blue-600"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!hideLoginButton && (
              <div
                className={
                  hideNavLinks
                    ? "flex shrink-0 items-center"
                    : "hidden shrink-0 items-center lg:flex"
                }
              >
                <Link
                  href="/login"
                  className="inline-flex items-center whitespace-nowrap rounded-xl bg-[#4338CABF] px-5 py-3 font-inter text-sm font-semibold text-white shadow-lg hover:bg-blue-700"
                >
                  Log in
                  <i className="fa-solid fa-right-from-bracket ml-2"></i>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default AuthNavbar;
