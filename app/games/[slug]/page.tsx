import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gameOf } from "@/lib/games";
import { assetFor, platformOf, PLATFORMS, type Platform } from "@/lib/platform";
import { latestRelease } from "@/lib/releases";

const LABELS: Record<Platform, string> = {
  windows: "Windows",
  macos: "macOS (Apple silicon)",
  deb: "Linux (Debian, Ubuntu)",
  rpm: "Linux (Fedora, RHEL, openSUSE)",
};

const command = "break-all rounded bg-ink px-1.5 py-0.5 font-mono text-xs text-slate-300";

const NOTES: Record<Platform, (file: string) => React.ReactNode> = {
  windows: () =>
    "Run it. It installs for you alone, so no administrator is needed. " +
    "Unsigned, so SmartScreen asks once: More info → Run anyway.",
  macos: () => "Open it and drag the app to Applications. Unsigned, so the first launch is right-click → Open.",
  deb: (file) => <code className={command}>sudo apt install ./{file}</code>,
  rpm: (file) => <code className={command}>sudo dnf install ./{file}</code>,
};

const ORDER = Object.keys(PLATFORMS) as Platform[];

export async function generateMetadata({ params }: PageProps<"/games/[slug]">): Promise<Metadata> {
  const game = gameOf((await params).slug);
  if (!game) return {};
  return {
    title: game.name,
    description: game.tagline,
    openGraph: game.cover ? { images: [game.cover] } : undefined,
  };
}

export default async function GamePage({ params }: PageProps<"/games/[slug]">) {
  const game = gameOf((await params).slug);
  if (!game) notFound();
  const release = await latestRelease(game);
  const mine = platformOf((await headers()).get("user-agent") ?? "");
  const primary = release && mine && assetFor(release.assets, mine) ? mine : null;
  const rows = release ? ORDER.flatMap((p) => {
    const asset = assetFor(release.assets, p);
    return asset ? [{ p, asset }] : [];
  }) : [];

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <Link href="/#games" className="text-sm text-mute transition-colors hover:text-white">
        <span aria-hidden>←</span> All games
      </Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">{game.name}</h1>
      <p className="mt-4 max-w-2xl text-xl leading-8 text-slate-300">{game.tagline}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div>
          {game.cover ? (
            <Image
              src={game.cover}
              alt=""
              width={1280}
              height={720}
              priority
              sizes="(min-width: 1024px) 760px, 100vw"
              className="w-full rounded-2xl border border-line"
            />
          ) : (
            // No picture yet: the game's name on the site's own grid.
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-line">
              <div aria-hidden className="backdrop absolute inset-0" />
              <p className="relative grid size-full place-items-center font-mono text-2xl text-slate-500">{game.name}</p>
            </div>
          )}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-mute">{game.description}</p>
        </div>

        <aside className="rounded-2xl border border-line bg-panel p-6 lg:sticky lg:top-20">
          <h2 className="font-mono text-xs uppercase tracking-widest text-ember-soft">Download</h2>
          {!release ? (
            <p className="mt-4 text-mute">No release yet</p>
          ) : (
            <>
              <p className="mt-4 font-mono text-2xl font-medium">{release.tag}</p>
              <p className="mt-1 text-sm text-mute">
                {new Date(release.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
                })}
              </p>
              {primary && (
                <a
                  href={`/download/${game.slug}/${primary}`}
                  className="mt-5 block rounded-lg bg-ember px-5 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-ember-soft"
                >
                  {`Download for ${LABELS[primary]}`}
                </a>
              )}
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {rows.map(({ p, asset }) => (
                  <li key={p} className="py-4">
                    <a
                      href={`/download/${game.slug}/${p}`}
                      className="group flex items-baseline justify-between gap-3 font-medium"
                    >
                      <span className="underline decoration-line underline-offset-4 group-hover:decoration-ember">
                        {LABELS[p]}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-mute">
                        {Math.round(asset.size / 1048576)} MB
                      </span>
                    </a>
                    <p className="mt-2 text-sm leading-6 text-mute">{NOTES[p](asset.name)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-mute">
                Each one carries its own Java runtime, so there is nothing to install first.
              </p>
            </>
          )}
        </aside>
      </div>

      {game.shots.length > 0 && (
        <section className="mt-16">
          <h2 className="font-mono text-xs uppercase tracking-widest text-ember-soft">Screenshots</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {game.shots.map((src) => (
              <a key={src} href={src} className="overflow-hidden rounded-xl border border-line transition-colors hover:border-slate-500">
                <Image src={src} alt="" width={1280} height={720} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="w-full" />
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
