import React from 'react'
import AboutHero from '../components/sections/about/AboutHero'
import MissionVision from '../components/sections/about/MissionVision'
import CoreValues from '../components/sections/about/CoreValues'
import WhyUs from '../components/sections/about/WhyUs'

const page = () => {
  return (
    <div className="w-full min-h-screen bg-[#EFF4FF]">
        <AboutHero/>
        <MissionVision/>
        <CoreValues/>
        <WhyUs/>
    </div>
  )
}

export default page