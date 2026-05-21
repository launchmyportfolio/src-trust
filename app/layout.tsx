import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://src-trust.org"),
  title: "SRC-Trust | Compassion With Structure",
  description:
    "SRC-Trust is a modern charitable organization delivering education support, food relief, medical camps, emergency response, and community welfare with transparency and dignity.",
  icons: {
    icon: "/src-trust-logo.svg",
    shortcut: "/src-trust-logo.svg",
    apple: "/src-trust-logo.svg"
  },
  keywords: [
    "charity",
    "trust",
    "ngo",
    "donation",
    "medical camp",
    "education support",
    "community welfare"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-ink antialiased dark:bg-[#060b10] dark:text-white">
        {children}
      </body>
    </html>
  );
}
