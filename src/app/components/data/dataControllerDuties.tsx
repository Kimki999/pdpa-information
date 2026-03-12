import { FileText, ShieldAlert, BellRing, ShieldCheck } from 'lucide-react';

export default function DataControllerDuties() {
  const duties = [
    {
      id: 1,
      icon: <FileText size={24} />,
      title: "แจ้งวัตถุประสงค์",
      description: "ต้องแจ้งรายละเอียดและวัตถุประสงค์ในการเก็บข้อมูลให้เจ้าของข้อมูลทราบก่อนหรือขณะเก็บ"
    },
    {
      id: 2,
      icon: <ShieldAlert size={24} />,
      title: "มาตรการรักษาความปลอดภัย",
      description: "จัดให้มีมาตรการรักษาความมั่นคงปลอดภัยที่เหมาะสม เพื่อป้องกันการสูญหายหรือเข้าถึงโดยมิชอบ"
    },
    {
      id: 3,
      icon: <BellRing size={24} />,
      title: "แจ้งเหตุละเมิด",
      description: "หากเกิดเหตุข้อมูลรั่วไหล ต้องแจ้งสำนักงาน (สคส.) ภายใน 72 ชั่วโมง"
    }
  ];

  return (
    <section id="duties" className="cursor-default px-6 lg:px-40 py-20 bg-white dark:bg-slate-900 font-thai">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* ฝั่งซ้าย: รายการหน้าที่ */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-8">
              หน้าที่ของผู้ควบคุมข้อมูล (Data Controller)
            </h2>
            <div className="space-y-6">
              {duties.map((duty) => (
                <div 
                  key={duty.id} 
                  className="flex gap-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 transition-colors"
                >
                  <div className="size-12 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-200 dark:shadow-none">
                    {duty.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">
                      {duty.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {duty.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ฝั่งขวา: การ์ดเน้นความรับผิดชอบ */}
          <div className="lg:w-1/2 w-full">
            <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
              <div className="bg-blue-600 p-10 md:p-14 flex flex-col items-center text-center text-white">
                <div className="mb-6 bg-white/20 p-4 rounded-full">
                  <ShieldCheck size={64} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6">ความรับผิดชอบร่วมกัน</h3>
                <p className="opacity-95 leading-relaxed text-lg">
                  องค์กรต้องมีบันทึกรายการกิจกรรมการประมวลผล <strong className="text-blue-100 font-roboto">(ROPA)</strong> 
                  และแต่งตั้งเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล <strong className="text-blue-100 font-roboto">(DPO)</strong> 
                  หากเข้าข่ายตามกฎหมายกำหนด
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}