import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nova-ring.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nova Ring | The Universal NFC Key & Smart Wearable",
    template: "%s | Nova Ring",
  },
  description:
    "Aerospace-grade Grade 5 Titanium smart ring combining NFC universal automotive access, continuous biometric sync, and pulse-authenticated contactless payments.",
  openGraph: {
    type: "website",
    title: "Nova Ring | The Universal Key",
    description:
      "Grade 5 Titanium smart ring with NFC proximity access, biometric sync, and contactless payments.",
    url: siteUrl,
    images: [{ url: "/media/shot-1.png", width: 1200, height: 630, alt: "Nova Ring Titanium Smart Ring" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nova Ring | The Universal Key",
    description:
      "Grade 5 Titanium smart ring with NFC proximity access, biometric sync, and contactless payments.",
    images: ["/media/shot-1.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${spaceMono.variable} antialiased bg-black text-titanium`}
      >
        {children}
      </body>
    </html>
  );
}
