'use client'; // Required for interactivity in Next.js App Router

import { useState } from 'react';
import { Database, Settings, ShieldAlert, Share2, Landmark, ChevronDown } from 'lucide-react';

export default function ImplementationSteps() {
  // Track which step is open. Null means all are closed.
  const [openStep, setOpenStep] = useState<number | null>(null);

  const toggleStep = (id: number) => {
    setOpenStep(openStep === id ? null : id);
  };

  const steps = [
    {
      id: 1,
      icon: <Database size={24} />,
      title: "STEP 1: การเก็บรวบรวมข้อมูลส่วนบุคคล (Data Collection)",
      items: [
        { label: "1.1 จัดทำ Privacy Policy", desc: "แจ้งเจ้าของข้อมูลผ่านเว็บ/แอป/โซเชียลมีเดีย เกี่ยวกับสิ่งที่เก็บ วัตถุประสงค์ และสิทธิ์การถอนความยินยอม" },
        { label: "1.2 การจัดการ Cookie & Third-party", desc: "แจ้งขอความยินยอมผ่าน Cookie Consent Banner และระบุวัตถุประสงค์ใน Privacy Policy" },
        { label: "1.3 การเก็บข้อมูลพนักงาน", desc: "จัดทำ HR Privacy Policy เพื่อแจ้งวัตถุประสงค์แก่พนักงาน" }
      ]
    },
    {
      id: 2,
      icon: <Settings size={24} />,
      title: "STEP 2: การประมวลผลและบันทึกรายการ (Data Processing & ROPA)",
      items: [
        { label: "2.1 จัดทำบันทึก ROPA", desc: "บันทึกรายการกิจกรรมการประมวลผลข้อมูลทั้งหมด เพื่อให้สามารถตรวจสอบได้ตามที่กฎหมายกำหนด" },
        { label: "2.2 กำหนดมาตรฐาน SOP", desc: "สร้างคู่มือขั้นตอนการปฏิบัติงาน (Standard Operating Procedure) สำหรับการจัดการข้อมูลในแต่ละฝ่าย" }
      ]
    },
    {
      id: 3,
      icon: <ShieldAlert size={24} />,
      title: "STEP 3: มาตรการด้านความปลอดภัย (Security Measures)",
      items: [
        { label: "3.1 มาตรฐานขั้นต่ำ", desc: "ครอบคลุม Confidentiality, Integrity, Availability และมาตรการด้าน Administrative, Technical, Physical Safeguards" },
        { label: "3.2 นโยบายการเก็บและทำลาย", desc: "กำหนดระยะเวลาการเก็บรักษาและการทำลายข้อมูล (Data Retention) ที่ชัดเจน" },
        { label: "3.3 ระบบแจ้งเตือนเหตุละเมิด", desc: "จัดทำระบบและขั้นตอนการแจ้งเตือนเมื่อเกิดเหตุข้อมูลรั่วไหล (Breach Notification Protocol)" }
      ]
    },
    {
      id: 4,
      icon: <Share2 size={24} />,
      title: "STEP 4: การส่งหรือเปิดเผยข้อมูลส่วนบุคคล (Data Disclosure)",
      items: [
        { label: "4.1 สัญญา DPA", desc: "ทำสัญญาประมวลผลข้อมูล (Data Processing Agreement) กับผู้ให้บริการภายนอก" },
        { label: "4.2 การโอนข้อมูลต่างประเทศ", desc: "ต้องมีสัญญาคุ้มครองตามมาตรฐาน PDPA กรณีโอนข้อมูลไปต่างประเทศ" },
        { label: "4.3 กระบวนการรับคำร้อง", desc: "มีช่องทางรับคำร้องจากเจ้าของข้อมูล (DSR) ที่ง่าย เช่น ผ่านฟอร์ม แชท หรืออีเมล" }
      ]
    },
    {
      id: 5,
      icon: <Landmark size={24} />,
      title: "STEP 5: การกำกับดูแล (Governance)",
      items: [
        { label: "การกำกับดูแลโดย สคส.", desc: "สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) เป็นผู้กำกับดูแลให้ทุกองค์กรที่ขายสินค้า/บริการในไทยปฏิบัติตามกฎหมายอย่างเคร่งครัด" }
      ]
    }
  ];

  return (
    <section className="px-6 lg:px-40 py-20 bg-white dark:bg-slate-900 font-thai" id="implementation-steps">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 cursor-default">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            ขั้นตอนการทำตาม PDPA
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            คลิกที่แต่ละขั้นตอนเพื่อดูรายละเอียดการปฏิบัติ
          </p>
        </div>

        {/* Steps List */}
        <div className="grid gap-4">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openStep === step.id 
                ? 'border-blue-500 shadow-lg bg-blue-50/30 dark:bg-blue-900/10' 
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              {/* Trigger Button */}
              <button 
                onClick={() => toggleStep(step.id)}
                className="cursor-default w-full flex items-center gap-6 p-6 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors hover:cursor-pointer"
              >
                <div className="flex-shrink-0">
                  <div className={`size-12 rounded-xl flex items-center justify-center font-bold font-roboto transition-colors ${
                    openStep === step.id ? 'bg-blue-600 text-white' : 'bg-blue-600/10 text-blue-600'
                  }`}>
                    {step.id}
                  </div>
                </div>
                
                <div className="flex flex-grow items-center gap-3">
                  <span className={openStep === step.id ? 'text-blue-600' : 'text-slate-400'}>
                    {step.icon}
                  </span>
                  <h3 className={`text-lg font-bold transition-colors ${
                    openStep === step.id ? 'text-blue-700 dark:text-blue-400' : 'text-slate-900 dark:text-white'
                  }`}>
                    {step.title}
                  </h3>
                </div>

                <ChevronDown className={`text-slate-400 transition-transform duration-300 ${
                  openStep === step.id ? 'rotate-180' : ''
                }`} />
              </button>

              {/* Expandable Content Area */}
              <div className={`grid transition-all duration-300 ease-in-out ${
                openStep === step.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}>
                <div className="overflow-hidden">
                  <div className="p-8 pt-0 ml-16">
                    <div className={`grid gap-8 ${step.items.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                      {step.items.map((item, idx) => (
                        <div key={idx} className="space-y-2 border-l-2 border-blue-200 dark:border-blue-800 pl-4">
                          <p className="font-bold text-sm text-blue-600">{item.label}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}