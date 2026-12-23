import type { Metadata, Viewport } from "next";
import { displayFont, bodyFont, monoFont } from "@/lib/fonts";
import "./globals.css";
import { DockNavigation } from "@/components/navigation/DockNavigation";
import MobileNavigation from "@/components/navigation/MobileNavigation";
import { ToastProvider } from "@/components/ui/toast";

const SITE_URL = "https://danyportofolio.vercel.app";

export const viewport: Viewport = {
  themeColor: "#111311",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "Dany Prastya | Full-Stack Web Developer",
    template: "%s | Dany Prastya",
  },
  description:
    "Full-stack web developer based in Bandung, Indonesia. I build custom Next.js web applications, operational dashboards, and workflow automations.",
  keywords: [
    "Dany Prastya",
    "Full-Stack Web Developer",
    "Web Developer Indonesia",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Workflow Automation",
    "Bandung Web Developer",
  ],
  authors: [{ name: "Dany Prastya", url: SITE_URL }],
  creator: "Dany Prastya",
  publisher: "Dany Prastya",
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icons/favicon.ico", sizes: "48x48" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Dany Prastya | Full-Stack Web Developer",
    description:
      "Custom web applications, operational dashboards, and automated workflows built in Bandung, Indonesia.",
    url: SITE_URL,
    siteName: "Dany Prastya",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dany Prastya | Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dany Prastya | Full-Stack Web Developer",
    description:
      "Custom web applications, operational dashboards, and automated workflows built in Bandung, Indonesia.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dany Prastya",
      jobTitle: "Full-Stack Web Developer",
      url: SITE_URL,
      email: "mailto:danyprastyaalhakim@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bandung",
        addressCountry: "ID",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "National Institute of Technology Bandung (ITENAS)",
      },
      sameAs: [
        "https://github.com/danyprastya",
        "https://www.linkedin.com/in/danyprastya/",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Node.js",
        "Firebase",
        "Workflow Automation",
        "IoT Dashboards",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Dany Prastya | Full-Stack Web Developer",
      mainEntity: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Dany Prastya",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body className={`${bodyFont.className} antialiased bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:font-medium"
        >
          Skip to main content
        </a>
        <div className="min-h-screen w-full relative bg-background">
          <DockNavigation />
          <MobileNavigation />
          <ToastProvider>{children}</ToastProvider>
        </div>
      </body>
    </html>
  );
}
