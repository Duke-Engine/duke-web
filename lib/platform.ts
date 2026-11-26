// Pure functions only: `node --test` runs this file as it is.

export const PLATFORMS = { windows: ".msi", macos: ".dmg", deb: ".deb", rpm: ".rpm" } as const;

export type Platform = keyof typeof PLATFORMS;

export type Asset = { id: number; name: string; size: number };

export const isPlatform = (s: string): s is Platform => Object.hasOwn(PLATFORMS, s);

export const assetFor = (assets: Asset[], platform: Platform) =>
  assets.find((a) => a.name.endsWith(PLATFORMS[platform]));
