import React from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { FiPhone } from "react-icons/fi";
import { MdEmail, MdWhatsapp } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();
  const isAboutPage = location.pathname === '/about';

  const footerData = {
    mainOffice: {
      title: "المقر الرئيسي",
      info: [
        {
          icon: <FaLocationDot className="text-white text-lg mt-1 shrink-0" />,
          text: "11 شارع سليم حماد من شارع الرحمة - بين السرايات – الدقي",
        },
        {
          icon: <FiPhone className="text-white text-lg" />,
          text: "00201555256016 | 0020237495982",
        },
        {
          icon: <MdEmail className="text-white text-lg" />,
          text: "info@momkenpwd.org",
        },
      ],
      socials: [
        {
          icon: <FaFacebookF />,
          link: "https://facebook.com",
          label: "Facebook",
        },
        {
          icon: <MdWhatsapp />,
          link: "https://wa.me/201555256016",
          label: "WhatsApp",
        },
      ],
    },

    sections: [
      {
        title: "معلومات عامة",
        links: [
          { label: "عن المؤسسة", path: "/" },
          { label: "الإخبار", path: "/news" },
          { label: "الجمعيات الشريكة", path: "/partners" },
          { label: "الأنشطة والفعاليات", path: "/activities" },
        ],
      },
      {
        title: "تواصل معنا",
        links: [
          { label: "اتصل بنا", path: "/contact" },
          { label: "قنوات التبرع", path: "/donations" },
          { label: "التطوع", path: "/volunteer" },
        ],
      },
    ],
  };

  return (
    <footer className={`bg-[rgb(32,33,43)] ${isAboutPage ? "mt-16" : ""}`}>
      <div className="mx-10 py-8 md:py-14">
        <div className="border-b border-gray-700 pb-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">

            <div className="flex-1 text-right w-full md:w-[60%] px-6 ">
              <h2 className="text-[#FDBE33] font-bold text-xl md:text-2xl mb-4">
                {footerData.mainOffice.title}
              </h2>

              <ul className="font-medium text-white flex flex-col gap-2 text-right">
                {footerData.mainOffice.info.map((item, index) => (
                  <li key={index} className="flex gap-3 items-start py-1">
                    {item.icon}
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>

              <div className="flex justify-start mt-5 gap-3">
                {footerData.mainOffice.socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-[#FDBE33] p-2 text-[#777777] hover:text-[#FDBE33] transition"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

\            <div className="flex flex-col md:flex-row gap-6 md:gap-4 w-full md:w-[50%]">
              {footerData.sections.map((section, index) => (
                <div key={index} className="flex-1 text-right">
                  <h2 className="text-[#FDBE33] font-bold text-xl md:text-2xl mb-4">
                    {section.title}
                  </h2>
                  <ul className="font-medium text-white flex flex-col gap-1">
                    {section.links.map((link, i) => (
                      <li
                        key={i}
                        className="flex gap-2 items-center py-1 hover:text-[#FDBE33] transition hover:-translate-x-1"
                      >
                        <IoIosArrowBack className="text-lg" />
                        <Link to={link.path} className="font-medium text-[16px]">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:gap-20 gap-2 text-[#777777] text-sm">
          <p>
            ©{" "}
            <a href="#" className="text-white hover:text-[#FDBE33] transition">
              مؤسسة ممكن للأشخاص ذوي الإعاقة
            </a>
            , جميع الحقوق محفوظة.
          </p>
          <p>
            Designed By{" "}
            <a
              href="#"
              className="text-white hover:text-[#FDBE33] transition md:ms-30 "
            >
              bedab software
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
