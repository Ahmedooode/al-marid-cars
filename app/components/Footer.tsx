// components/Footer.tsx
import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t-4 border-black px-margin-page py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* القسم الأيمن: الشعار وحقوق النشر */}
      <div className="space-y-8">
        <div className="text-3xl font-black text-black uppercase tracking-tighter italic border-r-4 border-black pr-4">
          AL-MA&apos;RID
        </div>
        <p className="font-body-md text-secondary max-w-sm">
          © ٢٠٢٤ المعرض الفاخر. هندسة ميكانيكية متطورة.
        </p>
        <div className="flex gap-6">
          {/* رابط الواتساب */}
          <a
            href="https://wa.me/966596602448"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center border-2 border-black hover:bg-blue-600 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-pointer"
          >
            <span className="material-symbols-outlined">chat</span>
          </a>

          {/* رابط البريد الإلكتروني */}
          <a
            href="mailto:ahmedooode@gmail.com"
            className="w-12 h-12 flex items-center justify-center border-2 border-black hover:bg-blue-600 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-pointer"
          >
            <span className="material-symbols-outlined">mail</span>
          </a>

          {/* رابط الاتصال المباشر */}
          <a
            href="tel:+966596602448"
            className="w-12 h-12 flex items-center justify-center border-2 border-black hover:bg-blue-600 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-pointer"
          >
            <span className="material-symbols-outlined">call</span>
          </a>
        </div>
      </div>

      {/* القسم الأيسر: الروابط والمواقع */}
      <div className="grid grid-cols-2 gap-8">
        {/* الشركة */}
        <div className="space-y-4">
          <div className="font-black uppercase text-xs tracking-widest text-secondary-fixed">
            الشركة
          </div>
          <nav className="flex flex-col gap-2">
            <Link
              href="#"
              className="font-bold text-black hover:text-blue-600 hover:underline decoration-4 underline-offset-4 transition-all"
            >
              الشروط والأحكام
            </Link>
            <Link
              href="#"
              className="font-bold text-black hover:text-blue-600 hover:underline decoration-4 underline-offset-4 transition-all"
            >
              سياسة الخصوصية
            </Link>
            <Link
              href="#"
              className="font-bold text-black hover:text-blue-600 hover:underline decoration-4 underline-offset-4 transition-all"
            >
              الفروع
            </Link>
            <Link
              href="tel:+966596602448" // تم ربط هذا الرابط أيضاً بالاتصال
              className="font-bold text-black hover:text-blue-600 hover:underline decoration-4 underline-offset-4 transition-all"
            >
              اتصل بنا
            </Link>
          </nav>
        </div>

        {/* المواقع */}
        <div className="space-y-4">
          <div className="font-black uppercase text-xs tracking-widest text-secondary-fixed">
            المواقع
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-2 border-r-2 border-black pr-2">
              <span className="material-symbols-outlined text-blue-600">
                location_on
              </span>
              <div className="text-sm">
                <span className="font-bold block">الرياض</span>
                طريق الملك فهد، حي الصحافة
              </div>
            </div>
            <div className="flex items-start gap-2 border-r-2 border-black pr-2">
              <span className="material-symbols-outlined text-blue-600">
                location_on
              </span>
              <div className="text-sm">
                <span className="font-bold block">جدة</span>
                طريق الملك عبد العزيز، حي الشاطئ
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
