'use client';

import React, { useEffect, useRef, useState, useTransition } from 'react';
import { TocItem } from '@/lib/toc';
import { useLenis } from 'lenis/react';

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

export default function TableOfContents({ items, className = '' }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [, startTransition] = useTransition();
  const listRef = useRef<HTMLDivElement>(null);
  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lenis = useLenis();

  // All section IDs in document order
  const allIds = React.useMemo(() => items.map((item) => item.id), [items]);

  // Set initial active ID
  useEffect(() => {
    if (allIds.length > 0 && !activeId) {
      setActiveId(allIds[0]);
    }
  }, [allIds, activeId]);

  // Scroll-based active section detection & Reading Progress
  useEffect(() => {
    if (allIds.length === 0) return;

    const elements = allIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveSection = () => {
      // If user recently clicked a TOC item, preserve that selection during the scroll glide
      if (isClickingRef.current) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // 1. Edge case: top of page
      if (scrollY < 120 && allIds.length > 0) {
        startTransition(() => setActiveId(allIds[0]));
        return;
      }

      // 2. Edge case: bottom of page
      if (windowHeight + scrollY >= document.documentElement.scrollHeight - 60) {
        startTransition(() => setActiveId(allIds[allIds.length - 1]));
        return;
      }

      // 3. Dynamic reading threshold: 30% of viewport height (clamped between 160px and 280px)
      // This guarantees the section landing below the navbar is always detected accurately.
      const readingLine = Math.max(160, Math.min(windowHeight * 0.3, 280));

      let currentId = allIds[0];
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= readingLine) {
          currentId = el.id;
        } else {
          break;
        }
      }

      startTransition(() => setActiveId(currentId));
    };

    // Reading progress & active section calculation on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100)));
        setReadingProgress(progress);
      }
      updateActiveSection();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    handleScroll();

    // IntersectionObserver to catch layout reflows and dynamic content loads
    const observer = new IntersectionObserver(
      () => {
        updateActiveSection();
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateActiveSection);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [allIds]);

  // Keep active section in view inside the scrollable TOC
  useEffect(() => {
    if (!activeId || !listRef.current) return;
    const activeEl = listRef.current.querySelector(`[data-toc-id="${activeId}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeId]);

  // Handle smooth navigation when clicked
  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetEl = document.getElementById(id);
    if (!targetEl) return;

    // Immediately highlight the clicked section with 0ms latency
    setActiveId(id);
    window.history.pushState(null, '', `#${id}`);

    // Lock observer updates during smooth scrolling animation (1.2s)
    isClickingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 1200);

    // Calculate navbar height dynamically for precise, comfortable landing below navbar
    const navbar = document.querySelector('nav');
    const navHeight = navbar ? navbar.getBoundingClientRect().height : 100;
    const scrollOffset = -(navHeight + 24); // 24px clean margin below navbar

    if (lenis) {
      lenis.scrollTo(targetEl, { offset: scrollOffset, duration: 1.0 });
    } else {
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY + scrollOffset;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  if (items.length === 0) return null;

  return (
    <aside
      aria-label="Table of contents"
      className={`w-full rounded-2xl border-2 border-border dark:border-[#353535]/80 bg-card/95 dark:bg-[#0a0a0a]/90 backdrop-blur-md p-4 flex flex-col max-h-[calc(100vh-8.5rem)] shadow-md dark:shadow-xl ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-border/20 dark:border-[#353535]/60 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-primary to-secondary dark:from-[#FF6B78] dark:to-[#FFFF00]" />
          <h2 className="text-xs font-mono font-semibold tracking-wider text-foreground dark:text-foreground/85 uppercase">
            On This Page
          </h2>
        </div>
        <span className="text-[10px] font-mono text-foreground/60 dark:text-[#929292]">
          {readingProgress}%
        </span>
      </div>

      {/* Smoothly Scrollable Section List with Theme-Adaptive Scrollbar */}
      <div
        ref={listRef}
        tabIndex={0}
        aria-label="Article sections"
        className="overflow-y-auto toc-scrollbar pr-1.5 flex-1 space-y-1 focus:outline-none"
      >
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = activeId === item.id;

            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  data-toc-id={item.id}
                  onClick={(e) => handleItemClick(e, item.id)}
                  className={`group relative flex items-center pl-3 pr-2 py-2 rounded-lg text-xs font-sans transition-all duration-200 outline-none focus-visible:ring-1 focus-visible:ring-primary dark:focus-visible:ring-[#FF6B78] ${
                    isActive
                      ? 'text-foreground dark:text-white font-bold bg-primary/10 dark:bg-[#FF6B78]/10'
                      : 'text-foreground/70 dark:text-[#929292] hover:text-foreground dark:hover:text-white hover:bg-foreground/5 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {/* Active Indicator Bar */}
                  {isActive && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-0.75 rounded-full bg-primary dark:bg-[#FF6B78]" />
                  )}
                  <span className="truncate leading-snug">{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mini Reading Progress Bar */}
      <div className="pt-3 mt-2 border-t border-border/20 dark:border-[#353535]/60 shrink-0">
        <div className="w-full h-1 bg-muted dark:bg-[#222222] rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-primary to-secondary dark:from-[#FF6B78] dark:to-[#FFFF00] transition-all duration-200 ease-out rounded-full"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </div>
    </aside>
  );
}
