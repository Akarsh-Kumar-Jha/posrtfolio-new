'use client';

import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';

function PathnameHandler() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    // Only scroll to top on page change if there is no anchor hash in the URL
    if (lenis && !window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}

interface SmoothScrollProps {
  children: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
        autoRaf: true,
        anchors: {
          offset: -80,
        },
      }}
    >
      <PathnameHandler />
      {children}
    </ReactLenis>
  );
}
