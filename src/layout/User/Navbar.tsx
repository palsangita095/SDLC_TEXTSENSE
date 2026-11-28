"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "How it works", href: "/howitworks" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

const activeLinkClass =
  "relative text-[#4338CA] font-semibold font-inter after:absolute after:left-0 after:-bottom-2 after:h-[3px] after:w-full after:rounded-full after:bg-gradient-to-r after:from-[#4F46E5] after:to-[#818CF8] after:content-['']";

const idleLinkClass =
  "text-[#475569] font-semibold font-inter hover:text-blue-600";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-[0_2px_16px_rgba(15,23,42,0.05)] transition-all duration-300">
      <div className="w-full border-b border-transparent [border-image:linear-gradient(to_right,#4F46E5,#666BEF,#818CF8)_1]">
        <div className="custom-container">
          <nav className="relative flex h-[84px] items-center justify-between gap-4 sm:h-[92px]">
            {/* LOGO + MOBILE TOGGLE */}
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

              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="ml-4 cursor-pointer text-3xl text-[#475569] lg:hidden"
                onClick={() => setMobileOpen((currentValue) => !currentValue)}
              >
                <i
                  className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"}`}
                ></i>
              </button>
            </div>

            {/* CENTER LINKS (desktop) / DROPDOWN PANEL (mobile) */}
            <div
              className={
                mobileOpen
                  ? "absolute left-0 top-full z-50 w-full border-b border-slate-100 bg-white px-5 pt-4 pb-5 shadow-lg lg:static lg:flex lg:flex-1 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:pb-0 lg:shadow-none"
                  : "hidden lg:flex lg:flex-1"
              }
            >
              <ul className="flex w-full flex-col items-center lg:flex-row lg:justify-center">
                {navLinks.map((link) => (
                  <li
                    key={link.label}
                    className="mb-4 w-full text-center lg:mb-0 lg:w-auto lg:mx-3 xl:mx-4"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={
                        isActive(link.href) ? activeLinkClass : idleLinkClass
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* MOBILE LOG IN */}
              <div className="mt-1 w-full lg:hidden">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-[#4338CA] px-5 py-3 text-sm font-inter font-semibold text-white shadow-lg hover:bg-blue-700"
                >
                  Log in
                  <i className="fa-solid fa-right-from-bracket ml-2"></i>
                </Link>
              </div>
            </div>

            {/* DESKTOP LOG IN */}
            <div className="hidden shrink-0 lg:block">
              <Link
                href="/login"
                className="inline-flex items-center whitespace-nowrap rounded-xl bg-[#4338CA] px-5 py-3 text-sm font-inter font-semibold text-white shadow-lg hover:bg-blue-700"
              >
                Log in
                <i className="fa-solid fa-right-from-bracket ml-2"></i>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
