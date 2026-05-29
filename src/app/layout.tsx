import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VBYZ | Summer 2026",
  description:
    "A fashion ecommerce storefront inspired by the VBYZ Summer 2026 campaign.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
