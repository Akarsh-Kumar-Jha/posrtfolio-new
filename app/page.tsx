import AboutMe from '@/components/AboutMe'
import FeaturedBlogs from '@/components/FeaturedBlogs'
import FeaturedProjects from '@/components/FeaturedProjects'
import LandingPage from '@/components/LandingPage'
import RandomQuote from '@/components/RandomQuote'
import React, { Suspense } from 'react'

async function HomePage() {
  return (
   <div className='w-full flex flex-col gap-y-16 md:gap-y-0'>
     <LandingPage />
     <FeaturedProjects />
     <AboutMe />
     <Suspense fallback={<div>Loading...</div>}>
       <FeaturedBlogs />
     </Suspense>
     <div className="w-full py-10 md:py-16">
       <Suspense fallback={<div>Loading...</div>}>
         <RandomQuote />
       </Suspense>
     </div>
   </div>
  )
}

export default HomePage;
