import React from 'react'
import { ParallaxProvider, Parallax } from 'react-scroll-parallax'
import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";

import * as Yup from "yup";

interface VolunteerFormValues {
  name: string;
  email: string;
  interests: string;
}

export default function FormEmail() {

    const initialValues: VolunteerFormValues = {
    name: "",
    email: "",
    interests: "",
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("name is required"),
    email: Yup.string().email("email is incorrect").required("  email is required"),
    interests: Yup.string().required(" interests are required"),
  });
  const handleSubmit = (    
    values: VolunteerFormValues,
    { setSubmitting, resetForm }: FormikHelpers<VolunteerFormValues>
  ) => {
    console.log(values);
    setSubmitting(false);
    resetForm();
  };
  return (
    <>
      <ParallaxProvider>
      <div  className=" h-[435px] relative w-full overflow-hidden  mt-16 ">
        <Parallax speed={-50}>
          <img
            src="/volunteer.jpg"
            alt="About Momken Foundation"
            className="w-full h-full object-cover  "
          />
        </Parallax>
        <div className='inset-0 bg-black/50 absolute top-0 left-0 w-full h-full overflow-hidden items-center text-white'>
          <div className='grid grid-cols-1 md:grid-cols-2 w-[80%] ms-20 '>
            <div>
           <Formik
  initialValues={initialValues}
  validationSchema={validationSchema}
  onSubmit={handleSubmit}
>
  {({ errors, touched }) => (
    <Form className="flex flex-col items-center bg-[#fdbe33] w-[450px] h-[435px] shadow-md">
      <div>
        <Field
          as="input"
          id="name"
          name="name"
          placeholder="الإسم"
          className={`p-4 w-[380px] mx-auto border mt-20 ${
            errors.name && touched.name ? "border-orange-700" : "border-white"
          }`}
        />
        <ErrorMessage name="name" component="div" className="text-orange-950 text-sm mt-1" />
      </div>

      <div>
        <Field
          as="input"
          id="email"
          name="email"
          placeholder="الإيميل"
          className={`p-4 w-[380px] mx-auto border mt-6 ${
            errors.email && touched.email ? "border-orange-700" : "border-white"
          }`}
        />
        <ErrorMessage name="email" component="div" className="text-[#78350f] text-sm mt-1" />
      </div>

      <div>
        <Field
          as="textarea"
          id="interests"
          name="interests"
          placeholder="لماذا تريد أن تصبح متطوعًا؟"
          className={`p-4 w-[380px] mx-auto border mt-6 ${
            errors.interests && touched.interests ? "border-orange-700" : "border-white"
          }`}
        />
        <ErrorMessage name="interests" component="div" className="text-orange-950 text-sm mt-1" />
      </div>

      <div className="col-span-3 flex justify-start items-start">
        <button
          type="submit"
          className="relative border border-white text-white w-[380px] py-4 px-10 mx-auto mt-6 font-medium cursor-pointer overflow-hidden group"
        >
          <span className="relative z-10 group-hover:text-black transition-colors duration-300 ease-in-out">
            كن متطوعًا
          </span>
          <span className="absolute inset-0 bg-white scale-0 group-hover:-scale-105 transition-transform duration-700 ease-in-out perspective-origin-top-left"></span>
        </button>
      </div>
    </Form>
  )}
             </Formik>
          </div>
            <div className='flex flex-col justify-center items-start gap-2'>
            <p className='font-semibold text-[#fdbe33] text-[22px]/8'>كن متطوعًا</p>
            <h2 className='font-bold text-2xl/8 '>دعونا نصنع الفارق في حياة الآخرين</h2>
            <p className='font-medium text-lg/7 pt-5'>دعوة للمشاركة الإيجابية لخدمة المجتمع</p>
            </div>
          </div>
        </div>
       </div>
    </ParallaxProvider> 
    </>
  )
}
