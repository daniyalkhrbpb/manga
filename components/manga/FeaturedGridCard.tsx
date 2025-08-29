// components/manga/FeaturedGridCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Manga } from '@/lib/types';

export function FeaturedGridCard({ manga }: { manga: Manga }) {
  // 修正：移除了此处多余的宽度限制，让父级 Grid 容器来控制布局
  return (
    <Link href={`/manga/${manga.id}`} className="group block">
      <div className="relative overflow-hidden rounded-md aspect-video bg-gray-200">
        <Image
          src={manga.coverUrl} alt={manga.title} fill
          sizes="(max-width: 640px) 45vw, 20vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {manga.tag && (
          <div className="absolute top-0 right-0 bg-dm5-orange text-white text-[13px] font-bold px-1.5 py-0.5 rounded-bl-md">
            {manga.tag}
          </div>
        )}
      </div>
      <div className="mt-2">
        <h3 className="font-bold text-card-title text-dm5-text-primary truncate group-hover:text-blue-600">
          {manga.title}
        </h3>
        {manga.subtitle && (
          <p className="text-card-subtitle text-dm5-text-tertiary mt-0.5 truncate">
            {manga.subtitle}
          </p>
        )}
      </div>
    </Link>
  );
}