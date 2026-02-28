import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">

      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 lg:px-40 py-4 bg-white dark:bg-slate-900 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-3xl font-bold">
              shield_person
            </span>
            <h2 className="text-xl font-bold">PDPA Thailand</h2>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <a href="#">หน้าแรก</a>
            <a href="#what-is-pdpa">PDPA คืออะไร</a>
            <a href="#rights">สิทธิเจ้าของข้อมูล</a>
            <a href="#duties">หน้าที่ผู้ควบคุม</a>
            <a href="#implementation-steps">ขั้นตอนการปฏิบัติ</a>
            <a href="#penalties">บทลงโทษ</a>
          </nav>
        </div>

        <button className="hidden md:flex items-center justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold">
          ติดต่อเรา
        </button>
      </header>

      {/* HERO */}
      <section className="px-6 lg:px-40 py-20 bg-gradient-to-br from-white to-slate-100 dark:from-slate-900 dark:to-background-dark">
        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="flex flex-col gap-8">
            <div>
              <span className="text-primary font-bold uppercase text-sm tracking-widest">
                กฎหมายคุ้มครองข้อมูลส่วนบุคคล
              </span>

              <h1 className="text-4xl lg:text-6xl font-black leading-tight mt-4">
                พระราชบัญญัติคุ้มครอง
                <br />
                ข้อมูลส่วนบุคคล (PDPA)
              </h1>

              <p className="text-slate-600 dark:text-slate-400 text-lg mt-6 max-w-xl">
                ยกระดับมาตรฐานการคุ้มครองข้อมูลส่วนบุคคลของประเทศไทยให้เทียบเท่าระดับสากล
                สร้างความเชื่อมั่นในการใช้ข้อมูลและคุ้มครองสิทธิความเป็นส่วนตัวของทุกคน
              </p>
            </div>

            <div className="flex gap-4">
              <button className="rounded-lg h-12 px-6 bg-primary text-white font-bold">
                เริ่มต้นเรียนรู้
              </button>

              <button className="rounded-lg h-12 px-6 border-2 border-primary text-primary font-bold">
                ดาวน์โหลดคู่มือ
              </button>
            </div>
          </div>

          <div className="w-full aspect-[4/3] rounded-2xl bg-slate-200 shadow-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB1rYZKE77aDLSSJiwbVYnzv3lyiiooyNteofd8mEp2VTL5tXRYU5p-LUvDwEO6T6awkcrPAtThZcUI8Tq9lP0zj3D8zuXRFXlKf3RYybFAbKr8Qwfzx__-VNEvo8m46Sbj_mBqeN315Cgl4O6YgMGQjZK4oZdauFbpqKVUJBlCqdZlJAVLrciKzIRob7cCslgaULr6ipJbHQxzPj66K3d6iwq2uyZELmZWTXvjqgfFabVXJAeIEAWSJ4OVujXbDsh3n4fmT6pdSoQ')"
            }}
          />
        </div>
      </section>

      {/* WHAT IS PDPA */}
      <section id="what-is-pdpa" className="px-6 lg:px-40 py-20 bg-white dark:bg-slate-900">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            PDPA คืออะไร?
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) คือกฎหมายที่ออกมาเพื่อคุ้มครองสิทธิของเจ้าของข้อมูล
            ควบคุมการเก็บ ใช้ และเปิดเผยข้อมูลส่วนบุคคลให้เป็นไปตามหลักสากล
          </p>
        </div>
      </section>

      {/* RIGHTS */}
      <section id="rights" className="px-6 lg:px-40 py-20 bg-background-light dark:bg-background-dark">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            สิทธิของเจ้าของข้อมูลส่วนบุคคล
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "person_search",
                title: "สิทธิในการเข้าถึง",
                desc: "ขอเข้าถึงและรับสำเนาข้อมูลของตนเอง"
              },
              {
                icon: "delete_sweep",
                title: "สิทธิในการลบทำลาย",
                desc: "ขอให้ลบข้อมูลเมื่อไม่มีความจำเป็น"
              },
              {
                icon: "do_not_disturb_on",
                title: "สิทธิในการคัดค้าน",
                desc: "คัดค้านการใช้ข้อมูลบางประเภท"
              },
              {
                icon: "edit_note",
                title: "สิทธิในการแก้ไข",
                desc: "ขอแก้ไขข้อมูลให้ถูกต้อง"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800"
              >
                <span className="material-symbols-outlined text-4xl text-primary">
                  {item.icon}
                </span>
                <h3 className="text-lg font-bold mt-4">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-6 lg:px-40 py-12 text-sm text-slate-500">
        <div className="max-w-[1280px] mx-auto text-center">
          © 2024 PDPA Thailand Knowledge Center. All rights reserved.
        </div>
      </footer>

    </main>
  );
}
