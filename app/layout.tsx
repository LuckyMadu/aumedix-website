import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aumedix - Your Family Health Partner | Book Doctors Online",
  description:
    "Book doctor appointments instantly with Aumedix. Find trusted doctors, manage family health, and access affordable healthcare in Sri Lanka. Download now!",
  keywords:
    "doctor booking, healthcare app, Sri Lanka, medical appointments, teleconsultation, family health",
  authors: [{ name: "Aumedix" }],
  openGraph: {
    title: "Aumedix - Your Family Health Partner",
    description:
      "Healthcare Made Simple, Accessible & Affordable. Connect with trusted doctors, book appointments instantly.",
    type: "website",
    locale: "en_US",
    siteName: "Aumedix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aumedix - Your Family Health Partner",
    description:
      "Healthcare Made Simple, Accessible & Affordable. Connect with trusted doctors, book appointments instantly.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${sora.variable} ${dmSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
