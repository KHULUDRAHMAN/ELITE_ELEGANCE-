import React from 'react'
import Hero from '../Components/Hero'
import LatestCollection from '../Components/LatestCollection'
import BestSeller from '../Components/BestSeller'
import OverPolicy from '../Components/OverPolicy'
import NewsletterBox from '../Components/NewsletterBox'

const Home = () => {
  return (
    <div>
      <Hero/>,
      <LatestCollection/>,
      <BestSeller/>,
      <OverPolicy/>,
      <NewsletterBox/>
    </div>
  )
}

export default Home
