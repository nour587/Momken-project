import React from 'react'
import About from './Cards'

export default function AboutPage() {
  const topics = [
    {
      icon: "/healthcare.png",
      title: "تقديم نموذج لحياة طبيعية",
      topic: "لأشخاص ذوي الإعاقة دون تمييز",
    },
    {
      icon: "/developing.png",
      title: "زيادة الوعي داخل المجتمع",
      topic: "بقدرات الأشخاص ذوي الإعاقة",
    },
    {
      icon: "/planet-earth.png",
      title: "التعاون مع الشركاء الحكوميين",
      topic: "والمجتمع المدني لدعم حقوق الأشخاص ذوي الإعاقة",
    },
  ]

  return (
    <About 
      title="أهدافنا" 
      items={topics} 
      color="#ff9800"
      ToLink='/about'
    />
  )
}