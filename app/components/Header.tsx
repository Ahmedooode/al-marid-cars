// components/Header.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Header() {
  // حالة التحكم في فتح وإغلاق القائمة في الجوال
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="flex flex-col md:flex-row justify-between items-center w-full sticky top-0 z-50 bg-white border-b-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      {/* الشريط العلوي الرئيسي */}
      <div className="flex flex-row justify-between items-center w-full h-[72px]">
        {/* القسم الأيمن: الشعار والروابط للشاشات الكبيرة */}
        <div className="flex items-center h-full divide-x-2 divide-x-reverse divide-black">
          {/* الشعار */}
          <div className="px-6 md:px-8 py-4 text-2xl md:text-3xl font-black text-black italic font-headline-lg uppercase tracking-tighter">
            AL-MA&apos;RID
          </div>

          {/* روابط التنقل (تظهر فقط في الشاشات الكبيرة) */}
          <nav className="hidden md:flex h-full items-center self-stretch">
            <Link
              href="#inventory"
              className="bg-blue-600 text-white font-black px-6 py-4 h-full flex items-center font-headline-md text-sm uppercase transition-colors hover:bg-blue-700"
            >
              المخزون
            </Link>
            <Link
              href="#services"
              className="text-black px-6 py-4 font-bold hover:bg-zinc-100 transition-colors border-r-2 border-black h-full flex items-center font-headline-md text-sm uppercase"
            >
              الخدمات
            </Link>
            <Link
              href="#special-orders"
              className="text-black px-6 py-4 font-bold hover:bg-zinc-100 transition-colors border-r-2 border-black h-full flex items-center font-headline-md text-sm uppercase"
            >
              الطلبات الخاصة
            </Link>
            <Link
              href="#about"
              className="text-black px-6 py-4 font-bold hover:bg-zinc-100 transition-colors border-r-2 border-black h-full flex items-center font-headline-md text-sm uppercase"
            >
              عن المعرض
            </Link>
          </nav>
        </div>

        {/* القسم الأيسر: البحث، زر الموعد، وزر القائمة للجوال */}
        <div className="flex items-center h-full divide-x-2 divide-x-reverse divide-black self-stretch">
          <div className="px-4 md:px-6 flex items-center cursor-pointer hover:bg-zinc-100 h-full transition-colors">
            <span className="material-symbols-outlined text-black">search</span>
          </div>

          {/* زر الحجز (يظهر في الشاشات الكبيرة) */}
          <button className="hidden md:flex bg-white text-black font-black px-8 py-4 h-full items-center hover:bg-black hover:text-white transition-all font-headline-md text-sm uppercase cursor-pointer">
            احجز موعداً
          </button>

          {/* زر القائمة (يظهر فقط في الجوال) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden bg-white text-black font-black px-6 py-4 h-full flex items-center hover:bg-black hover:text-white transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* قائمة الجوال المنسدلة (تظهر فقط عند الضغط على زر القائمة) */}
      {isMobileMenuOpen && (
        <nav className="flex flex-col w-full md:hidden border-t-2 border-black bg-white">
          <Link
            href="#inventory"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-blue-600 text-white font-black px-6 py-4 border-b-2 border-black font-headline-md text-sm uppercase text-center"
          >
            المخزون
          </Link>
          <Link
            href="#services"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-black px-6 py-4 font-bold hover:bg-zinc-100 border-b-2 border-black font-headline-md text-sm uppercase text-center"
          >
            الخدمات
          </Link>
          <Link
            href="#special-orders"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-black px-6 py-4 font-bold hover:bg-zinc-100 border-b-2 border-black font-headline-md text-sm uppercase text-center"
          >
            الطلبات الخاصة
          </Link>
          <Link
            href="#about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-black px-6 py-4 font-bold hover:bg-zinc-100 border-b-2 border-black font-headline-md text-sm uppercase text-center"
          >
            عن المعرض
          </Link>
          <button className="w-full bg-black text-white font-black px-8 py-4 items-center hover:bg-zinc-800 transition-all font-headline-md text-sm uppercase cursor-pointer">
            احجز موعداً
          </button>
        </nav>
      )}
    </header>
  );
}
