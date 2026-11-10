export const dynamic = 'force-dynamic';

import BlogShowcase from '@/components/BlogShowcase';
import { createClient } from '@/utils/supabase/server';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Blogs & Technical Writing',
  description:
    'Explore in-depth articles on artificial intelligence, full-stack development, LangChain, LangGraph, system architecture, and modern web engineering by Akarsh Jha.',
  keywords: [
    'Akarsh Jha Blogs',
    'AI Engineering Articles',
    'LangChain Tutorials',
    'LangGraph Guide',
    'Full Stack Development Blogs',
    'Next.js Articles',
    'React Tutorials',
    'Web Engineering',
  ],
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: 'Blogs & Technical Writing | Akarsh Jha',
    description:
      'Explore in-depth articles on AI engineering, multi-agent systems, LangChain, LangGraph, and modern web development.',
    url: 'https://www.akarshjha.dev/blogs',
    siteName: 'Akarsh Jha Portfolio',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png',
        width: 1200,
        height: 630,
        alt: 'Akarsh Jha Technical Blogs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blogs & Technical Writing | Akarsh Jha',
    description:
      'Explore in-depth articles on AI engineering, multi-agent systems, LangChain, LangGraph, and modern web development.',
    images: [
      'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png',
    ],
    creator: '@AkarshJha_',
    site: '@AkarshJha_',
  },
};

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

async function BlogsPage() {
  const supabase = await createClient();
  const { data: pinned } = await supabase
    .from('blogs')
    .select()
    .eq('pinned', true)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .returns<Blog[]>();
  const { data } = await supabase
    .from('blogs')
    .select()
    .eq('is_published', true)
    .eq('pinned', false)
    .order('created_at', { ascending: false })
    .returns<Blog[]>();

  return (
    <div className='min-h-[75vh] w-full flex flex-col justify-start items-center gap-y-6 md:gap-y-6 desktop:gap-y-8 font-sans py-8 desktop:py-14'>
      <h2 className='text-2xl sm:text-3xl md:text-3xl desktop:text-4xl text-foreground border-b-2 border-border font-semibold pb-1 desktop:pb-2'>
        Blogs
      </h2>
      <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-5 desktop:gap-8 justify-items-stretch items-stretch'>
        {pinned &&
          pinned?.length > 0 &&
          pinned.map((blog) => <BlogShowcase key={blog.id} blog={blog} />)}
        {data?.map((blog) => (
          <BlogShowcase key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}

export default BlogsPage;