// components/Hero.tsx
import React from "react";
import Link from "next/link"; // أضفنا استيراد Link

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-margin-page border-b-4 border-black overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full divide-x divide-x-reverse divide-black border-x border-black">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-container-max grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12 mb-12">
        <div className="flex flex-col items-start text-right">
          <span className="bg-blue-600 text-white font-black px-4 py-1 mb-6 text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-headline-md">
            ٢٠٢٤ الحصري
          </span>
          <h1 className="font-display-xl text-black leading-none mb-8">
            مستقبل <br />
            <span className="bg-black text-white px-4 inline-block mt-2">
              الفخامة
            </span>
          </h1>
          <p className="font-body-lg text-secondary max-w-xl mb-10 leading-relaxed border-r-4 border-black pr-6">
            نحن لا نبيع السيارات فحسب؛ نحن نقدم تحفاً هندسية تجسد القوة
            والهيمنة. اكتشف مجموعتنا المختارة من أسرع وأفخم السيارات في العالم.
          </p>
          <div className="flex gap-4 flex-wrap">
            {/* زر استكشف الأسطول - ينقل المستخدم لقسم المخزون */}
            <Link
              href="#inventory"
              className="bg-black text-white px-10 py-5 font-black text-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all text-center"
            >
              استكشف الأسطول
            </Link>

            {/* زر تواصل معنا - يفتح محادثة واتساب في نافذة جديدة */}
            <a
              href="https://wa.me/966596602448"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-10 py-5 font-black text-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all text-center"
            >
              تواصل معنا
            </a>
          </div>
        </div>

        <div className="relative mt-12 lg:mt-0">
          <div className="absolute -top-10 -right-10 w-64 h-64 border-4 border-blue-600 z-0 hidden lg:block"></div>

          <div className="relative z-10 w-full aspect-[4/3] border-4 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] bg-black overflow-hidden group">
            <video
              className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/hero-video.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو.
            </video>
          </div>

          <div className="absolute -bottom-6 -left-6 bg-blue-600 p-6 z-20 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div
              className="font-headline-md text-white text-4xl font-black"
              dir="ltr"
            >
              0-100
            </div>
            <div className="font-body-md text-white font-bold text-center mt-1">
              ٢.٤ ثانية
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
