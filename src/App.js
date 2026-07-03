import React from 'react'
import './index.css'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import Listings from './Components/Listings/Listings'
import Locality from './Components/Localities/Locality'
import Svisit from './Components/Schedulevisit/Svisit'
import Footer from './Components/Footer/Footer'

export default function App() {
  return (
    <>
      <Header />
      <Home />
      <Listings />
      <Locality />
      <Svisit />
      <Footer />
    </>
  )
}