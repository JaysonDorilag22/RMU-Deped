import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import QuickLinksSection from './sections/QuickLinksSection'
import BulletinAndNewsSection from './sections/BulletinAndNewsSection'
import OrdersAndMemorandum from './sections/OrdersAndMemorandum'
import Agenda from './sections/Agenda'
import Calendar from './sections/Calendar'
import Footer from './sections/Footer'
import Banner from './components/Banner'

function App() {
  return (
    <>
    <Banner/>
      <Navbar/>
      <HeroSection/>
      <QuickLinksSection/>
      <BulletinAndNewsSection/>
      <OrdersAndMemorandum/>
      <Agenda/>
      <Calendar/>
      <Footer/>
    </>
  )
}

export default App