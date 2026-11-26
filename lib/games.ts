import data from "@/games.json";

export type Game = {
  slug: string;
  name: string;
  repo: string;
  tagline: string;
  description: string;
  cover: string | null;
  shots: string[];
};

export const games: Game[] = data;

export const gameOf = (slug: string) => games.find((g) => g.slug === slug);
