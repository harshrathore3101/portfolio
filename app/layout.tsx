import type { Metadata } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harsh Rathore — Full Stack Developer",
  description:
    "Full Stack Developer | JavaScript, TypeScript, React, Node.js | 2+ Years Experience. Building scalable web applications with expertise in frontend and backend development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0a0812] text-zinc-100 font-sans">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
