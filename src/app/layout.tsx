import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FixTrack — Service workspace",
  description: "A clearer way to manage repair jobs, service tickets and customer updates.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
