import HomeBoard from '@/core/components/HomeBoard'
import HomePartnership from '@/core/components/HomePartnership'
import Intro from '@/core/components/Intro'
import { getPartner } from '@/core/Requests/PartnerApi'
import React, { useEffect } from 'react'

export default function Partners() {
useEffect(()=>{
    getPartner()
  },[])
  
const partner =[
  {
    img:"/379269.svg",
    title:"بنك الطعام المصري",
    role:"الهدف من الشراكة",
    role2:"التعاون في توفير مواد غذائية وتوزيعها على من ينطبق عليه الشروط بشكل موسيمي"
  },
]

const activities=[
      {
        img:"/sos.png",
        title:"جمعية الهيئة المصرية لقرى الأطفال sos",
      },
      {
        img:"/Al-Mahrousa.png",
        title:"جمعية نهضة المحروسه",
      },
      {
        img:"/Haky.png",
        title:"حقي",
      },
      {
        img:"/Egyptian-Foundation.png",
        title:"الجمعية المصرية لحقوق الصم ومترجمي الإشارة",
      },
      {
        img:"/Community-Development.png",
        title:"تنمية المجتمع المحلي بحلوان",
      },
      {
        img:"/Amnna.png",
        title:"امنة بنت وهب",
      },
      {
        img:"/Combined-families.png",
        title:"الاسر المتألفة",
      },
      {
        img:"/Women's-Association.png",
        title:"الجمعية النسائية بجامعة أسيوط",
      },
      {
        img:"/Awladna.png",
        title:"مؤسسة أولادنا",
      },
      {
        img:"/Al-Kashafa-ElBahraia.png",
        title:"الكشافة البحرية بالجيزة",
      },
      {
        img:"/Al-Moaassaa-Al-Dawlia.jpg",
        title:"المؤسسة الدولية لريادة الاعمال",
      },
      {
        img:"/Ethad-AlMashroaat.png",
        title:"اتحاد المشروعات والحرف اليدوية",
      },
      {
        img:"/Al-Magles-ElKawmy.png",
        title:"المجلس القومي لشئون الإعاقة",
      },
      {
        img:"/Al-Magles-ElKawmy-llEnsan.png",
        title:"المجلس القومي لحقوق الانسان",
      },
      {
        img:"/Al-Magles-ElKawmy-Lltofoula.png",
        title:"المجلس القومي للامومة والطفولة",
      },
      {
        img:"/Mathaf-Gaber.jpg",
        title:"متحف جاير اندرسون",
      },
      {
        img:"/Edaret-ElFonon.png",
        title:"إدارة الفنون التشكيلية بدار الاوبرا",
      },
      {
        img:"/logo-egyptian-museum-cairo.png",
        title:"المتحف المصري",
      },
      {
        img:"/Al-Markaz-ElKawmy.png",
        title:"المركز القومي للبحوث",
      },
]

  return (
    <>
      <Intro title='الجمعيات الشريكة' linkTo='/partners'/>
      <HomeBoard data={partner} head='الجمعيات الشريكة' subtitle={''} functions={''}/>
      <HomePartnership items={activities}  head='المنظمات الشريكة' color='#44a954'  />
    </>
  )
}
