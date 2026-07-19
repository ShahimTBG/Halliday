import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://halliday.systems";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Halliday Systems — Never Miss Another Call.",
    template: "%s — Halliday Systems",
  },
  description:
    "Halliday Systems builds AI voice receptionists that answer every customer call 24/7 — taking orders, booking reservations, and integrating directly into restaurant operations.",
  keywords: [
    "AI voice receptionist",
    "restaurant AI phone answering",
    "AI phone ordering",
    "restaurant call automation",
    "voice AI for restaurants",
    "AI reservations",
  ],
  authors: [{ name: "Halliday Systems" }],
  creator: "Halliday Systems",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Halliday Systems — Never Miss Another Call.",
    description:
      "AI voice receptionists that answer calls, take orders, book reservations, and integrate directly into restaurant operations.",
    siteName: "Halliday Systems",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Halliday Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Halliday Systems — Never Miss Another Call.",
    description:
      "AI voice receptionists that answer calls, take orders, book reservations, and integrate directly into restaurant operations.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
