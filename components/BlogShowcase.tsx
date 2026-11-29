'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { BiCalendar } from 'react-icons/bi';
import Link from 'next/link';
import { IconPinned } from '@tabler/icons-react';
import { HiArrowRight } from 'react-icons/hi';

interface Blog {
  id: number;
  title: string;
  slug: string;
  description: string;
  cover_image: string;
  tags: string[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
  pinned: boolean;
}

function BlogShowcase({ blog }: { blog: Blog }) {
  const createdAtDate = new Date(blog.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  // Calculate estimated read time based on title and description length
  const wordCount = (blog.title + ' ' + (blog.description || ''))
    .split(/\s+/)
    .filter(Boolean).length;
  const readTime = Math.max(3, Math.min(8, Math.ceil(wordCount / 8)));

  return (
    <Link href={`/blogs/${blog.id}`} className="w-full sm:w-80 md:w-full flex group">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative cursor-pointer min-h-[410px] md:min-h-[440px] desktop:min-h-[400px] wide-desktop:min-h-[clamp(30rem,61svh,34rem)] w-full sm:w-80 md:w-full rounded-2xl bg-card border-2 border-border overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all font-sans"
      >
        {/* Pinned Badge */}
        {blog.pinned && (
          <span className="absolute top-2.5 right-2.5 desktop:top-3 desktop:right-3 flex items-center gap-1.5 rounded-full border-2 border-border bg-secondary text-black px-2 py-0.5 desktop:px-2.5 text-[11px] desktop:text-sm font-bold shadow-md z-10">
            <IconPinned size={12} className="desktop:size-3.5" />
            Pinned
          </span>
        )}

        {/* Cover Image */}
        <div className="h-36 md:h-44 desktop:h-[clamp(9rem,23svh,11rem)] wide-desktop:h-[clamp(13rem,28svh,16rem)] shrink-0 w-full overflow-hidden border-b-2 border-border relative bg-muted">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full object-cover"
            src={blog.cover_image}
            alt={blog.title}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full p-3.5 md:p-4 desktop:p-4 wide-desktop:p-5 flex flex-col justify-between">
          <div>
            {/* Meta row: Date and Reading Time */}
            <div className="flex items-center gap-2 text-[11px] md:text-xs desktop:text-sm text-foreground/60 mb-1 desktop:mb-2 font-mono">
              <span className="flex items-center gap-1">
                <BiCalendar className="text-xs md:text-sm" />
                {createdAtDate}
              </span>
              <span>•</span>
              <span>{readTime} min read</span>
            </div>

            {/* Title */}
            <h2 className="text-sm sm:text-base md:text-base desktop:text-lg wide-desktop:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug font-sans">
              {blog.title}
            </h2>

            {/* Description */}
            <p className="text-xs md:text-sm wide-desktop:text-[1.0625rem] text-foreground/70 mt-1 md:mt-1.5 desktop:mt-2 leading-relaxed line-clamp-2 desktop:line-clamp-3 font-sans">
              {blog.description}
            </p>
          </div>

          {/* Bottom Area: Tags and Read Article CTA */}
          <div className="mt-auto pt-2 desktop:pt-3 wide-desktop:pt-4 flex flex-col gap-y-2 desktop:gap-y-3">
            {/* Tags */}
            <div className="flex flex-row flex-wrap gap-1.5 justify-start items-center">
              {blog.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] md:text-[11px] desktop:text-xs wide-desktop:text-sm font-medium text-foreground/80 bg-muted/80 border border-border/50 rounded-md px-1.5 py-0.5 desktop:px-2.5 desktop:py-1 font-mono max-w-full wrap-anywhere group-hover:border-border transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Read Article CTA Button */}
            <div className="w-full py-1.5 md:py-2 wide-desktop:min-h-11 wide-desktop:text-base px-3 bg-secondary hover:bg-accent border-2 border-border text-foreground dark:text-black font-semibold text-xs md:text-sm rounded-lg desktop:rounded-xl flex items-center justify-center gap-2 group-hover:bg-primary transition-colors">
              <span>Read Article</span>
              <HiArrowRight className="text-xs md:text-sm transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default BlogShowcase;
