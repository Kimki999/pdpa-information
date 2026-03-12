import "./globals.css";

import { Noto_Sans_Thai_Looped, Roboto } from 'next/font/google';

// โหลด Noto Sans Thai Looped (เป็นฟอนต์หลักภาษาไทย)
const notoTh = Noto_Sans_Thai_Looped({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['thai', 'latin'],
  variable: '--font-noto-th', // กำหนดชื่อตัวแปร CSS
  display: 'swap',
});

// โหลด Roboto (สำหรับภาษาอังกฤษหรือตัวเลข)
const roboto = Roboto({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${notoTh.variable} ${roboto.variable}`}>
      <body className="font-sans antialiased"> 
        {/* ใช้ font-sans แทน font-noto-th เพื่อให้มันดึง fallback (Roboto) มาใช้ด้วย */}
        {children}
      </body>
    </html>
  );
}
