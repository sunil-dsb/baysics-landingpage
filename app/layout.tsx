import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MobileDemoBar } from "@/components/site/MobileDemoBar";
import { JsonLd } from "@/components/site/JsonLd";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ogImage } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const roslindale = localFont({
  src: "./fonts/Roslindale.woff2",
  weight: "300 400",
  display: "swap",
  variable: "--font-roslindale",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "baysics · Restaurant LMS and staff training app",
    template: "%s · baysics",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.maker }],
  creator: site.maker,
  publisher: site.name,
  category: "Business software",
  verification: {
    google: "R3Ui3ydIML9Zkcq9HgKBAUXK2HGBImOL434O47g_FBU",
  },
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: site.locale, url: "/", title: site.title, description: site.shortDescription, images: [ogImage] },
  twitter: { card: "summary_large_image", title: site.title, description: site.shortDescription, images: [ogImage] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf7ef",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${roslindale.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-4 z-50 -translate-y-24 rounded-full bg-white px-4 py-2.5 text-base text-ink shadow-[0_0_0_2px_var(--color-blue)] transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileDemoBar />
        </MotionProvider>
        <JsonLd data={[organizationSchema, websiteSchema]} />
      </body>
    </html>
  );
}
