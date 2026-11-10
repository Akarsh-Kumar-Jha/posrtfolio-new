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
    <Link href={`/blogs/${blog.id}`} className="w-full sm:w-80 md:w-full block group">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative cursor-pointer h-[500px] md:h-[530px] lg:h-[550px] xl:h-[570px] w-full sm:w-80 md:w-full rounded-2xl bg-card border-2 border-border overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all font-sans"
      >
        {/* Pinned Badge */}
        {blog.pinned && (
          <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border-2 border-border bg-secondary text-black px-2.5 py-0.5 text-xs lg:text-sm font-bold shadow-md z-10">
            <IconPinned size={14} />
            Pinned
          </span>
        )}

        {/* Cover Image */}
        <div className="h-48 md:h-48 lg:h-52 shrink-0 w-full overflow-hidden border-b-2 border-border relative bg-muted">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full object-cover"
            src={blog.cover_image}
            alt={blog.title}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full p-4 md:p-5 lg:p-6 flex flex-col justify-between overflow-hidden">
          <div>
            {/* Meta row: Date and Reading Time */}
            <div className="flex items-center gap-2 text-xs md:text-sm text-foreground/60 mb-2 font-mono">
              <span className="flex items-center gap-1">
                <BiCalendar className="text-sm md:text-base" />
                {createdAtDate}
              </span>
              <span>•</span>
              <span>{readTime} min read</span>
            </div>

            {/* Title */}
            <h2 className="text-lg sm:text-xl md:text-xl lg:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug font-sans">
              {blog.title}
            </h2>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-sm lg:text-base text-foreground/70 mt-2 leading-relaxed line-clamp-3 font-sans">
              {blog.description}
            </p>
          </div>

          {/* Bottom Area: Tags and Read Article CTA */}
          <div className="mt-auto pt-3 flex flex-col gap-y-3">
            {/* Tags */}
            <div className="flex flex-row flex-wrap gap-1.5 justify-start items-center max-h-14 overflow-hidden">
              {blog.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] md:text-xs font-medium text-foreground/80 bg-muted/80 border border-border/50 rounded-md px-2 py-0.5 font-mono group-hover:border-border transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Read Article CTA Button */}
            <div className="w-full py-2 md:py-2.5 lg:py-3 px-3 bg-secondary hover:bg-accent border-2 border-border text-foreground dark:text-black font-semibold text-xs sm:text-sm md:text-base rounded-lg flex items-center justify-center gap-2 group-hover:bg-primary transition-colors">
              <span>Read Article</span>
              <HiArrowRight className="text-sm md:text-base transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default BlogShowcase;
