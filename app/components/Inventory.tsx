// components/Inventory.tsx
"use client";

import React, { useState } from "react";

// مصفوفة بيانات السيارات المحدثة
const carsData = [
  {
    id: 1,
    name: "تويوتا لاند كروزر",
    year: "٢٠٢٤",
    badge: "الأكثر مبيعاً",
    badgeStyles: "bg-black text-white",
    image: "/images/car-1.png",
    specs: [
      { label: "القوة", value: "٤٠٩ حصان" },
      { label: "المحرك", value: "V6 تيربو" },
      { label: "الدفع", value: "رباعي" },
      { label: "التسارع", value: "٦.٧ ثانية" },
    ],
  },
  {
    id: 2,
    name: "لكزس LX 600",
    year: "٢٠٢٤",
    badge: "مميز",
    badgeStyles: "bg-blue-600 text-white",
    image: "/images/car-2.png",
    specs: [
      { label: "القوة", value: "٤٠٩ حصان" },
      { label: "المحرك", value: "V6 تيربو" },
      { label: "الفخامة", value: "VIP" },
      { label: "التسارع", value: "٦.٩ ثانية" },
    ],
  },
  {
    id: 3,
    name: "نيسان باترول",
    year: "٢٠٢٤",
    badge: null,
    badgeStyles: "",
    image: "/images/car-3.png",
    specs: [
      { label: "القوة", value: "٤٠٠ حصان" },
      { label: "المحرك", value: "V8" },
      { label: "السرعة", value: "٢١٠ كم/س" },
      { label: "التسارع", value: "٦.٦ ثانية" },
    ],
  },
  {
    id: 4,
    name: "تويوتا هايلوكس",
    year: "٢٠٢٤",
    badge: "صلابة",
    badgeStyles: "bg-black text-white",
    image: "/images/car-4.png",
    specs: [
      { label: "القوة", value: "٢٠١ حصان" },
      { label: "المحرك", value: "ديزل 2.8L" },
      { label: "العزم", value: "٥٠٠ ن.متر" },
      { label: "الحمولة", value: "١٠٤٥ كجم" },
    ],
  },
  {
    id: 5,
    name: "شيفروليه تاهو",
    year: "٢٠٢٤",
    badge: "عائلي فخم",
    badgeStyles: "bg-blue-600 text-white",
    image: "/images/car-5.png",
    specs: [
      { label: "القوة", value: "٣٥٥ حصان" },
      { label: "المحرك", value: "V8 5.3L" },
      { label: "السعة", value: "٨ مقاعد" },
      { label: "التسارع", value: "٧.٥ ثانية" },
    ],
  },
  {
    id: 6,
    name: "تويوتا كامري",
    year: "٢٠٢٥",
    badge: "اعتمادية",
    badgeStyles: "bg-black text-white",
    image: "/images/car-6.png",
    specs: [
      { label: "القوة", value: "٢٩٨ حصان" },
      { label: "المحرك", value: "V6" },
      { label: "الكفاءة", value: "عالية" },
      { label: "التسارع", value: "٥.٨ ثانية" },
    ],
  },
];

// تعريف نوع البيانات للسيارة لتجنب أخطاء TypeScript
type CarType = (typeof carsData)[0];

export default function Inventory() {
  // حالة (State) لحفظ السيارة التي تم الضغط عليها لفتح النافذة المنبثقة
  const [selectedCar, setSelectedCar] = useState<CarType | null>(null);

  return (
    <section
      id="inventory"
      className="py-24 px-margin-page bg-white border-b-4 border-black relative"
    >
      {/* عنوان القسم وأزرار التصفح */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <div>
          <h2 className="font-headline-lg text-black mb-2">المخزون الحالي</h2>
          <div className="h-2 w-48 bg-blue-600 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
        </div>

        <div className="flex gap-4">
          <button className="p-4 border-4 border-black hover:bg-blue-600 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer flex items-center justify-center bg-white">
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <button className="p-4 border-4 border-black hover:bg-blue-600 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer flex items-center justify-center bg-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        </div>
      </div>

      {/* شبكة السيارات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {carsData.map((car) => (
          <div
            key={car.id}
            className="group bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all duration-300 flex flex-col"
          >
            {/* صورة السيارة */}
            <div className="relative h-64 overflow-hidden border-b-4 border-black bg-surface-container-high">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              {/* الشارة (Badge) */}
              {car.badge && (
                <div
                  className={`absolute top-4 left-4 px-3 py-1 font-black font-label-bold ${car.badgeStyles} border-2 border-transparent`}
                >
                  {car.badge}
                </div>
              )}
            </div>

            {/* تفاصيل السيارة */}
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-6 gap-4">
                <h3 className="font-headline-md text-3xl leading-none">
                  {car.name}
                </h3>
                <span className="text-blue-600 font-black text-xl shrink-0">
                  {car.year}
                </span>
              </div>

              {/* شبكة المواصفات المصغرة */}
              <div className="grid grid-cols-2 gap-px bg-black border border-black mb-8 flex-grow">
                {car.specs.map((spec, index) => (
                  <div key={index} className="bg-white p-4">
                    <div className="text-xs text-secondary-fixed uppercase font-bold mb-1">
                      {spec.label}
                    </div>
                    <div className="font-headline-md text-lg leading-tight">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* زر التفاصيل - يقوم بفتح النافذة المنبثقة */}
              <button
                onClick={() => setSelectedCar(car)}
                className="w-full mt-auto py-4 bg-black text-white font-black uppercase tracking-widest border-2 border-black hover:bg-blue-600 hover:border-blue-600 transition-colors cursor-pointer"
              >
                تفاصيل المركبة
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* النافذة المنبثقة (Modal) لتفاصيل السيارة */}
      {selectedCar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8">
          <div className="bg-white border-8 border-black shadow-[16px_16px_0px_0px_rgba(37,99,235,1)] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative flex flex-col animate-fade-in">
            {/* زر الإغلاق */}
            <button
              onClick={() => setSelectedCar(null)}
              className="absolute top-4 right-4 bg-red-600 text-white p-2 border-4 border-black hover:bg-black transition-colors z-10 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              <span className="material-symbols-outlined font-black">
                close
              </span>
            </button>

            {/* صورة السيارة في النافذة */}
            <div className="h-64 sm:h-96 border-b-8 border-black relative bg-surface-container-high">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedCar.image}
                alt={selectedCar.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* المحتوى والتفاصيل */}
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h3 className="font-headline-lg text-4xl md:text-5xl mb-2">
                    {selectedCar.name}
                  </h3>
                  <p className="font-body-md text-secondary font-bold">
                    موديل {selectedCar.year}{" "}
                    {selectedCar.badge && `| ${selectedCar.badge}`}
                  </p>
                </div>
                <div className="bg-black text-white px-6 py-2 font-black text-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(37,99,235,1)]">
                  متوفرة
                </div>
              </div>

              {/* المواصفات الفنية */}
              <h4 className="font-black uppercase text-xl mb-4 tracking-widest border-b-4 border-black pb-2 inline-block">
                المواصفات الفنية
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-black border-4 border-black mb-10">
                {selectedCar.specs.map((spec, index) => (
                  <div key={index} className="bg-white p-6 text-center">
                    <div className="text-sm text-secondary-fixed uppercase font-black mb-2">
                      {spec.label}
                    </div>
                    <div className="font-headline-md text-2xl leading-tight text-blue-600">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="font-body-lg text-black mb-10 border-r-4 border-blue-600 pr-4 leading-relaxed">
                هذه المركبة خضعت لأدق الفحوصات الهندسية لضمان أعلى معايير الجودة
                والأداء. يمكنك الآن تأكيد طلبك مباشرة عبر الواتساب، وسيقوم فريق
                المبيعات لدينا بالتواصل معك فوراً لإنهاء الإجراءات.
              </p>

              {/* أزرار الطلب */}
              <div className="flex gap-6 flex-col sm:flex-row">
                <a
                  href={`https://wa.me/966596602448?text=${encodeURIComponent(`مرحباً معرض المارد، أنا مهتم بسيارة ${selectedCar.name} (موديل ${selectedCar.year})، وأريد معرفة تفاصيل السعر وإجراءات الشراء.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-600 text-white font-black py-5 px-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all text-center uppercase text-xl flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">chat</span>
                  طلب عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
