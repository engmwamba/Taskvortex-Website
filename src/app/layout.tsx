import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Work from anywhere`, template: `%s | ${site.name}` },
  description: site.description,
  robots: { index: false, follow: false }, // demonstration should not be indexed before launch
  openGraph: { title: site.name, description: site.description, type: "website", images: ["/images/freelancer-hero.webp"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080d2b" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="min-w-[320px] overflow-x-clip"><Header /><main id="main-content">{children}</main><Footer /></body></html>;
}
