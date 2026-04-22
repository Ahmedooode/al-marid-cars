// components/Engineering.tsx
import React from "react";

export default function Engineering() {
  return (
    <section className="bg-black text-white py-32 px-margin-page relative overflow-hidden">
      {/* نص الخلفية الضخم بدلاً من الخطوط التقليدية */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="text-[25vw] font-black leading-none opacity-10 text-transparent stroke-white"
          style={{ WebkitTextStroke: "2px rgba(255,255,255,0.3)" }}
        >
          AL-MA&apos;RID
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-container-max mx-auto">
        {/* الجانب الأيمن: المحتوى النصي */}
        <div className="flex flex-col justify-center text-right">
          <h2 className="font-headline-lg mb-8 leading-tight">
            هندسة <span className="text-blue-600">بلا حدود</span>
          </h2>
          <p className="font-body-lg text-surface-dim mb-12 max-w-lg border-r-4 border-blue-600 pr-6">
            كل سيارة في مجموعتنا تمر عبر عملية فحص تقنية صارمة. نحن لا نضمن
            الأداء فحسب، بل نضمن التميز الهندسي في أدق التفاصيل.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-6 p-6 border-2 border-white/20 hover:border-blue-600 transition-all bg-black/40 backdrop-blur-sm">
              <span className="material-symbols-outlined text-5xl text-blue-600">
                verified
              </span>
              <div>
                <div className="font-headline-md text-xl">شهادة المصنع</div>
                <div className="text-surface-dim">
                  جميع السيارات تأتي مع ضمان شامل من المصنع
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6 p-6 border-2 border-white/20 hover:border-blue-600 transition-all bg-black/40 backdrop-blur-sm">
              <span className="material-symbols-outlined text-5xl text-blue-600">
                architecture
              </span>
              <div>
                <div className="font-headline-md text-xl">تخصيص كامل</div>
                <div className="text-surface-dim">
                  إمكانية تعديل المواصفات لتناسب ذوقك الخاص
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* الجانب الأيسر: نموذج طلب السعر */}
        <div className="bg-white text-black p-12 border-8 border-blue-600 shadow-[16px_16px_0px_0px_rgba(255,255,255,1)] self-center relative">
          <h3 className="font-headline-lg text-4xl mb-8 border-b-4 border-black pb-4">
            اطلب عرض سعر
          </h3>
          <form className="space-y-6">
            <div>
              <label className="block font-black mb-2 uppercase text-xs tracking-widest">
                الاسم الكامل
              </label>
              <input
                className="w-full border-4 border-black p-4 focus:ring-0 focus:border-blue-600 focus:shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] transition-all outline-none"
                type="text"
                placeholder="أدخل اسمك هنا..."
              />
            </div>
            <div>
              <label className="block font-black mb-2 uppercase text-xs tracking-widest">
                البريد الإلكتروني
              </label>
              <input
                className="w-full border-4 border-black p-4 focus:ring-0 focus:border-blue-600 focus:shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] transition-all outline-none"
                type="email"
                placeholder="example@mail.com"
              />
            </div>
            <div>
              <label className="block font-black mb-2 uppercase text-xs tracking-widest">
                نوع السيارة المهتم بها
              </label>
              <select className="w-full border-4 border-black p-4 focus:ring-0 focus:border-blue-600 appearance-none bg-white font-bold">
                <option>تويوتا لاند كروزر</option>
                <option>لكزس LX</option>
                <option>تويوتا هايلوكس</option>
                <option>أخرى</option>
              </select>
            </div>
            <button className="w-full bg-blue-600 text-white font-black p-5 text-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer uppercase">
              إرسال الطلب
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
