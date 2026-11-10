'use client';

import React from 'react';
import { BiUpArrowCircle } from 'react-icons/bi';
import { useLenis } from 'lenis/react';

function ScrollToUp() {
  const lenis = useLenis();

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      className="cursor-pointer flex items-center justify-center p-2 rounded-full bg-card/90 dark:bg-[#121212]/90 border-2 border-border shadow-md hover:shadow-xl hover:scale-110 active:scale-95 transition-all backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <BiUpArrowCircle className="text-2xl sm:text-3xl text-primary" />
    </button>
  );
}

export default ScrollToUp;
