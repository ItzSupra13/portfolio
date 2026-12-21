import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://asterdev.vercel.app";
const SITE_TITLE = "Aster Dev — Supratim Chakraborty | GPU Kernels & ML Systems";
const SITE_DESCRIPTION = "Supratim Chakraborty (Aster Dev) - Wannabe Game Developer building CUDA kernels and ML systems from scratch. Deep-dives on performance and RL.";
const OG_IMAGE_URL = "/og.png";

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Aster Dev",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed" },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Aster Dev",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Aster Dev — Supratim Chakraborty Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@aster_dev_",
    creator: "@aster_dev_",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Aster Dev",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "Person",
      name: "Supratim Chakraborty",
      alternateName: "Aster Dev",
      url: SITE_URL,
      jobTitle: "ML Systems & GPU Kernel Engineer",
      // sameAs: ["https://github.com/...", "https://x.com/..."],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster richColors position="bottom-right" />
        <Analytics />
      </body>
    </html>
  );
}