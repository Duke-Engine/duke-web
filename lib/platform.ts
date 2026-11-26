// Pure functions only: `node --test` runs this file as it is.

export const PLATFORMS = { windows: ".msi", macos: ".dmg", deb: ".deb", rpm: ".rpm" } as const;

export type Platform = keyof typeof PLATFORMS;

export type Asset = { id: number; name: string; size: number };

export const isPlatform = (s: string): s is Platform => Object.hasOwn(PLATFORMS, s);

export const assetFor = (assets: Asset[], platform: Platform) =>
  assets.find((a) => a.name.endsWith(PLATFORMS[platform]));

/** The installer that fits a browser's User-Agent, or null for a phone or an unknown system. */
export function platformOf(userAgent: string): Platform | null {
  // First: an Android User-Agent says "Linux" too.
  if (/Android|iPhone|iPad|iPod|Mobile|CrOS/i.test(userAgent)) return null;
  if (/Windows/i.test(userAgent)) return "windows";
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "macos";
  if (/Linux|X11/i.test(userAgent)) return /Fedora|Red Hat|RHEL|CentOS|SUSE/i.test(userAgent) ? "rpm" : "deb";
  return null;
}
