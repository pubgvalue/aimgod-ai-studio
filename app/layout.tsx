import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIMGOD AI STUDIO",
  description: "AI-powered PUBG Mobile video editing studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
