// components/home/IconNav.tsx
import { ICON_NAV_DATA } from '@/lib/data';
import Image from 'next/image'; // 引入 Image 组件

export function IconNav() {
  return (
    <nav className="flex justify-around py-3 bg-white">
      {ICON_NAV_DATA.map(item => (
        <a key={item.name} href={item.href} className="flex flex-col items-center gap-1">
          {/* 使用 next/image 的 Image 组件 */}
          <Image src={item.icon} alt={item.name} width={36} height={36} />
          <span className="text-card-subtitle text-dm5-text-primary">{item.name}</span>
        </a>
      ))}
    </nav>
  );
}