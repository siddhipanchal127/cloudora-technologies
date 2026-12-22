
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://cloudora-technologies.vercel.app"),
  title: {
    default: "Cloudora Technologies | Build Smarter. Grow Faster.",
    template: "%s | Cloudora Technologies",
  },
  description:
    "Cloudora Technologies builds modern business websites, e-commerce stores, custom web applications, CRM systems and digital solutions for businesses in India and worldwide.",
  applicationName: "Cloudora Technologies",
  keywords: [
    "Cloudora Technologies",
    "website development company",
    "web development",
    "business website development",
    "e-commerce development",
    "custom web applications",
    "CRM development",
    "SaaS development",
    "digital solutions",
  ],
  authors: [{ name: "Cloudora Technologies" }],
  creator: "Cloudora Technologies",
  publisher: "Cloudora Technologies",
  category: "technology",
  verification: {
  google: "jPuEVOhkHHeHW1IWnKJ1MpXe9_zIXZ5Sc-ogPKYo7RM",
},
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Cloudora Technologies | Build Smarter. Grow Faster.",
    description:
      "Thoughtful websites, applications and digital solutions designed to help businesses grow.",
    siteName: "Cloudora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
  {
    url: "/og-image.png",
    alt: "Cloudora Technologies - Build Smarter. Grow Faster.",
  },
],
  },
  twitter: {
    images: ["/og-image.png"],
    card: "summary_large_image",
    title: "Cloudora Technologies | Build Smarter. Grow Faster.",
    description:
      "Modern websites, custom applications and digital solutions for growing businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
