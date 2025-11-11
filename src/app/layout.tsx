import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://labelcore.ai"),
  title: "LabelCore.AI - Medical AI Annotation at Every Scale",
  description: "From gold standard physician annotations to AI-powered hybrid solutions and ready-to-use datasets. Choose your accuracy tier.",
  keywords: "medical AI, annotation, physician, healthcare, machine learning, FDA, datasets",
  authors: [{ name: "LabelCore" }],
  openGraph: {
    title: "LabelCore.AI - Medical AI Annotation at Every Scale",
    description: "From gold standard physician annotations to AI-powered hybrid solutions and ready-to-use datasets.",
    url: "https://labelcore.ai",
    siteName: "LabelCore.AI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LabelCore.AI - Medical AI Annotation Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LabelCore.AI - Medical AI Annotation at Every Scale",
    description: "From gold standard physician annotations to AI-powered hybrid solutions and ready-to-use datasets.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
