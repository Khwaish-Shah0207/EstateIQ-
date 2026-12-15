import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EstateIQ — AI Real Estate Sales & Lead Management",
  description:
    "Capture prospective buyers, qualify them with AI in English & Hinglish, score purchase intent transparently, schedule site visits, and approve follow-ups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
