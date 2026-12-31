"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function PageScrollManager() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const pathChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isRefresh = !pathChanged && navigation?.type === "reload";

    if (!isRefresh && !pathChanged) return;

    if (!isRefresh && window.location.hash) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      const scrollToSection = () => {
        document.getElementById(targetId)?.scrollIntoView({ block: "start" });
      };
      const frame = requestAnimationFrame(scrollToSection);
      const firstTimeout = window.setTimeout(scrollToSection, 100);
      const finalTimeout = window.setTimeout(scrollToSection, 350);

      return () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(firstTimeout);
        window.clearTimeout(finalTimeout);
      };
    }

    if (isRefresh && window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const scrollToPageTop = () => {
      window.scrollTo(0, 0);
      root.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollToPageTop();
    const frame = requestAnimationFrame(scrollToPageTop);
    const firstTimeout = window.setTimeout(scrollToPageTop, 100);
    const finalTimeout = window.setTimeout(() => {
      scrollToPageTop();
      root.style.scrollBehavior = previousScrollBehavior;
    }, 350);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(firstTimeout);
      window.clearTimeout(finalTimeout);
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [pathname]);

  return null;
}
