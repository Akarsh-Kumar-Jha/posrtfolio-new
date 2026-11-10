'use client';

import React, { useEffect, useRef, useState, useTransition } from 'react';
import { TocItem } from '@/lib/toc';
import { useLenis } from 'lenis/react';

interface MobileTableOfContentsProps {
  items: TocItem[];
  className?: string;
}

export default function MobileTableOfContents({
  items,
  className = '',
}: MobileTableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [, startTransition] = useTransition();
  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lenis = useLenis();

  // All section IDs in document order
  const allIds = React.useMemo(() => items.map((item) => item.id), [items]);

  useEffect(() => {
    if (allIds.length > 0 && !activeId) {
      setActiveId(allIds[0]);
    }
  }, [allIds, activeId]);

  // Active section observer & scroll detection
  useEffect(() => {
    if (allIds.length === 0) return;

    const elements = allIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveSection = () => {
      if (isClickingRef.current) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      if (scrollY < 120 && allIds.length > 0) {
        startTransition(() => setActiveId(allIds[0]));
        return;
      }

      if (windowHeight + scrollY >= document.documentElement.scrollHeight - 60) {
        startTransition(() => setActiveId(allIds[allIds.length - 1]));
        return;
      }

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

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    updateActiveSection();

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
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [allIds]);

  // Find active item title for display in the bar
  const activeTitle = React.useMemo(() => {
    const active = items.find((item) => item.id === activeId);
    return active ? active.title : '';
  }, [items, activeId]);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetEl = document.getElementById(id);
    if (!targetEl) return;

    setActiveId(id);
    setIsOpen(false);
    window.history.pushState(null, '', `#${id}`);

    isClickingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 1200);

    const navbar = document.querySelector('nav');
    const navHeight = navbar ? navbar.getBoundingClientRect().height : 100;
    const scrollOffset = -(navHeight + 24);

    if (lenis) {
      lenis.scrollTo(targetEl, { offset: scrollOffset, duration: 1.0 });
    } else {
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY + scrollOffset;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Mobile table of contents"
      className={`w-full rounded-2xl border-2 border-border dark:border-[#353535]/80 bg-card dark:bg-[#0c0c0c] overflow-hidden shadow-md dark:shadow-lg transition-all duration-300 ${className}`}
    >
      {/* Collapsed Bar Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mobile-toc-list"
        className="w-full min-h-[46px] flex items-center justify-between px-4 py-3 text-left hover:bg-muted/50 dark:hover:bg-[#141414] active:bg-muted dark:active:bg-[#181818] transition-colors focus-visible:ring-1 focus-visible:ring-primary dark:focus-visible:ring-[#FF6B78] outline-none cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0 pr-2">
          <span className="text-foreground/80 font-mono text-xs select-none">
            ☰
          </span>
          <span className="text-xs font-mono font-semibold tracking-wider text-foreground uppercase whitespace-nowrap">
            ON THIS PAGE
          </span>
          {activeTitle && (
            <span className="hidden sm:inline-block text-[11px] text-foreground/60 dark:text-[#929292] truncate max-w-[200px] border-l border-border/30 dark:border-[#353535] pl-2">
              {activeTitle}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="w-6 h-6 flex items-center justify-center rounded-md border border-border/40 dark:border-[#353535] bg-muted/60 dark:bg-[#141414] text-foreground text-sm font-mono font-bold select-none">
            {isOpen ? '−' : '+'}
          </span>
        </div>
      </button>

      {/* Expanded Accordion List */}
      {isOpen && (
        <div
          id="mobile-toc-list"
          className="border-t border-border/20 dark:border-[#353535] max-h-72 overflow-y-auto toc-scrollbar px-3 py-2 space-y-1 bg-card/95 dark:bg-[#080808]"
        >
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = activeId === item.id;

              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavigate(e, item.id)}
                    className={`relative flex items-center pl-3.5 pr-2 py-2.5 rounded-lg text-xs font-sans transition-colors min-h-[40px] ${
                      isActive
                        ? 'text-foreground dark:text-white font-bold bg-primary/10 dark:bg-[#FF6B78]/10'
                        : 'text-foreground/70 dark:text-[#929292] hover:text-foreground dark:hover:text-white hover:bg-foreground/5 dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full bg-primary dark:bg-[#FF6B78]" />
                    )}
                    <span className="truncate leading-normal">{item.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
