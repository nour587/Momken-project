import HomeActivities from '@/core/components/HomeActivities'
import Intro from '@/core/components/Intro'
import { getActivities } from '@/core/Requests/ActivitiesApi'
import React, { useEffect } from 'react'

export default function Activities() {



  return (
    <>
     <Intro title='أنشطة وفعاليات' linkTo='/activities' /> 
     <HomeActivities />
    </>
  )
}
