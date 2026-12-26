import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Firaol Worku | Product & Technology Portfolio",
    template: "%s | Firaol Worku",
  },
  description:
    "Product and technology work by Firaol Worku: digital health, human-centred software, AI prototyping, and practical systems engineering.",
  keywords: [
    "Firaol Worku",
    "Product design",
    "Digital health",
    "AI prototyping",
    "Next.js",
    "Healthcare technology",
  ],
  openGraph: {
    title: "Firaol Worku | Product & Technology Portfolio",
    description:
      "Exploring practical software, digital health, and human-centred AI systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
