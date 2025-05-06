import type { Metadata } from "next";

// Rest of the CSS
import "@radix-ui/themes/styles.css";

import "./globals.css";
import "@/styles/theme.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Simon Barak",
  description:
    "Simon Barak Project Library - Product Design & Software Engineering",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <div>{modal}</div>
        <Header />
        {children}
        <footer className="flex justify-center items-center h-96">
          <div className="text-gray-11">{"© 2025 Simon Barak"}</div>
        </footer>
      </body>
    </html>
  );
}
