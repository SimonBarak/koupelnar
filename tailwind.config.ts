import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  darkMode: "media",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "65ch",
            margin: "0 auto",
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
            h1: { maxWidth: "65ch", margin: "0 auto" },
            h2: {
              maxWidth: "65ch",
              margin: "0 auto",
              marginTop: "2em",
              marginBottom: "1em",
            },
            h3: { maxWidth: "65ch" },
            h4: { maxWidth: "65ch" },
            p: { maxWidth: "65ch" },
            ul: { maxWidth: "65ch" },
            ol: { maxWidth: "65ch" },
            blockquote: { maxWidth: "65ch" },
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
