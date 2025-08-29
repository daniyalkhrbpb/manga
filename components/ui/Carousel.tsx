// components/ui/Carousel.tsx
'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { ReactNode } from 'react';
import { chunk } from 'lodash-es';

type CarouselProps = {
  children: ReactNode[];
  mode: 'grouped' | 'freeflow';
  itemsPerGroup?: number;
  gridCols?: number;
};

export function Carousel({ children, mode, itemsPerGroup = 1, gridCols = 1 }: CarouselProps) {
  if (mode === 'grouped') {
    const slides = chunk(children, itemsPerGroup);
    const gridClass = `grid grid-cols-${gridCols} gap-x-2.5 gap-y-4`;
    
    return (
      <div className="px-1">
        <Swiper loop={true} slidesPerView={'auto'}>
          {slides.map((slideItems, slideIndex) => (
            <SwiperSlide key={slideIndex} className="!w-[95%] pr-2">
              <div className={gridClass}>{slideItems}</div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  }

  if (mode === 'freeflow') {
    const isLoopingEnabled = children.length > 3;
    return (
      <div className="-mx-1">
        <Swiper slidesPerView={'auto'} freeMode={true} loop={isLoopingEnabled} spaceBetween={10} className="!px-2">
          {children.map((child, index) => (
            <SwiperSlide key={index} className="!w-auto">{child}</SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  }

  return null;
}