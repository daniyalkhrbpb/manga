// lib/types.ts
export interface Manga {
  id: string;
  title: string;
  coverUrl: string;
  subtitle?: string;
  latestChapter?: string;
  tag?: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  covers: string[];
}

export interface RankItem {
  id: string;
  title: string;
  coverUrl: string;
  subtitle: string;
}