import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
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

const NOTES: Record<Platform, (file: string) => React.ReactNode> = {
  windows: () =>
    "Run it. It installs for you alone, so no administrator is needed. " +
    "Unsigned, so SmartScreen asks once: More info → Run anyway.",
  macos: () => "Open it and drag the app to Applications. Unsigned, so the first launch is right-click → Open.",
  deb: (file) => <code>sudo apt install ./{file}</code>,
  rpm: (file) => <code>sudo dnf install ./{file}</code>,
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
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold">{game.name}</h1>
      <p className="mt-2 text-lg text-zinc-300">{game.tagline}</p>
      <p className="mt-4 text-zinc-400">{game.description}</p>
      {game.cover && (
        <Image src={game.cover} alt="" width={1280} height={720} priority className="mt-6 w-full rounded-lg" />
      )}

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Download</h2>
        {!release ? (
          <p className="mt-3 text-zinc-400">No release yet</p>
        ) : (
          <>
            <p className="mt-2 text-zinc-400">
              {release.tag}, {new Date(release.publishedAt).toLocaleDateString("en-US", {
                year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
              })}
            </p>
            {primary && (
              <a
                href={`/download/${game.slug}/${primary}`}
                className="mt-4 block rounded-lg bg-white px-6 py-4 text-center text-lg font-semibold text-black hover:bg-zinc-200 sm:inline-block"
              >
                {`Download for ${LABELS[primary]}`}
              </a>
            )}
            <p className="mt-4 text-sm text-zinc-400">
              Each one carries its own Java runtime, so there is nothing to install first.
            </p>
            <ul className="mt-3 divide-y divide-zinc-800 rounded-lg border border-zinc-800">
              {rows.map(({ p, asset }) => (
                <li key={p} className="p-4">
                  <a href={`/download/${game.slug}/${p}`} className="inline-block py-1 font-medium underline underline-offset-4">
                    {LABELS[p]}
                  </a>
                  <span className="ml-2 text-zinc-500">{Math.round(asset.size / 1048576)} MB</span>
                  <p className="mt-1 break-words text-sm text-zinc-500">{NOTES[p](asset.name)}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {game.shots.length > 0 && (
        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          {game.shots.map((src) => (
            <a key={src} href={src}>
              <Image src={src} alt="" width={1280} height={720} className="w-full rounded-lg" />
            </a>
          ))}
        </section>
      )}
    </main>
  );
}
