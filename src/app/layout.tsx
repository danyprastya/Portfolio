import type { Metadata } from "next";
import { inter, plusJakarta } from "@/lib/fonts";
import "./globals.css";
import { DockNavigation } from "@/components/navigation/DockNavigation";
import MobileNavigation from "@/components/navigation/MobileNavigation";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "Dany Prastya | Software Engineer",
  description:
    "Software Engineer in Indonesia building full-stack web applications, backend APIs, and automated workflows.",
  keywords: [
    "Software Engineer",
    "Full-Stack Engineer",
    "Backend Development",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Workflow Automation",
    "Dany Prastya",
  ],
  authors: [{ name: "Dany Prastya" }],
  creator: "Dany Prastya",
  publisher: "Dany Prastya",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://danyportofolio.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dany Prastya | Software Engineer",
    description:
      "Software Engineer in Indonesia building full-stack web applications, backend APIs, and automated workflows.",
    url: "https://danyportofolio.vercel.app",
    siteName: "Dany Prastya",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dany Prastya | Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dany Prastya | Software Engineer",
    description:
      "Software Engineer in Indonesia building full-stack web applications, backend APIs, and automated workflows.",
    images: ["/og-image.png"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/icons/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icons/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/icons/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#111210" />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:font-medium"
        >
          Skip to main content
        </a>
        <div
          className={`${inter.className} min-h-screen w-full relative bg-background`}
        >
          <div
            className="fixed inset-0 z-0 bg-background"
          />
          <DockNavigation />
          <MobileNavigation />
          <ToastProvider>{children}</ToastProvider>
        </div>
      </body>
    </html>
  );
}
