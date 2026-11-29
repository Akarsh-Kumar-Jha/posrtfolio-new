import { profile, serializeJsonLd, siteUrl } from '@/lib/site-profile'
import AboutMe from '@/components/AboutMe'
import FeaturedBlogs from '@/components/FeaturedBlogs'
import FeaturedProjects from '@/components/FeaturedProjects'
import LandingPage from '@/components/LandingPage'
import RandomQuote from '@/components/RandomQuote'
import React, { Suspense } from 'react'

const homepageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: profile.name,
      mainEntity: { '@id': profile.id },
      primaryImageOfPage: { '@type': 'ImageObject', contentUrl: profile.image },
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    {
      '@type': 'Person',
      '@id': profile.id,
      name: profile.name,
      url: `${siteUrl}/`,
      jobTitle: profile.jobTitle,
      description: profile.description,
      image: profile.image,
      sameAs: Object.values(profile.profiles),
      knowsAbout: profile.topics,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Akarsh Jha Portfolio',
      url: `${siteUrl}/`,
      publisher: { '@id': profile.id },
    },
  ],
}

async function HomePage() {
  return (
   <div className='w-full flex flex-col gap-y-12 md:gap-y-0 compact-laptop:gap-y-[clamp(2rem,5vh,3rem)]'>
     <script
       type="application/ld+json"
       dangerouslySetInnerHTML={{ __html: serializeJsonLd(homepageJsonLd) }}
     />
     <LandingPage />
     <FeaturedProjects />
     <AboutMe />
     <Suspense fallback={<div>Loading...</div>}>
       <FeaturedBlogs />
     </Suspense>
     <div className="w-full py-8 md:py-12 compact-laptop:pt-0 compact-laptop:pb-8">
       <Suspense fallback={<div>Loading...</div>}>
         <RandomQuote />
       </Suspense>
     </div>
   </div>
  )
}

export default HomePage;
