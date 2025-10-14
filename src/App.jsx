import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Brands from './Components/Brands/Brands'
import Service from './Components/Service/Service'
import Banner from './Components/Banner/Banner'
import Banner2 from './Components/Banner/Banner2'
import Testimonials from'./Components/Testimonials/Testimonials'
import NewsLetter from './Components/NewsLetter/NewsLetter'
const App = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar/>
      <Hero/>
      <Brands/>
      <Service/>
      <Banner/>
      <Banner2/>   
      <Testimonials/>
      <NewsLetter/>
       </main>
  )
}

export default App
