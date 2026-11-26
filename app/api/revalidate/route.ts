import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { gameOf } from "@/lib/games";

/** A game's CI calls this after a release: `POST /api/revalidate?game=<slug>` with `Authorization: Bearer <secret>`. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  // With no secret set every key is wrong: an unconfigured site opens nothing.
  if (!secret || given.length !== wanted.length || !timingSafeEqual(given, wanted)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const game = gameOf(new URL(request.url).searchParams.get("game") ?? "");
  if (!game) return new Response("Not found", { status: 404 });

  // expire: 0 so the next visitor waits for the new release instead of being served the old one once more.
  revalidateTag(`release-${game.slug}`, { expire: 0 });
  return Response.json({ revalidated: game.slug });
}
