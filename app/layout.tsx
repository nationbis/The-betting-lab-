import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Betting Lab | Sports Command Center",
  description: "Your personal sports command center. Organize game day, follow matchups, and track your selections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
