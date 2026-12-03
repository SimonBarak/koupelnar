// Rest of the CSS
import "@radix-ui/themes/styles.css";

import "./globals.css";
import "@/styles/theme.css";
import Header from "@/components/Header";

import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://koupelnar.cz"),

  title: {
    default: "Rekonstrukce a návrhy koupelen | Šimon Bařák – Ostrava",
    template: "%s | Šimon Bařák",
  },

  description:
    "Navrhuji a realizuji koupelny v Ostravě a okolí. Důraz na kvalitní řemeslo, precizní provedení a nadčasový design. Kontaktujte Šimona Bařáka.",

  openGraph: {
    title: "Rekonstrukce a návrhy koupelen | Šimon Bařák",
    description:
      "Návrhy a realizace koupelen v Ostravě a okolí. Kvalitní řemeslo, preciznost a nadčasový design.",
    url: "https://koupelnar.cz",
    siteName: "Šimon Bařák",
    locale: "cs_CZ",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Návrhy a realizace koupelen – Šimon Bařák",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className={`antialiased`}>
        <div>{modal}</div>
        <Header />
        {children}

        <footer className="bg-gray-800 text-gray-300">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* About */}
              <div>
                <h3 className="text-white text-xl font-semibold mb-4">
                  Koupelnar.cz
                </h3>
                <p className="text-sm text-gray-400">
                  © 2026 Simon Barak. Všechny prává vyhrazena.
                </p>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-white text-lg font-semibold mb-4">
                  Kontakt
                </h3>

                <div className="flex flex-col gap-3 text-sm">
                  <a
                    href="tel:+420123456789"
                    className="hover:text-white transition"
                  >
                    Tel: +420 777 654 224
                  </a>

                  <a
                    href="mailto:barak.simon.as@gmail.com"
                    className="hover:text-white transition"
                  >
                    Email: barak.simon.as@gmail.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div>
                <h3 className="text-white text-lg font-semibold mb-4">
                  Adresa
                </h3>

                <p className="text-sm text-gray-400 leading-6">
                  Májova 401/34
                  <br />
                  735 42, Těrlicko
                  <br />
                  Česká republika
                </p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
