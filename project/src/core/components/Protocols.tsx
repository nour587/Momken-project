import React, { useState, useEffect } from "react";
import About from "./Cards";

export default function Protocols() {
  const protocol = [
    {
      icon: "/Gamyet-Zahret-October.png",
      title: "بروتوكول تعاون مع",
      desc2: "جمعية زهرة أكتوبر",
      detail:
        "التعاون المشترك في المجال الإنساني والثقافي وتبادل الخبرات ونشر الوعي وإقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض.",
    },
    {
      icon: "/HandiCap-International.png",
      title: "بروتوكول تعاون مع",
      desc2: "مؤسسة الهانديكاب إنترناشونال",
      detail: "الهدف من البروتوكول تدريب على البناء المؤسسي.",
    },
    {
      icon: "/Nahdet-Abnaa-BolakDkror.png",
      title: "بروتوكول تعاون مع",
      desc2: "جمعية نهضة أبناء بولاق الدكرور",
      detail:
        "التعاون المشترك في المجال الإنساني والثقافي وتبادل الخبرات ونشر الوعي وإقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض.",
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % protocol.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [protocol.length]);

  const visibleprotocol = [
    protocol[startIndex],
    protocol[(startIndex + 1) % protocol.length],
    protocol[(startIndex + 2) % protocol.length],
  ];


  return (
    <div className="transition-all duration-1000 ease-in-out">
      <About title="بروتوكولات" items={visibleprotocol} color="#ff9800" ToLink="" />
    </div>
  );
}
