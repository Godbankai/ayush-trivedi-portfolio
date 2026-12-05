import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayush Trivedi — AI/ML Developer & Full-Stack Engineer",
  description: "Portfolio of Ayush Trivedi — AI/ML Developer & Full-Stack Engineer. Building intelligent systems with Python, FastAPI, Computer Vision, and Modern Web Technologies.",
  keywords: ["AI/ML Developer", "Full-Stack Engineer", "Python", "FastAPI", "Computer Vision", "Machine Learning", "Portfolio"],
  authors: [{ name: "Ayush Trivedi" }],
  creator: "Ayush Trivedi",
  publisher: "Ayush Trivedi",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ayushtrivedi.dev",
    title: "Ayush Trivedi — AI/ML Developer & Full-Stack Engineer",
    description: "Portfolio of Ayush Trivedi — Building intelligent systems that see, hear, and act.",
    siteName: "Ayush Trivedi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Trivedi — AI/ML Developer",
    description: "Building intelligent systems that see, hear, and act.",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ayush Trivedi",
  "url": "https://ayushtrivedi.dev",
  "jobTitle": "AI/ML Developer & Full-Stack Engineer",
  "worksFor": {
    "@type": "Organization",
    "name": "Independent AI/ML Engineer"
  },
  "alumniOf": [
    {
      "@type": "EducationalOrganization",
      "name": "Lovely Professional University"
    },
    {
      "@type": "EducationalOrganization",
      "name": "Invertis University"
    }
  ],
  "knowsAbout": [
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "OpenCV",
    "MediaPipe",
    "FastAPI",
    "Python",
    "Next.js",
    "React",
    "TypeScript",
    "Full-Stack Engineering"
  ],
  "sameAs": [
    "https://github.com/Godbankai",
    "https://linkedin.com/in/ayush-trivedi"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}