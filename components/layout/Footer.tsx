// components/layout/Footer.tsx
'use client';
import { useEffect, useState } from 'react';

export function Footer() {
  const [showReturnTop, setShowReturnTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowReturnTop(true);
      } else {
        setShowReturnTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <a href="#">
        <img className="block w-[60%] my-7 mx-auto" src="https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/index-bottom-ad.png" alt="Bottom Ad" />
      </a>
      {showReturnTop && (
        <button onClick={scrollToTop} className="fixed right-2.5 bottom-16 z-50">
          <img className="w-[53px]" src="https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/return-top.png" alt="Return to Top" />
        </button>
      )}
    </>
  );
}