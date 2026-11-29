import React from 'react'
import ProfileImage from './ProfileImage'

function LandingPage() {
  return (
    <div className='w-full min-h-[calc(100vh-4.5rem)] compact-laptop:min-h-0 flex flex-col justify-center items-center py-4 md:py-6 desktop:py-10 compact-laptop:py-[clamp(2rem,7vh,4rem)]'>
      <section id='#home' className='h-auto w-full flex items-center justify-center'>
        <ProfileImage />
      </section>
    </div>
  )
}

export default LandingPage;
