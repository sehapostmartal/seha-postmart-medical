import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SehaPostmart - العيادة الرقمية الذكية | مقالات طبية ومنتجات صحية",
  description: "منصة طبية متخصصة تقدم مقالات صحية محسّنة لمحركات البحث ومنتجات DXN الطبيعية. استشارات ذكية ومحتوى موثوق مدعوم بالمصادر العلمية.",
  keywords: ["مقالات طبية", "منتجات طبيعية", "DXN", "صحة", "تغذية", "عناية شخصية", "استشارات صحية", "مكملات غذائية", "طب تكميلي"],
  authors: [{ name: "SehaPostmart Team" }],
  openGraph: {
    title: "SehaPostmart - العيادة الرقمية الذكية",
    description: "منصة طبية متخصصة تقدم مقالات صحية محسّنة لمحركات البحث ومنتجات DXN الطبيعية",
    url: "https://sehapostmart.com",
    siteName: "SehaPostmart",
    type: "website",
    locale: "ar_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "SehaPostmart - العيادة الرقمية الذكية",
    description: "منصة طبية متخصصة تقدم مقالات صحية محسّنة لمحركات البحث ومنتجات DXN الطبيعية",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://sehapostmart.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
