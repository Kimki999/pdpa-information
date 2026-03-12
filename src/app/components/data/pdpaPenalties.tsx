import { Gavel, Coins, Scale } from 'lucide-react';

export default function PdpaPenalties() {
  const penaltyCards = [
    {
      title: "โทษทางอาญา",
      description: "จำคุกสูงสุด 1 ปี และ/หรือ ปรับสูงสุด 1 ล้านบาท",
      icon: <Gavel size={40} />,
      iconBg: "bg-red-500/20",
      iconColor: "text-red-500",
      borderColor: "hover:border-red-500/50"
    },
    {
      title: "โทษทางแพ่ง",
      description: "จ่ายค่าสินไหมทดแทนตามจริง และค่าสินไหมเชิงลงโทษสูงสุด 2 เท่าของความเสียหาย",
      icon: <Coins size={40} />,
      iconBg: "bg-yellow-500/20",
      iconColor: "text-yellow-500",
      borderColor: "hover:border-yellow-500/50"
    },
    {
      title: "โทษทางปกครอง",
      description: "โทษปรับทางปกครองสูงสุด 5 ล้านบาท",
      icon: <Scale size={40} />,
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-500",
      borderColor: "hover:border-blue-600/50"
    }
  ];

  return (
    <section className="cursor-default px-6 lg:px-40 py-20 bg-slate-900 text-white font-thai" id="penalties">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">บทลงโทษ</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            หากมีการละเมิด PDPA จะมีโทษครอบคลุมทั้ง 3 ด้าน
          </p>
        </div>

        {/* Penalty Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {penaltyCards.map((card, index) => (
            <div 
              key={index} 
              className={`bg-slate-800 p-10 rounded-2xl border border-slate-700 ${card.borderColor} transition-all duration-300 flex flex-col gap-6 text-center group hover:-translate-y-2`}
            >
              <div className={`mx-auto size-20 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center transition-transform group-hover:scale-110`}>
                {card.icon}
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed min-h-[48px]">
                  {card.description}
                </p>
              </div>

              {/* ตกแต่งด้านล่างของการ์ด (Optional) */}
              <div className={`h-1 w-12 mx-auto rounded-full ${card.iconColor} opacity-50`} />
            </div>
          ))}
        </div>

        {/* คำเตือนเพิ่มเติม */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-xs font-roboto">
            * ข้อมูลนี้เป็นการสรุปเบื้องต้น บทลงโทษจริงขึ้นอยู่กับการพิจารณาของศาลและคณะกรรมการกำกับดูแล
          </p>
        </div>
      </div>
    </section>
  );
}