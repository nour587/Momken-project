import HomeBoard from '@/core/components/HomeBoard'
import Intro from '@/core/components/Intro'
import { getProtocols } from '@/core/Requests/ProtocolsApi'
import React, { useEffect } from 'react'

export default function HomeProtocol() {

useEffect(()=>{
    getProtocols()
  },[])

 const protocols=[
    {
        img:"/HandiCap-International.png",
        title:"مؤسسة الهانديكاب انترناشيونال",
        position:"تدريب على البناء المؤسسي",
        role:"الاتفاقيات التي تمت مع شركات أو مؤسسات أخرى",
    },
    {
        img:"/Gamyet-Zahret-October.png",
        title:"جمعية زهرة أكتوبر",
        position:"التعاون المشترك في المجال الانساني والثقافي وتبادل الخبرات ونشر الوعي واقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض حيث ان الجمعية الشريكة تعمل مع غير ذوي الاعاقة فان الفرص متاحة لدمج الاولاد من ذوي الاعاقة مع اقرانهم في نفس الانشطة.",
        role:"اكتساب مهارات جديدة بالتعرف ونبادل الخبرات المختلفه لكل من المؤسسة والجمعية مما يعود بالنفع على كل منهما"
    },
    {
        img:"Nahdet-Abnaa-BolakDkror.png",
        title:"جمعية نهضة ابناء بولاق الدكرور",
        position:"التعاون المشترك في المجال الانساني والثقافي وتبادل الخبرات ونشر الوعي واقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض حيث ان الجمعية الشريكة تعمل مع غير ذوي الاعاقة فان الفرص متاحة لدمج الاولاد من ذوي الاعاقة مع اقرانهم في نفس الانشطة",
        role:"اكتساب مهارات جديدة بالتعرف ونبادل الخبرات المختلفه لكل من المؤسسة والجمعية مما يعود بالنفع على كل منهما"
    },
 ]

  return (
    <>
      <Intro title=' بروتوكولات' linkTo='/protocols'/>
      <HomeBoard data={protocols} head='بروتوكولات '  subtitle='الهدف من الشراكة' functions='فوائد البروتوكول'/>
    </>
  )
}
