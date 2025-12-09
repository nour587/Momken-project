import React, { useEffect } from 'react'
import HomePartnership from '@/core/components/HomePartnership'
import Intro from '../core/components/Intro'
import { getPartnerships } from '@/core/Requests/PartnershipsApi'

export default function Partnerships() {

  useEffect(()=>{
    getPartnerships()
  },[])

const topics = [
    {
      title: "ورشة على مهارات الخياطة وعمل الباترون",
    },
    {
      title: "ورشة المكرمية",
    },
    {
      title: "ورشة عمل على أشغال الابرة",
    },
    {
      title: "مشروع الخضار (التنظيف_ التغليف والتعبئة_ التفريز)",
    },
    {
      title: "تدريب تعديل السلوك لاولياء الامور",
    },
    {
      title: " توزيع شنط رمضان",
    },
    {
      title: "التعاون مع بنك الطعام",
    },
    {
      title: " مساعدات مالية", 
    },
    {
      title: "تجهيز العرائس", 
    },
    {
      title: "ملابس العيد",
    },
    {
      title: "  شنط افطار",
    },
  ]

  return (
    <>
      <Intro title='المشاركات' linkTo='/partnerships' />
      <HomePartnership items={topics} head='المشاركات' color='#FDBE33' subtitle=' تقوم مؤسسة ممكن بمشاركة ذوي الاعاقة واسرهم العديد من الانشطة والفاعليات ومنها '/>
    </>
  )
}
