import { gameOf } from "@/lib/games";
import { assetFor, isPlatform } from "@/lib/platform";
import { githubHeaders, latestRelease } from "@/lib/releases";

const notFound = () => new Response("Not found", { status: 404 });

export async function GET(_request: Request, { params }: { params: Promise<{ game: string; platform: string }> }) {
  const { game: slug, platform } = await params;
  const game = gameOf(slug);
  if (!game || !isPlatform(platform)) return notFound();

  const asset = assetFor((await latestRelease(game))?.assets ?? [], platform);
  if (!asset) return notFound();

  // GitHub answers with a signed link that needs no token and lives about 50 minutes: the file never passes through us.
  // shortcut: one GitHub API call per download (5000 an hour), cache the Location for a few minutes if it is abused.
  const res = await fetch(`https://api.github.com/repos/${game.repo}/releases/assets/${asset.id}`, {
    headers: githubHeaders("application/octet-stream"),
    redirect: "manual",
    cache: "no-store",
  });
  const location = res.headers.get("location");
  if (res.status !== 302 || !location) return new Response("The download is not available right now", { status: 502 });

  return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store" } });
}
