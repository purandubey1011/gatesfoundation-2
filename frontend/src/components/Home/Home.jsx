import React from 'react'
import Hero from './Hero'
import OurMission from './Ourmission.jsx'
import Partners from './Partners.jsx'
import Ideas from './Ideas.jsx'
import Videos from './Videos.jsx'
import FoundationFacts from './FoundationFacts.jsx'
import MoreAboutFoundation from './MoreAboutFoundation.jsx'
import Footer from './Footer.jsx'

const Home = () => {
  return (
    <div>
        <Hero />
        <OurMission />
        <Partners />
        <Ideas />
        <Videos />
        <FoundationFacts />
        <MoreAboutFoundation />
        <Footer />
    </div>
  )
}

export default Home
