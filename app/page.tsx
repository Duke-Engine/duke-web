import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { games } from "@/lib/games";
import { assetFor } from "@/lib/platform";
import { latestRelease, type Release } from "@/lib/releases";
import { CodeWindow, dukeLine, gradleLine, Lines } from "./code";

// A real unit of Duke Skirmish (the engine's example game), shortened to fit a screen.
const UNIT = `; The line unit: a price and a few numbers.
Unit
  Name = Soldier
  KindOf = [INFANTRY, SELECTABLE, CAN_ATTACK]
  Geometry = Cylinder
    Radius = 4
    Height = 11
  End
  BuildCost = 100
  BuildTime = 6
  Model = models/units/soldier.glb
  Modules = [
    ActiveBody
      MaxHealth = 120
    End,
    MoveUpdate
      Speed = 22
    End,
    WeaponUpdate
      Damage = 14
      AttackRange = 14
      ReloadFrames = 24
    End
  ]
End`;

// shortcut: the engine's version is typed here, read it from Maven Central once keeping it by hand gets missed.
const GRADLE = `dependencies {
    // The version, once. Everything below comes from it.
    implementation(platform("uz.duke-engine:bom:0.10.1"))

    implementation("uz.duke-engine:rts-client-3d")
    implementation("uz.duke-engine:kit")
    runtimeOnly("uz.duke-engine:client3d-desktop")
}`;

const FACTS = [
  ["30 Hz", "fixed logic frames, apart from rendering"],
  ["Lock-step", "networking over a replayable simulation"],
  ["2,500+", "tests, all green"],
  ["MIT", "open source, on Maven Central"],
];

const IDEAS = [
  [
    "Data, not code",
    "What a unit is, what it looks like, what it can do, where it stands on a map: all of it is .duke blocks, read " +
      "into your own Java records. Changing what a unit costs is changing a line in a file, not a recompile.",
  ],
  [
    "The same game every time",
    "The simulation advances in fixed 30 Hz frames while the picture is drawn as fast as the screen allows. The " +
      "same orders give the same game, so a replay is a list of orders and lock-step networking has something to " +
      "synchronise on.",
  ],
  [
    "No genre built in",
    "The core knows nothing about any genre: no commands, no weapons, no economy. A roguelike, an RTS and a " +
      "first-person workshop are built on the same core, each from its own modules.",
  ],
  [
    "SAGE's architecture, none of its rules",
    "A from-scratch reimplementation of the architecture behind Command & Conquer: Generals – Zero Hour: " +
      "subsystems driving a lock-step simulation, cleanly apart from presentation. Every rule that engine baked in " +
      "is a knob here.",
  ],
];

const STEPS = [
  ["Install Duke Engine in IntelliJ IDEA.", ""],
  [
    "File → New → Project → Duke Game.",
    "A project that already runs: two units, a light and a camera as .duke blocks, and a test that loads it all headless.",
  ],
  ["Open a .duke file, or a map.", "The file is a form to fill in. The map opens in 3D, with a preview of the game beside it."],
];

const primary =
  "rounded-lg bg-ember px-5 py-3 text-center font-semibold text-ink transition-colors hover:bg-ember-soft";
const secondary =
  "rounded-lg border border-line px-5 py-3 text-center font-semibold transition-colors hover:border-slate-500";

const systems = (release: Release) =>
  [
    assetFor(release.assets, "windows") && "Windows",
    assetFor(release.assets, "macos") && "macOS",
    (assetFor(release.assets, "deb") || assetFor(release.assets, "rpm")) && "Linux",
  ].filter(Boolean).join(" · ");

function Heading({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-widest text-ember-soft">{kicker}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-8 text-mute">{children}</p>}
    </div>
  );
}

export default async function Home() {
  const releases = await Promise.all(games.map(latestRelease));
  return (
    <main>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="backdrop absolute inset-0" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mute">Open source · Java 25 · MIT</p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl">
              A deterministic game engine in Java, where a game is <span className="text-ember">text files</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              The engine reads your game from .duke blocks into your own Java records. An IntelliJ plugin turns the
              same files into forms, a 3D map editor and a preview, so a game can be made without writing code.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#start" className={primary}>Get started</a>
              <a href="#games" className={secondary}>See the games</a>
            </div>
          </div>
          <div className="min-w-0">
            <CodeWindow file="soldier.duke" note="from Duke Skirmish, the example game">
              <Lines source={UNIT} mark="BuildCost" paint={dukeLine} />
            </CodeWindow>
            <p className="mt-3 text-sm text-mute">
              The lit line is the soldier&apos;s price. Changing it is editing this file, not a recompile.
            </p>
          </div>
        </div>

        <dl className="relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-px px-5 pb-16 lg:grid-cols-4">
          {FACTS.map(([value, label]) => (
            <div key={value} className="border-l border-line py-1 pl-4">
              <dd className="font-mono text-2xl font-medium">{value}</dd>
              <dt className="mt-1 text-sm text-mute">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section id="engine" className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-24">
        <Heading kicker="The engine" title="Built so the game is data, and the data always plays the same." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {IDEAS.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <p className="font-mono text-xs text-ember-soft">0{i + 1}</p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 leading-7 text-mute">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="start" className="border-y border-line bg-panel/40">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-24">
          <Heading kicker="Get started" title="A game that runs before you change anything." />
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">With the plugin</h3>
              <ol className="mt-6 space-y-6">
                {STEPS.map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line font-mono text-sm text-ember-soft">
                      {i + 1}
                    </span>
                    <div>
                      <p className="pt-1 font-medium">{title}</p>
                      {text && <p className="mt-1.5 leading-7 text-mute">{text}</p>}
                    </div>
                  </li>
                ))}
              </ol>
              <a
                href="https://github.com/Duke-Engine/duke-plugin"
                className="mt-8 inline-block font-medium text-ember-soft hover:text-white"
              >
                The plugin on GitHub <span aria-hidden>→</span>
              </a>
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">By hand</h3>
              <p className="mt-2 leading-7 text-mute">
                Each module is its own artifact on Maven Central, and the BOM says which versions go together. Here:
                an RTS, effects to start from, and the window to show it in.
              </p>
              <div className="mt-6">
                <CodeWindow file="build.gradle.kts">
                  <Lines source={GRADLE} paint={gradleLine} />
                </CodeWindow>
              </div>
              <a
                href="https://github.com/Duke-Engine/duke-engine#making-a-game"
                className="mt-6 inline-block font-medium text-ember-soft hover:text-white"
              >
                The engine&apos;s README <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-24">
        <Heading kicker="Made with Duke" title="Games you can download and play.">
          Each one carries its own Java runtime, so there is nothing to install first.
        </Heading>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {games.map((g, i) => {
            const release = releases[i];
            return (
              <li key={g.slug}>
                <Link
                  href={`/games/${g.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-slate-500"
                >
                  <div className="relative aspect-video overflow-hidden">
                    {g.cover ? (
                      <Image
                        src={g.cover}
                        alt=""
                        width={1280}
                        height={720}
                        sizes="(min-width: 768px) 560px, 100vw"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      // No picture yet: the game's name on the site's own grid.
                      <div className="backdrop grid size-full place-items-center bg-ink font-mono text-2xl text-slate-500">
                        {g.name}
                      </div>
                    )}
                    {release && (
                      <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-xs backdrop-blur">
                        {release.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold tracking-tight">{g.name}</h3>
                    <p className="mt-2 leading-7 text-mute">{g.tagline}</p>
                    <p className="mt-5 flex items-center justify-between gap-4 text-sm">
                      <span className="font-medium text-ember-soft">
                        {release ? "Download" : "Open"}{" "}
                        <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                      </span>
                      {release && <span className="font-mono text-xs text-mute">{systems(release)}</span>}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
