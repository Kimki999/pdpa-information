import { CheckCircle2, ShieldCheck } from 'lucide-react';

export default function UsableData() {
  const conditions = [
    { text: "ได้รับความยินยอม (Consent) จากเจ้าของข้อมูลอย่างชัดเจน" },
    { text: "เป็นการทำตามสัญญา (Contract) เช่น การส่งสินค้าตามที่สั่งซื้อ" },
    { text: "เป็นการปฏิบัติตามกฎหมาย (Legal Obligation)" }
  ];

  return (
    <section id="usable-data" className="cursor-default px-6 lg:px-40 py-20 bg-white dark:bg-slate-900 font-thai" >
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* ฝั่งข้อความและลิสต์ */}
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
            ข้อมูลส่วนตัวที่ใช้ได้
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            PDPA ไม่ได้ห้ามใช้ข้อมูล แต่เน้นให้ใช้อย่างเหมาะสม โดยสามารถใช้ได้ภายใต้เงื่อนไขดังนี้:
          </p>
          <ul className="space-y-4">
            {conditions.map((item, index) => (
              <li key={index} className="flex gap-3 items-start">
                <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={20} />
                <span className="text-slate-700 dark:text-slate-300">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ฝั่งการ์ดเน้นหัวใจสำคัญ */}
        <div className="bg-blue-600 rounded-3xl p-10 md:p-12 text-white shadow-xl shadow-blue-200 dark:shadow-none transition-transform hover:scale-[1.02]">
          <ShieldCheck size={64} className="mb-6 opacity-90" strokeWidth={1.5} />
          <h3 className="text-2xl font-bold mb-4">หัวใจสำคัญ</h3>
          <p className="opacity-90 text-lg leading-relaxed">
            การเก็บข้อมูลต้องทำเท่าที่จำเป็น และแจ้งวัตถุประสงค์ให้เจ้าของข้อมูลทราบเสมอ
          </p>
        </div>

      </div>
    </section>
  );
}