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
      className="cursor-pointer bg-transparent border-0 p-0 transition-transform hover:scale-110 active:scale-95 focus:outline-none"
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <BiUpArrowCircle className="text-4xl text-accent" />
    </button>
  );
}

export default ScrollToUp;