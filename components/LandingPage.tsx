import React from 'react'
import ProfileImage from './ProfileImage'

function LandingPage() {
  return (
    <div className='w-full min-h-[calc(100vh-4.5rem)] flex flex-col justify-center items-center py-4 md:py-6 desktop:py-10'>
      <section id='#home' className='h-auto w-full flex items-center justify-center'>
        <ProfileImage />
      </section>
    </div>
  )
}

export default LandingPage;
