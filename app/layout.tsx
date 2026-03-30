import type { Metadata, Viewport } from "next";
import localFont from 'next/font/local';
import "./globals.css";

const soriaFont = localFont({
  src: "../public/soria-font.ttf",
  variable: "--font-soria",
});

const vercettiFont = localFont({
  src: "../public/Vercetti-Regular.woff",
  variable: "--font-vercetti",
});

export const metadata: Metadata = {
  title: "Nikhil D Souza",
  description: "iOS & Android Developer from Bengaluru. Building Swift, SwiftUI, Kotlin apps and more.",
  keywords: "Nikhil D Souza, iOS Developer, Android Developer, SwiftUI, Kotlin, Swift, Mobile Developer, Portfolio",
  authors: [{ name: "Nikhil D Souza" }],
  creator: "Nikhil D Souza",
  publisher: "Nikhil D Souza",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Nikhil D Souza — iOS & Android Developer",
    description: "iOS & Android Developer from Bengaluru. Building Swift, SwiftUI, Kotlin apps and more.",
    siteName: "Nikhil D Souza's Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil D Souza — iOS & Android Developer",
    description: "iOS & Android Developer from Bengaluru. Building Swift, SwiftUI, Kotlin apps and more.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overscroll-y-none">
      <body
        className={`${soriaFont.variable} ${vercettiFont.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
