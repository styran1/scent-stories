import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/shared/BackToTop";
import SessionProvider from "@/components/auth/SessionProvider";
import "./globals.css";

const playfair = localFont({
  src: "./fonts/playfair-display.woff2",
  variable: "--font-serif",
  display: "swap",
  weight: "400 900",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Scent Stories — Every Chapter Has a Scent",
    template: "%s | Scent Stories",
  },
  description:
    "A personalized perfume collection that tells your life story. Custom-crafted fragrances for every milestone, memory, and chapter.",
  keywords: [
    "personalized perfume",
    "custom fragrance",
    "perfume gift",
    "scent collection",
    "life story perfume",
    "chapter collection",
    "luxury personalized gift",
  ],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Scent Stories",
    title: "Scent Stories — Every Chapter Has a Scent",
    description:
      "A personalized perfume collection that tells your life story.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream font-sans antialiased">
        <SessionProvider>
          <Header />
          <main className="pt-16 md:pt-20">{children}</main>
          <Footer />
          <BackToTop />
        </SessionProvider>
      </body>
    </html>
  );
}
