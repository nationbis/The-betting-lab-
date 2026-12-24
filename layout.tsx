import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Betting Lab | Sports Research",
  description: "Research, compare markets, and track your sports betting analysis.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
