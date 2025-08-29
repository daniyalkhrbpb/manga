// components/layout/AppBanner.tsx

'use client'; // 这个组件包含交互，需要是客户端组件
import { useState } from 'react';
import Image from 'next/image';

export function AppBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="relative h-[64px] border-b border-gray-200 flex items-center px-3.5 bg-white">
      <button onClick={() => setIsVisible(false)} className="absolute top-1/2 left-2.5 -translate-y-1/2 z-10">
        <Image src="https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/search-downlist-item-cross.png" alt="关闭" width={14} height={14} />
      </button>
      <a href="#" className="flex items-center w-full pl-6">
        <div className="flex-shrink-0">
          <Image src="https://css99tel.cdndm5.com/v202508200911/dm5/images/dlnew/AppIcon.png" alt="漫画人 App" width={45} height={45} />
        </div>
        <div className="ml-2 flex-1 min-w-0">
          <p className="font-bold text-sm text-dm5-text-primary">漫画人</p>
          <p className="text-xs text-dm5-text-tertiary truncate">好漫画,为看漫画的人而生</p>
        </div>
        <div className="ml-2 flex-shrink-0">
          <span className="bg-dm5-red text-white text-xs font-bold px-4 py-1.5 rounded-full">打开</span>
        </div>
      </a>
    </div>
  );
}