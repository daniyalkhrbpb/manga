// app/_components/layout/Header.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Search, User } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 bg-white shadow-sm z-10">
      <div className="mx-auto max-w-3xl px-3 h-12 flex justify-between items-center">
        <Link href="/">
          <Image
            src="https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/top-main-logo.png"
            alt="动漫屋 Logo" width={85} height={24} priority
          />
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/search"><Search className="h-6 w-6 text-gray-600" /></Link>
          <Link href="/usercenter"><User className="h-6 w-6 text-gray-600" /></Link>
        </div>
      </div>
    </header>
  );
}