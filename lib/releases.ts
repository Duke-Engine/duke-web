import type { Game } from "./games";
import type { Asset } from "./platform";

export type Release = { tag: string; publishedAt: string; assets: Asset[] };

export function githubHeaders(accept: string): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

/** The game's latest release, cached for an hour or until /api/revalidate. Null when there is none or GitHub fails. */
export async function latestRelease(game: Game): Promise<Release | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${game.repo}/releases/latest`, {
      headers: githubHeaders("application/vnd.github+json"),
      next: { revalidate: 3600, tags: [`release-${game.slug}`] },
    });
    if (!res.ok) return null;
    const release = await res.json();
    return {
      tag: release.tag_name,
      publishedAt: release.published_at,
      // Only these three fields leave this function: the release notes of a private repository stay private.
      assets: release.assets.map(({ id, name, size }: Asset) => ({ id, name, size })),
    };
  } catch {
    return null;
  }
}
