// components/manga/GridCarousel.tsx
'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { ReactNode } from 'react';
import { chunk } from 'lodash-es';

type CarouselProps = {
  children: ReactNode[];
  itemsPerSlide: number;
};

export function GridCarousel({ children, itemsPerSlide }: CarouselProps) {
  const slides = chunk(children, itemsPerSlide);

  return (
    <Swiper loop={true} slidesPerView={'auto'}>
      {slides.map((slideItems, slideIndex) => (
        // 核心：让每个滑块占95%宽度，从而露出下一个
        <SwiperSlide key={slideIndex} className="!w-[95%]">
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-4">
            {slideItems}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}