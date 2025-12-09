import React, { useEffect } from 'react'
import Intro from '../core/components/Intro'
import HomeLibrary from '@/core/components/HomeLibrary'
import DownButton from '@/core/components/DownButton';
import { getLibrary } from '@/core/Requests/LibraryApi';

export default function Library() {
 
  useEffect(()=>{
    getLibrary()
  },[])

  return (
    <>
      <div id='firstSection'>
        <Intro title=' المكتبة' linkTo="/library"/>
      </div>
      <HomeLibrary />
       
              <DownButton />
              
    </>
  )
}
