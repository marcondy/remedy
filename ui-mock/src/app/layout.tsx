import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remedy — Share & Need",
  description:
    "Apple-style interactive mock: share sealed surplus or find the same molecule nearby.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
