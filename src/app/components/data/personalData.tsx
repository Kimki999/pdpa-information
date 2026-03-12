import { CircleUser, Fingerprint, Home, Mail, Wallet, Cookie, AlertTriangle } from 'lucide-react';

export default function PersonalData(){
    // ข้อมูลชุดหลัก (General Data)
  const dataTypes = [
    { icon: <CircleUser size={32} />, label: "ชื่อ-นามสกุล" },
    { icon: <Fingerprint size={32} />, label: "เลขบัตรประชาชน" },
    { icon: <Home size={32} />, label: "ที่อยู่ / เบอร์โทร" },
    { icon: <Mail size={32} />, label: "อีเมล" },
    { icon: <Wallet size={32} />, label: "ข้อมูลการเงิน" },
    { icon: <Cookie size={32} />, label: "IP Address / Cookies" },
  ];

  // ข้อมูลอ่อนไหว (Sensitive Data)
  const sensitiveTags = [
    "เชื้อชาติ", "ศาสนา", "รสนิยมทางเพศ", "ประวัติอาชญากรรม", "ข้อมูลสุขภาพ"
  ];

  return (
    <section id="personal-data-types" className="cursor-default px-6 lg:px-40 py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 font-thai">
            ข้อมูลส่วนบุคคลมีอะไรบ้าง?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-thai">
            ข้อมูลที่สามารถระบุตัวตนของบุคคลนั้นได้ทั้งทางตรงและทางอ้อม
          </p>
        </div>

        {/* Grid ของข้อมูลทั่วไป */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {dataTypes.map((item, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 text-center flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 dark:text-blue-400">
                {item.icon}
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 font-thai">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* ส่วน Sensitive Data */}
        <div className="mt-12 p-8 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-200 dark:border-blue-900/30">
          <h4 className="font-bold text-blue-700 dark:text-blue-400 mb-6 flex items-center gap-2 font-thai">
            <AlertTriangle size={20} />
            ข้อมูลส่วนบุคคลที่ละเอียดอ่อน (Sensitive Data)
          </h4>
          
          <div className="flex flex-wrap gap-3">
            {sensitiveTags.map((tag) => (
              <span 
                key={tag}
                className="bg-white dark:bg-slate-800 px-5 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 font-thai shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>

    
  );
}