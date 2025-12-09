import Intro from '../core/components/Intro'
import Home from '../core/components/Home'
import DownButton from '@/core/components/DownButton'
import AboutSec from './AboutSec'
import Goal from '../core/components/Goal'
import GoalsAbout from './GoalsAbout'
import { useEffect } from 'react'
import { getAbout } from '@/core/Requests/AboutApi'

export default function AboutOrg() {

useEffect(()=>{
  getAbout()
},[])

  return (
    <>
    <Intro title='عن المؤسسة' linkTo={'/about'}/>
    <Home/>
    <AboutSec/>
    <Goal/>
    <DownButton/>
    <GoalsAbout />
      </>
  )
}
