// app/_components/home/Banner.tsx
'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { BANNER_DATA } from '@/lib/data';
import 'swiper/css';
import 'swiper/css/pagination';

export function Banner() {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
      >
        {BANNER_DATA.map((image) => (
          <SwiperSlide key={image.id}>
            <div className="aspect-[880/385] relative">
              <Image
                src={image.coverUrl} alt={image.title} fill
                priority
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}