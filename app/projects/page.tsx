import ProjectsPage from '@/components/ProjectsPage';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore featured projects by Akarsh Jha including Codox, Satvik AI, StratiX, SignalAI, RepoLens, BugWala, Tasko, and CartPlus built with React, Next.js, LangChain, LangGraph, Node.js, and Supabase.',
  keywords: [
    'Akarsh Jha Projects',
    'Full Stack Projects',
    'AI Engineer Projects',
    'Codox',
    'Satvik AI',
    'StratiX',
    'SignalAI',
    'RepoLens',
    'BugWala',
    'Tasko',
    'CartPlus',
    'LangChain Projects',
    'LangGraph',
    'React Portfolio',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects | Akarsh Jha',
    description:
      'A showcase of real-world AI applications, multi-agent systems, real-time collaboration platforms, and full-stack software by Akarsh Jha.',
    url: 'https://www.akarshjha.dev/projects',
    siteName: 'Akarsh Jha Portfolio',
    images: [
      {
        url: 'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png',
        width: 1200,
        height: 630,
        alt: 'Akarsh Jha Projects Showcase',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects | Akarsh Jha',
    description:
      'Explore real-world software built with LangGraph, LangChain, React, Next.js, Node.js, Supabase, and AI.',
    images: [
      'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png',
    ],
    creator: '@AkarshJha_',
    site: '@AkarshJha_',
  },
};

function page() {
  return (
    <div className='w-full'>
      <ProjectsPage />
    </div>
  );
}

export default page;