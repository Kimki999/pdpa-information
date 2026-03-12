import NavBar from "../components/navigateBar"
import Footer from "../components/footer"

export default function SourcesPage() {
  return (
    <>
      <NavBar></NavBar>

      <main className="min-h-screen px-6 lg:px-40 py-20 bg-gray-50">
        <h1 className="text-3xl font-bold mb-8 text-blue-600">
          แหล่งที่มาข้อมูล
        </h1>

        <div className="space-y-6 text-slate-700">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="font-semibold mb-2">
              สรุป PDPA คืออะไร ฉบับเข้าใจง่าย พร้อมแนะแนว
            </h2>
            <p>
              https://pdpa.pro/blogs/in-summary-what-is-pdpa
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="font-semibold mb-2">
              PDPA คืออะไร เกี่ยวข้องอะไรกับชีวิตเรา
            </h2>
            <p>
              https://www.mtl-insure.com/article/pdpa-คืออะไร/
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="font-semibold mb-2">
              PDPA กับ "6 ข้อยกเว้น" ข้อมูลส่วนบุคคลแบบไหน ใช้ได้ทันที ไม่ต้องขอความยินยอม
            </h2>
            <p>
              https://www.thaipbs.or.th/now/infographic/474
            </p>
          </div>



        </div>
      </main>
    
      <Footer></Footer>
    </>
  )
}