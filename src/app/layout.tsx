import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Suite",
  description: "Professional resume builder and ATS analyzer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col relative bg-slate-100">
        <div className="absolute top-0 w-full h-[400px] bg-gradient-to-b from-blue-50 to-slate-100 pointer-events-none z-0" />
        <main className="flex-grow relative z-10">{children}</main>
      </body>
    </html>
  );
}
