import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://koupelnar.cz"),

  title: "Koupelnář | Obkladač | Ostrava",

  description: "Realizace obkladů a dlažeb. Moderní koupelny. Ostrava a okolí",

  applicationName: "Koupelnář.cz",

  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: "https://koupelnar.cz",
    siteName: "Koupelnář.cz",
    title: "Koupelnář | Obkladač | Ostrava",
    description: "Realizace obkladů a dlažeb. Ostrava a okolí",
    images: [
      {
        url: "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1796467651/koupelnar/og-messanger.jpg",
        width: 1200,
        height: 630,
        alt: "Koupelnář | Obkladač | Ostrava",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Koupelnář | Obkladač | Ostrava",
    description: "Realizace obkladů, poctivě a do detailu.",
    images: ["/opengraph-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="cs"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-black`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
