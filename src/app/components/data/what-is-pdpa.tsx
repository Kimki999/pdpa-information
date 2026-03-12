import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export default function What_is_pdpa() {

    const features = [
    {
      title: "ป้องกันการละเมิด",
      description: "ควบคุมไม่ให้ข้อมูลถูกนำไปขายหรือใช้เพื่อประโยชน์ส่วนตัวโดยมิชอบ"
    },
    {
      title: "สร้างความโปร่งใส",
      description: "เจ้าของข้อมูลต้องทราบวัตถุประสงค์ในการเก็บและใช้งานข้อมูล"
    },
    {
      title: "มาตรฐานระดับโลก",
      description: "ช่วยให้ธุรกิจไทยสามารถแข่งขันและร่วมงานกับนานาชาติได้ง่ายขึ้น"
    }
  ];

  return (
    <section id="what-is-pdpa" className="cursor-default px-6 lg:px-40 py-20 bg-white dark:bg-slate-900" >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* ส่วนของรูปภาพ - ใช้ Next.js Image Optimization */}
          <div className="relative order-2 lg:order-1 h-[400px] rounded-2xl bg-slate-100 overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000" // ใส่ URL รูปภาพของคุณที่นี่
              alt="Digital security and data protection abstract visualization"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* ส่วนของเนื้อหา */}
          <div className="order-1 lg:order-2 flex flex-col gap-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-thai">
              PDPA คืออะไร?
            </h2>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-thai">
              พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) คือกฎหมายระดับมาตรฐานสากลที่ออกมาเพื่อคุ้มครองสิทธิเกี่ยวกับข้อมูลส่วนบุคคล 
              เช่น การเก็บรวบรวม การใช้ หรือการเปิดเผยข้อมูลส่วนบุคคลให้เป็นไปตามระเบียบ 
              เพื่อป้องกันการนำข้อมูลไปใช้ในทางที่ผิดและสร้างความเชื่อมั่นให้แก่เจ้าของข้อมูล 
              โดยมีผลบังคับใช้เต็มรูปแบบเมื่อวันที่ 1 มิถุนายน 2565
            </p>

            <div className="grid gap-6">
              {features.map((item, index) => (
                <div key={index} className="flex gap-4 items-start group">
                  <div className="mt-1 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white font-thai">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-thai">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}