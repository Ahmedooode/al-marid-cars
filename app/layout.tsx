// app/layout.tsx
import type { Metadata } from "next";
import { Space_Grotesk, Epilogue } from "next/font/google";
import "./globals.css";

// استدعاء الخطوط مع تحديد الأوزان والمتغيرات
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-epilogue",
});

export const metadata: Metadata = {
  title: "معرض السيارات | Al-Ma'rid",
  description: "مستقبل الفخامة - معرض سيارات حصري",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* استدعاء أيقونات Material Symbols */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        className={`${spaceGrotesk.variable} ${epilogue.variable} font-body-md antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
