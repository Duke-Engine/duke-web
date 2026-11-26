import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { games } from "@/lib/games";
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
  title: { default: "Duke Engine: a deterministic game engine in Java", template: "%s · Duke Engine" },
  description:
    "A deterministic game engine in Java where a game is text files, an IntelliJ plugin that edits them, and the games made with it.",
};

const GITHUB = "https://github.com/Duke-Engine";
const nav = "text-sm text-mute transition-colors hover:text-white";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
      {/* Duke is drawn in black: he needs a light tile on a dark page. */}
      <span className="grid size-7 place-items-center rounded-md bg-white">
        <Image src="/duke.svg" alt="" width={22} height={22} />
      </span>
      Duke Engine
    </Link>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-20 border-b border-line/70 bg-ink/80 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5">
            <Brand />
            <nav className="flex items-center gap-5">
              <Link href="/#engine" className={`${nav} hidden sm:block`}>Engine</Link>
              <Link href="/#start" className={`${nav} hidden sm:block`}>Get started</Link>
              <Link href="/#games" className={nav}>Games</Link>
              <a
                href={GITHUB}
                className="rounded-md border border-line px-3 py-1.5 text-sm transition-colors hover:border-slate-500"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-line">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Brand />
              <p className="mt-4 max-w-xs text-sm leading-6 text-mute">
                A deterministic game engine in Java. Open source under the MIT license.
              </p>
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-mute">Project</h2>
              <ul className="mt-4 space-y-2.5">
                <li><a className={nav} href={`${GITHUB}/duke-engine`}>Engine</a></li>
                <li><a className={nav} href={`${GITHUB}/duke-plugin`}>IntelliJ plugin</a></li>
                <li><a className={nav} href="https://central.sonatype.com/namespace/uz.duke-engine">Maven Central</a></li>
                <li><a className={nav} href={`${GITHUB}/duke-web`}>This site</a></li>
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-mute">Games</h2>
              <ul className="mt-4 space-y-2.5">
                {games.map((g) => (
                  <li key={g.slug}><Link className={nav} href={`/games/${g.slug}`}>{g.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
