"use client";

import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
//import { useEffect } from "react";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // useEffect(() => {
  //   // Set initial theme based on system preference
  //   const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  //   document.documentElement.setAttribute(
  //     "data-theme",
  //     isDark ? "dark" : "light"
  //   );

  //   // Listen for system theme changes
  //   const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  //   const handleChange = (e: MediaQueryListEvent) => {
  //     document.documentElement.setAttribute(
  //       "data-theme",
  //       e.matches ? "dark" : "light"
  //     );
  //   };

  //   mediaQuery.addEventListener("change", handleChange);
  //   return () => mediaQuery.removeEventListener("change", handleChange);
  // }, []);

  return (
    <Theme accentColor="blue" grayColor="slate" scaling="100%" radius="medium">
      {children}
    </Theme>
  );
}
