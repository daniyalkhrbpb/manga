// components/manga/TrendingMangaCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Manga } from '@/lib/types';

export function TrendingMangaCard({ manga }: { manga: Manga }) {
  return (
    <Link href={`/manga/${manga.id}`} className="group block w-[30vw] max-w-[120px]">
        <div className="relative overflow-hidden rounded-md aspect-[3/4] bg-gray-200">
            <Image
                src={manga.coverUrl} alt={manga.title} fill sizes="30vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
        </div>
        <div className="mt-1">
            <h3 className="font-bold text-card-title text-dm5-text-primary truncate group-hover:text-blue-600">
                {manga.title}
            </h3>
            {manga.latestChapter && (
                <p className="text-card-subtitle text-dm5-text-tertiary truncate mt-0.5">
                    {manga.latestChapter}
                </p>
            )}
        </div>
    </Link>
  );
}