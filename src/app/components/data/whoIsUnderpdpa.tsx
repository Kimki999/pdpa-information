import { User, Building2, Cpu } from 'lucide-react';

export default function WhoIsUnderPDPA() {
  const roles = [
    {
      id: 1,
      icon: <User size={36} />,
      title: "1. เจ้าของข้อมูล (Data Subject)",
      description: "บุคคลที่ข้อมูลนั้นระบุไปถึง ไม่ว่าจะเป็นลูกค้า พนักงาน หรือบุคคลทั่วไปที่ติดต่อสื่อสารกับองค์กร"
    },
    {
      id: 2,
      icon: <Building2 size={36} />,
      title: "2. ผู้ควบคุมข้อมูล (Data Controller)",
      description: "บุคคลหรือนิติบุคคลที่มีอำนาจหน้าที่ตัดสินใจเกี่ยวกับการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคล"
    },
    {
      id: 3,
      icon: <Cpu size={36} />,
      title: "3. ผู้ประมวลผลข้อมูล (Data Processor)",
      description: "บุคคลหรือนิติบุคคลที่ดำเนินการเกี่ยวกับการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคลตามคำสั่งหรือในนามของผู้ควบคุมข้อมูล"
    }
  ];

  return (
    <section id="who-is-under-pdpa" className="cursor-default px-6 lg:px-40 py-20 bg-white dark:bg-slate-900">
      <div className="max-w-[1280px] mx-auto">
        {/* Title */}
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white text-center mb-16 font-thai">
          ใครต้องอยู่ภายใต้ PDPA บ้าง?
        </h2>

        {/* Grid ของบทบาทต่างๆ */}
        <div className="grid gap-12 lg:grid-cols-3">
          {roles.map((role) => (
            <div 
              key={role.id} 
              className="flex flex-col gap-6 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-transparent hover:border-blue-200 dark:hover:border-blue-900/50 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="size-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-200 dark:shadow-none">
                {role.icon}
              </div>

              {/* Text Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-thai leading-tight">
                  {role.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 font-thai leading-relaxed">
                  {role.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}