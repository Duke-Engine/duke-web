import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Duke Engine", template: "%s · Duke Engine" },
  description: "Games made with Duke Engine, a deterministic game engine in Java. Download them here.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="font-semibold">Duke Engine</Link>
          <a href="https://github.com/Duke-Engine" className="py-2 text-zinc-400 hover:text-white">GitHub</a>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="mx-auto w-full max-w-4xl px-4 py-8 text-sm text-zinc-500">
          Duke Engine is open source under the MIT license.
        </footer>
      </body>
    </html>
  );
}
