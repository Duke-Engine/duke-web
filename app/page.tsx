import Image from "next/image";
import Link from "next/link";
import { games } from "@/lib/games";
import { latestRelease } from "@/lib/releases";

const link = "underline underline-offset-4 hover:text-white";

export default async function Home() {
  const tags = await Promise.all(games.map(async (g) => (await latestRelease(g))?.tag));
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <p className="text-2xl font-bold leading-snug">
        A deterministic game engine in Java, and an IntelliJ plugin that makes games with it without writing code.
      </p>
      <div className="mt-6 space-y-4 text-zinc-300">
        <p>
          A game here is text files. What a unit is, what it looks like, what it can do, where it stands on a map:
          all of it is .duke blocks the engine reads into your own Java records. Changing how much a unit costs is
          changing a line in a file, not a recompile.
        </p>
        <p>
          The plugin turns those same records into a form, a 3D map editor and a preview, so you can make a game
          without writing code.
        </p>
        <p>
          The engine is a from-scratch reimplementation of the SAGE engine behind Command &amp; Conquer: Generals
          - Zero Hour. What is kept is the architecture; every rule that engine baked in is a knob here.
        </p>
      </div>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-zinc-300">
        <a className={link} href="https://github.com/Duke-Engine/duke-engine">Engine on GitHub</a>
        <a className={link} href="https://github.com/Duke-Engine/duke-plugin">IntelliJ plugin</a>
        <a className={link} href="https://central.sonatype.com/namespace/uz.duke-engine">Maven Central</a>
      </p>

      <h2 className="mt-12 text-xl font-semibold">Games made with it</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {games.map((g, i) => (
          <li key={g.slug}>
            <Link href={`/games/${g.slug}`} className="block overflow-hidden rounded-lg border border-zinc-800 hover:border-zinc-600">
              {g.cover ? (
                <Image src={g.cover} alt="" width={1280} height={720} className="aspect-video w-full object-cover" />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-zinc-900 text-lg text-zinc-500">
                  {g.name}
                </div>
              )}
              <div className="p-4">
                <h3 className="font-semibold">{g.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{g.tagline}</p>
                {tags[i] && <p className="mt-2 text-sm text-zinc-500">{tags[i]}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
