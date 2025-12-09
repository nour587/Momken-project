import About from '@/core/components/Cards'
import { EmblaCarousel } from '@/core/components/Carousel'
import DownButton from '@/core/components/DownButton'
import Footer from '@/core/components/Footer'
import Menubar from '@/core/components/Menubar'
import Navbar from '@/core/components/Navbar'
import React, { useEffect } from 'react'
import Achivements from '../core/components/Achivements'
import Counter from '../core/components/Counter'
import FormEmail from '../core/components/FormEmail'
import Protocols from '../core/components/Protocols'
import Goal from '../core/components/Goal'
import Home from '../core/components/Home'
import AboutPage from '../core/components/AboutPage'
import { getHome } from '@/core/Requests/HomeApi'

export default function Hero() {
  
useEffect(()=>{
  getHome()
},[])
   
  return (
    <>
      <div id="firstSection">
        <EmblaCarousel />
      </div>
      <div id='secondSection'>
        <Home/>
      </div>
      <AboutPage/>
      <Counter/>
      <Goal/>
      <Achivements ToLink=''/> 
      <FormEmail/>
      <Protocols/>
      
        <DownButton 
      /> 
    </>
  )
}
