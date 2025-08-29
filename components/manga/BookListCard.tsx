// components/manga/BookListCard.tsx
import { Book } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';

export function BookListCard({ book }: { book: Book }) {
    return (
        <Link href={`/book/${book.id}`} className="block bg-dm5-bg p-2.5 rounded-md w-[90vw] max-w-sm">
            <div className="flex justify-center gap-1">
                {book.covers.map((cover, index) => (
                    <div key={index} className="w-1/3 shadow-lg">
                       <Image src={cover} alt={`${book.title} cover ${index+1}`} width={180} height={240} className="w-full aspect-[3/4] object-cover" />
                    </div>
                ))}
            </div>
            <div className="mt-2.5 px-1">
                <h3 className="font-bold text-card-title">{book.title}</h3>
                <p className="text-card-subtitle text-dm5-text-tertiary truncate mt-px">{book.subtitle}</p>
            </div>
        </Link>
    )
}