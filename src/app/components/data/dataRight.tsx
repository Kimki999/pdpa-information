import { UserSearch, Trash2, Ban, FileEdit } from 'lucide-react';

export default function DataRights() {
  // ข้อมูลสิทธิทั้ง 4 ประการ
  const rights = [
    {
      id: 1,
      icon: <UserSearch size={40} />,
      title: "สิทธิในการเข้าถึง",
      description: "ขอเข้าถึงและรับสำเนาข้อมูลส่วนบุคคลที่เกี่ยวกับตนเองจากผู้ควบคุมข้อมูล"
    },
    {
      id: 2,
      icon: <Trash2 size={40} />,
      title: "สิทธิในการลบทำลาย",
      description: "ขอให้ลบหรือทำลาย หรือทำให้ข้อมูลส่วนบุคคลกลายเป็นข้อมูลที่ไม่สามารถระบุตัวบุคคลได้"
    },
    {
      id: 3,
      icon: <Ban size={40} />,
      title: "สิทธิในการคัดค้าน",
      description: "คัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคลที่เกี่ยวกับตนเอง"
    },
    {
      id: 4,
      icon: <FileEdit size={40} />,
      title: "สิทธิในการแก้ไข",
      description: "ขอให้ดำเนินการแก้ไขข้อมูลให้ถูกต้อง เป็นปัจจุบัน สมบูรณ์ และไม่ก่อให้เกิดความเข้าใจผิด"
    }
  ];

  return (
    <section id="rights" className="cursor-default px-6 lg:px-40 py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-[1280px] mx-auto">
        
        {/* ส่วนหัวข้อ (Header) */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 font-thai">
            สิทธิของเจ้าของข้อมูลส่วนบุคคล
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-thai text-lg">
            กฎหมายให้อำนาจคุณในการจัดการข้อมูลของตนเองผ่านสิทธิต่างๆ ดังนี้
          </p>
        </div>

        {/* Grid ของการ์ดสิทธิ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rights.map((right) => (
            <div 
              key={right.id} 
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 group"
            >
              <div className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                {right.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-thai">
                {right.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-thai">
                {right.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}