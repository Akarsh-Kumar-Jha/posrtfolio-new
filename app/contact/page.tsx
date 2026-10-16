import { ContactForm } from '@/components/Form';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Akarsh Jha for AI engineering projects, full-stack software development, freelance inquiries, collaborations, or tech discussions.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact | Akarsh Jha',
    description:
      'Reach out to Akarsh Jha for AI engineering projects, full-stack development, collaborations, or technical consultations.',
    url: 'https://www.akarshjha.dev/contact',
    siteName: 'Akarsh Jha Portfolio',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png',
        width: 1200,
        height: 630,
        alt: 'Contact Akarsh Jha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Akarsh Jha',
    description:
      'Reach out to Akarsh Jha for AI engineering projects, full-stack development, collaborations, or technical consultations.',
    images: [
      'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217548/repoLens_showcase_kyqjzk.png',
    ],
    creator: '@AkarshJha_',
    site: '@AkarshJha_',
  },
};

function ContactPage() {
  return (
    <div className='w-full font-mono flex flex-col justify-evenly items-center gap-y-5'>
      <div className='flex flex-col justify-between items-center gap-y-3 border-b-2 border-border py-5 w-full'>
        <h2 className='mt-5 text-foreground text-4xl font-semibold'>Contact</h2>
        <p className='text-xl text-foreground/70'>
          Reach out anytime — I&apos;ll get back to you soon.
        </p>
      </div>
      <div className='mt-5 w-full flex flex-col justify-evenly items-center gap-y-5'>
        <div className='w-full flex flex-col justify-evenly items-center gap-y-5'>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

export default ContactPage;