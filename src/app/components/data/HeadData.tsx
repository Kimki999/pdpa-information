


export default function HeadData(){


    return (
        <>
            {/* HERO */}
            <section id="head-data" className="cursor-default px-6 lg:px-40 py-20 bg-gradient-to-br from-white to-slate-100 dark:from-slate-900 dark:to-background-dark">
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

                    
                </div>

                <div className="w-full aspect-[4/3] rounded-2xl bg-slate-200 shadow-2xl bg-cover bg-center"
                    style={{
                    backgroundImage:
                        "url('https://cdn.pixabay.com/photo/2018/04/03/05/34/online-3286009_1280.jpg')"
                    }}
                />
                </div>
            </section>
        </>
    )
}