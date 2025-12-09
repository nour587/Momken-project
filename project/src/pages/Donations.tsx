import HomePartnership from '@/core/components/HomePartnership'
import Intro from '@/core/components/Intro'
import { getDonations } from '@/core/Requests/DonationsApi'
import React, { useEffect } from 'react'

export default function Donations() {

useEffect(()=>{
    getDonations()
  },[])

const payments =[
    {
      img:"/Banque_Misr.svg.png",
      title:"بنك مصر",
      topic:"التبرع على حساب رقم:4670001000001826"
    },
    {
      img:"/we-cash.png",
      title:"وي كاش",
      topic:"لتبرع على حساب رقم 01555377456",
    },
    {
      img:"/Instapay.png",
      title:"أنستا باي / بنك مصر",
      topic:"لتبرع على حساب رقم 4670001000001826",
    },
    {
      img:"/whatsapp.png",
      title:"رقم الواتس اب للتواصل",
      topic:'01555256016 | 01555377456',
    }
]

  return (
    <>
      <Intro title='قنوات التبرع' linkTo='/donations' />
      <HomePartnership items={payments} head='قنوات التبرع' color='#FDBE33' subtitle='ساهم بتبرعك في توفير كرتونة رمضان، العمليات الجراحية العاجلة، توفير العلاج الشهري، توفير الكراسي المتحركة الكهربائية والأجهزة التعويضية، وسد ديون الغارمين والغارمات نحن بحاجة إلى مساعدتك ، بصفتنا مؤسسة غير ربحية، نعتمد على التبرعات لتنفيذ مهمتنا وتمكين الأشخاص ذوي الإعاقة وأسرهم لدينا.'/>
      <div className='mt-5 mb-15 ms-15'>
        <h3 className='text-[#4a4c70] text-3xl/8 font-medium mt-4'>أنواع التبرعات التي تقبلها المؤسسة</h3>
        <p className='text-[#777777] text-[16px] font-medium mt-3'>مالية (نقدا_شيكات_ تحويلات الكترونية) <br/>
           مواد غذائية <br/>
           ملابس (جديدة ومستعملة)
        </p>
         <h3 className='text-[#4a4c70] text-3xl/8 font-medium mt-4'>مواعيد العمل</h3>
         <p className='text-[#777777] text-[16px] font-medium mt-3' >من السبت إلى الخميس من الساعه التاسعه صباحاً إلى الثالثة ظهراً</p>
         <h3 className='text-[#4a4c70] text-3xl/8 font-medium mt-4'>ملحوظة</h3>
         <p className='text-[#777777] text-[16px] font-medium mt-3'>عند التبرع عند الأنستا باي يجب إرسال رسالة SMS / Whatsapp بالاسم الرباعي للشركة لإستخراج الإيصال</p>
      </div>    
    </>
  )
}
