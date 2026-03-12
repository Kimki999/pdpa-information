import { XCircle } from 'lucide-react';

export default function Misconceptions() {
  const misconceptions = [
    {
      q: "ถ่ายรูปติดคนอื่น ผิดกฎหมาย?",
      a: "ถ้าถ่ายเพื่อการส่วนตัว ไม่ได้นำไปแสวงหากำไรหรือทำให้เขาเสียหาย ไม่ถือว่าผิดกฎหมาย"
    },
    {
      q: "กล้องวงจรปิดติดไม่ได้?",
      a: "สามารถติดตั้งได้เพื่อความปลอดภัย แต่ควรติดป้ายแจ้งเตือนให้ชัดเจน"
    },
    {
      q: "ข้อมูลสาธารณะ ไม่ต้องขออนุญาต?",
      a: "แม้จะเป็นข้อมูลสาธารณะ หากนำมาประมวลผลเพื่อวัตถุประสงค์อื่นที่เข้าข่าย PDPA ยังต้องมีฐานทางกฎหมายรองรับ"
    },
    {
      q: "PDPA ห้ามเก็บข้อมูลเลย?",
      a: "กฎหมายไม่ได้ห้ามเก็บ แต่ต้องเก็บเท่าที่จำเป็น และมีฐานการประมวลผลที่ถูกต้อง"
    }
  ];

  return (
    <section className="cursor-default px-6 lg:px-40 py-20 bg-slate-50 dark:bg-slate-800/20 font-thai" id="misconceptions">
      <div className="max-w-[1280px] mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            ข้อมูลที่คนมักเข้าใจผิด
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            ทำความเข้าใจใหม่เกี่ยวกับสิ่งที่ PDPA คุ้มครอง
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {misconceptions.map((item, index) => (
            <div 
              key={index} 
              className="flex gap-6 p-6 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-red-100 dark:hover:border-red-900/30 transition-colors"
            >
              <div className="text-red-500 shrink-0">
                <XCircle size={32} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                  {item.q}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}