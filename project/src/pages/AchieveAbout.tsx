import Achivements from '@/core/components/Achivements'
import Intro from '@/core/components/Intro'
import { getAchievements } from '@/core/Requests/AchievementsApi'
import React, { useEffect } from 'react'

export default function AchieveAbout() {

  useEffect(()=>{
      getAchievements()
    },[])

  return (
    <>
      <Intro title='إنجازاتنا' linkTo='/achievements'/>
      <Achivements subtitle={"الأنجازات"} subtitle2='الإنجازات التأهيلية والتدريبية' ToLink='/achievementCard'/>
    </>
  )
}
