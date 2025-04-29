import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "600px",
        md: "728px",
        lg: "984px",
        xl: "1240px",
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "100ch",
            margin: "0 auto",
            color: "var(--foreground)",
            img: {
              maxWidth: "100%",
              marginTop: "2em",
              marginBottom: "2em",
              borderRadius: "0.75rem",
              boxShadow:
                "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
            },
            "img + em": {
              display: "block",
              textAlign: "center",
              marginTop: "-1.5em",
              marginBottom: "2em",
              fontSize: "0.875rem",
              color: "rgb(107 114 128)",
            },
            h1: { maxWidth: "80ch", margin: "0 auto" },
            h2: {
              maxWidth: "80ch",
              margin: "0 auto",
              marginTop: "2em",
              marginBottom: "1em",
            },
            h3: { maxWidth: "80ch" },
            h4: { maxWidth: "80ch" },
            p: { maxWidth: "80ch" },
            ul: { maxWidth: "80ch" },
            ol: { maxWidth: "80ch" },
            blockquote: { maxWidth: "80ch" },
          },
        },
        lg: {
          css: {
            img: {
              marginTop: "8em",
              marginBottom: "8em",
            },
            "img + em": {
              marginTop: "-2em",
              marginBottom: "3em",
            },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
