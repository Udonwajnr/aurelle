import { Lato, Marcellus } from "next/font/google";
import { Suspense } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Providers from "@/components/providers/Providers";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { SITE_URL } from "@/data/store";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const viewport = { themeColor: "#f7f4ec" };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Aurelle | Daily skincare", template: "%s | Aurelle" },
  description:
    "Six daily essentials to cleanse, treat and protect, morning and evening.",
  openGraph: { siteName: "Aurelle", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${lato.variable} antialiased`}
    >
      <body className="font-sans">
        <a
          href="#main"
          className="fixed left-4 top-4 z-50 -translate-y-24 bg-forest px-5 py-3 text-ivory focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Providers>
          {/* Suspends only for addresses that are not known at build time. */}
          <Suspense>
            <Header />
          </Suspense>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
