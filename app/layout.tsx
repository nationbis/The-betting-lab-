import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "The Betting Lab | Your Sports Command Center",
  description: "Your games, your providers, your research and your bet tracker in one personal sports command center."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
