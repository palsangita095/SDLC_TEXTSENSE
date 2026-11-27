"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AosInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = prefersReducedMotion
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("aos-animate");
                observer?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
        );

    const registerElements = () => {
      const autoTargets = document.querySelectorAll<HTMLElement>(
        "main section, body > section, main > div > .rounded-2xl, main > div > .rounded-3xl, [data-aos]",
      );

      let staggerIndex = 0;
      autoTargets.forEach((el) => {
        if (
          el.closest("aside") ||
          el.closest("nav") ||
          el.closest("[role='dialog']") ||
          el.querySelector("aside") ||
          el.classList.contains("container-full") ||
          el.classList.contains("admin-font")
        ) {
          return;
        }
        if (
          el.classList.contains("ui-reveal") ||
          el.classList.contains("chart-enter") ||
          el.classList.contains("aos-animate")
        ) {
          return;
        }

        if (!el.hasAttribute("data-aos")) {
          el.setAttribute("data-aos", "fade-up");
          const delay = Math.min(staggerIndex * 60, 240);
          el.style.transitionDelay = `${delay}ms`;
          staggerIndex += 1;
        } else {
          const explicitDelay = el.getAttribute("data-aos-delay");
          if (explicitDelay) {
            el.style.transitionDelay = `${explicitDelay}ms`;
          }
        }

        if (prefersReducedMotion) {
          el.classList.add("aos-animate");
          return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          requestAnimationFrame(() => {
            el.classList.add("aos-animate");
          });
        } else {
          observer?.observe(el);
        }
      });
    };

    let rafId = 0;
    let mutationObserver: MutationObserver | null = null;

    // Wait until React hydration & streaming segments settle before mutating DOM
    const initTimer = window.setTimeout(() => {
      registerElements();

      mutationObserver = new MutationObserver(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(registerElements);
      });

      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }, 350);

    return () => {
      window.clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
      mutationObserver?.disconnect();
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
