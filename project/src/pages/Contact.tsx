import HomeContact from '@/core/components/HomeContact'
import Intro from '@/core/components/Intro'
import React, { useEffect } from 'react'
import { getContact } from "../core/Requests/ContactApi";
import type { Contact, ContactTypesEnum } from "../core/Modules/Contact.type";


export default function Contact() {

  

  return (
    <>
      <Intro title='إتصل بنا' linkTo='/contact' />
      <HomeContact/>
    </>
  )
}
