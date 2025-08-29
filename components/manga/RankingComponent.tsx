// components/manga/RankingComponent.tsx
'use client';
import { useState, useRef } from 'react';
import type { Swiper as SwiperCore } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { RankItem } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';

type RankingComponentProps = {
  data: { [key: string]: RankItem[] };
};

export function RankingComponent({ data }: RankingComponentProps) {
  const tabs = Object.keys(data);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperCore | null>(null);

  const handleTabClick = (index: number) => {
    swiperRef.current?.slideToLoop(index);
  };

  const onSlideChange = (swiper: SwiperCore) => {
    setActiveIndex(swiper.realIndex);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-section-title pl-5 relative before:content-[''] before:w-1 before:h-4 before:bg-dm5-red before:rounded before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2">
          排行榜
        </h2>
        <div className="text-sm border border-gray-200 rounded-[4px] overflow-hidden flex">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => handleTabClick(index)}
              className={`px-3 py-1 text-xs border-l border-gray-200 first:border-l-0 transition-colors duration-200 ${activeIndex === index ? 'bg-gray-100 font-semibold text-dm5-text-primary' : 'text-dm5-text-secondary'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <Swiper
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onSlideChange={onSlideChange}
        loop={true}
      >
        {tabs.map((tab) => (
          <SwiperSlide key={tab}>
            <div className="flex flex-col">
              {data[tab].map((rank) => (
                <Link key={rank.id} href={`/manga/${rank.id}`} className="flex items-center gap-3 py-2.5 border-b border-dashed border-gray-200 last:border-b-0">
                   <div className="relative w-24 h-[60px] rounded overflow-hidden flex-shrink-0">
                     <Image src={rank.coverUrl} alt={rank.title} fill className="object-cover" sizes="96px" />
                   </div>
                   <div className="flex-1 min-w-0">
                     <h3 className="font-bold text-card-title truncate">{rank.title}</h3>
                     <p className="text-card-subtitle text-dm5-text-tertiary truncate mt-0.5">{rank.subtitle}</p>
                   </div>
                </Link>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}