import React, { useEffect, useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import type {VolunteerFormValues} from "../Modules/Contact.type"
import { sendContact } from "../Requests/ContactApi";
import Swal from "sweetalert2";


export default function HomeContact() {
 
    const initialValues: VolunteerFormValues = {
      name: "",
      email: "",
      phone: "",
      position:"",
      location:"",
      disability:"",
      message:""
    };
    const validationSchema = Yup.object({
     name: Yup.string().required("*يجب إدخال الاسم *"),
     email: Yup.string()
  .email("*البريد الإلكتروني غير صحيح *")
  .required("*يجب إدخال البريد الإلكتروني *"),
     phone: Yup.string().required("*يجب إدخال رقم الهاتف *"),
     position: Yup.string().required("*يجب إدخال الوظيفة *"),
     location: Yup.string().required("*يجب إدخال العنوان *"),
     disability: Yup.string().required("*يجب تحديد العلاقة بالإعاقة *"),
     message: Yup.string().required("*يجب إدخال الرسالة *"),

    });
    const handleSubmit =async (    
      values: VolunteerFormValues,
      { setSubmitting, resetForm }: FormikHelpers<VolunteerFormValues>
    ) => {
      try{
        const response =await sendContact(values)
        console.log("response:" ,response.data)
      Swal.fire({
  title: " ✅ تم الإرسال ",
  text: "تم إرسال البيانات بنجاح",
  icon: "success",
  confirmButtonText: "إغلاق",
});

        resetForm()
        
      }
      catch(error:any){
         console.log("error" ,error);
        Swal.fire({
  title: " ❌ حدث خطأ ",
  text: "من فضلك حاولي مرة أخرى لاحقاً.",
  icon: "error",
  confirmButtonText: "إغلاق",
});

 
        
      }finally{
         setSubmitting(false)
      }
     
    };
  return (
    <>
          
      <div className="flex flex-col mx-17 pb-28 mb-44">
      <h1 className="text-[44px] text-center font-medium text-[#ff9800] mt-20">تواصل معنا</h1>
      <h2 className="text-[24px]  text-center font-bold text-[#4a4c70]">لأي إستفسار</h2>
      <div className=' grid grid-cols-1 md:grid-cols-3 gap-6 mt-10'>
        <div className='bg-[#f3f6ff] py-4 px-6'>
            <h3><a className='text-[25px] font-bold text-[#4a4c70] pt-2 hover:text-[#ff9800] hover:transition-all ease-in-out' href="">العنوان</a></h3>
            <p className='text-[#777777] text-[16px] font-medium py-2'>11 شارع سليم حماد من شارع الرحمة -بين السرايات –الدقي</p>      
        </div>
        <div className='bg-[#f3f6ff] py-4 px-6'>
            <h3><a className='text-[24px] font-bold text-[#4a4c70] pt-2 hover:text-[#ff9800] hover:transition-all ease-in-out' href="">التليفون</a></h3>
            <p className='text-[#777777] text-[16px] font-medium pt-2'> (أرضى) 0020237495982 </p>      
            <p className='text-[#777777] text-[16px] font-medium '> (واتس آب فقط) 00201555377456 </p>      
            <p className='text-[#777777] text-[16px] font-medium pb-2'> (محمول + واتساب) 00201555256016 </p>      
        </div>
        <div className='bg-[#f3f6ff] py-4 px-6'>
            <h3><a className='text-[24px] font-bold text-[#4a4c70] pt-2 hover:text-[#ff9800] hover:transition-all ease-in-out' href="">الإيميل</a></h3>
            <p className='text-[#777777] text-[16px] font-medium py-2'> info@momkenpwd.org</p>      
        </div>
        
      </div>
      <div className='relative mb-40'>
        <img src="/contact.jpg" className='mt-20' alt="" />
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => ( 
            <Form className={`flex flex-col items-center pt-3  pb-10  bg-[#f3f6ff] w-[700px] h-auto translate-x-6/12 shadow-md absolute top-6/12 right-6/12  mx-auto me-5`}>
            
                <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="name"
                  name="name"
                  placeholder="الأسم"
                  className={`py-2 w-[90%] ms-5 px-2 border mt-6 ${
                    errors.name && touched.name ? "border-red-500" : "border-gray-300 mt-6"
                    }`}
                />
                <ErrorMessage name="name" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
              <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="phone"
                  name="phone"
                  placeholder="التليفون"
                  className={`py-2 w-[90%] ms-5 px-2 border  ${
                    errors.phone && touched.phone ? "border-red-500" : "border-gray-300  mt-6"
                    }`}
                />
                <ErrorMessage name="phone" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
              <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="email"
                  name="email"
                  placeholder="الإيميل"
                  className={`py-2 w-[90%] ms-5 px-2 border  ${
                    errors.email && touched.email ? "border-red-500" : "border-gray-300  mt-6"
                    }`}
                />
                <ErrorMessage name="email" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
              <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="position"
                  name="position"
                  placeholder="الوظيفه"
                  className={`py-2 w-[90%] ms-5 px-2 border  ${
                    errors.position && touched.position ? "border-red-500" : "border-gray-300  mt-6 "
                  }`}
                />
                <ErrorMessage name="position" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
              <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="location"
                  name="location"
                  placeholder="الجهة"
                  className={`py-2 w-[90%] ms-5 px-2 border  ${
                    errors.location && touched.location ? "border-red-500" : "border-gray-300  mt-6 "
                  }`}
                />
                <ErrorMessage name="location" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
              <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="disability"
                  name="disability"
                  placeholder="الصله بالأعاقه"
                  className={`py-2 w-[90%] ms-5 px-2 border  ${
                    errors.disability && touched.disability ? "border-red-500" : "mt-6 border-gray-300"
                  }`}
                />
                <ErrorMessage name="disability" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
              <div className='w-full ms-15 me-15'>
                <Field
                  as="input"
                  id="message"
                  name="message"
                  placeholder="الرسالة"
                  className={`py-2 w-[90%] ms-5 px-2 border ${
                    errors.message && touched.message ? "border-red-500" : "border-gray-300  mt-6"
                  }`}
                />
                <ErrorMessage name="message" component="div" className="text-red-400 my-2 text-start ms-5 text-[17px]" />
              </div>
        

        
              <div className="col-span-3 flex justify-start items-start ms-15 me-15 w-full">
                <button
                  type="submit"
                  className={`relative border-2 border-[#fdbe33]  text-[#777777] w-[90%] py-4 ms-5 px-10 mx-auto mt-6 font-medium cursor-pointer overflow-hidden group`}
                >
                  <span className="relative z-10 group-hover:text-black transition-colors duration-300 ease-in-out">
                    إرسل
                  </span>
                  <span className="absolute inset-0 bg-[#fdbe33] scale-0 group-hover:-scale-105 transition-transform duration-700 ease-in-out perspective-origin-top-left"></span>
                </button>
              </div>
            </Form>
          )}
         </Formik>
      </div>
      </div>
    </>
  )
}


