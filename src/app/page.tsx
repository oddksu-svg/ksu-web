import Image from "next/image";

const mockupNews = [
  { id: 1, title: "การรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2570 รอบ Portfolio", date: "15 พฤศจิกายน 2569", image: "/news1.jpg" },
  { id: 2, title: "อธิการบดี ม.กาฬสินธุ์ ลงนามความร่วมมือ (MOU) พัฒนาชุมชนอย่างยั่งยืน", date: "2 พฤศจิกายน 2569", image: "/news2.jpg" },
  { id: 3, title: "ขอเชิญร่วมงานนิทรรศการวิชาการ 'นวัตกรรมเพื่อท้องถิ่น'", date: "25 ตุลาคม 2569", image: "/news3.jpg" }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body text-gray-800">
      {/* 3.1 Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 relative flex items-center justify-center">
              <Image src="/logo.png" alt="Kalasin University Logo" fill className="object-contain" />
            </div>
            <span className="font-heading font-bold text-xl text-ksu-navy hidden sm:block">
              มหาวิทยาลัยกาฬสินธุ์
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 font-heading font-medium text-ksu-navy">
            <a href="#" className="hover:text-ksu-primary transition-colors">หน้าแรก</a>
            <a href="#" className="hover:text-ksu-primary transition-colors">เกี่ยวกับมหาวิทยาลัย</a>
            <a href="#" className="hover:text-ksu-primary transition-colors">คณะ/หน่วยงาน</a>
            <a href="#" className="hover:text-ksu-primary transition-colors">การรับเข้าศึกษา</a>
            <a href="#" className="hover:text-ksu-primary transition-colors">งานวิจัย</a>
            <a href="#" className="hover:text-ksu-primary transition-colors">ติดต่อเรา</a>
          </nav>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="text-gray-600 hover:text-ksu-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-gray-600">
              <span className="text-ksu-primary cursor-pointer">TH</span>|<span className="cursor-pointer">EN</span>
            </div>
            {/* Mobile menu button */}
            <button className="md:hidden text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* 3.2 Hero Section */}
      <section className="relative w-full h-[500px] lg:h-[600px] flex items-center justify-center bg-ksu-navy">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/banner.jpg"
            alt="Kalasin University Campus"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ksu-navy/80 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="max-w-2xl text-white">
            <h1 className="font-heading text-4xl lg:text-6xl font-bold leading-tight mb-6">
              ความรู้สร้างคุณค่า<br />
              ภูมิปัญญาสร้างสังคม
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-ksu-primary hover:bg-blue-500 text-white font-heading font-medium text-lg px-8 py-3 rounded shadow-lg transition-all">
                สมัครเรียน TCAS
              </button>
              <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-heading font-medium text-lg px-8 py-3 rounded transition-all">
                หลักสูตร
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3.3 Main Content Area */}
      <main className="flex-grow bg-ksu-soft-bg py-16">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Column 1: ข่าวสาร (News) */}
            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-2xl font-bold text-ksu-navy border-b-2 border-ksu-primary pb-2 inline-block">ข่าวสาร</h2>
              <div className="space-y-4">
                {mockupNews.map((news) => (
                  <div key={news.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden flex cursor-pointer">
                    <div className="w-1/3 bg-gray-200 min-h-[100px] relative">
                      <Image src={news.image} alt={news.title} fill className="object-cover" />
                    </div>
                    <div className="w-2/3 p-4 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">{news.date}</p>
                        <h3 className="font-heading font-medium text-sm text-gray-800 line-clamp-2">{news.title}</h3>
                      </div>
                      <a href="#" className="text-ksu-primary text-xs mt-2 hover:underline">อ่านเพิ่มเติม &rarr;</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: การรับเข้าศึกษา (Admissions) */}
            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-2xl font-bold text-ksu-navy border-b-2 border-ksu-accent pb-2 inline-block">การรับเข้าศึกษา</h2>
              <div className="bg-white rounded-lg shadow-sm border-t-4 border-ksu-accent p-6 flex flex-col gap-4">
                <div className="p-4 bg-green-50 rounded border border-green-100 hover:border-ksu-accent transition-colors cursor-pointer group">
                  <h3 className="font-heading font-semibold text-ksu-accent group-hover:text-green-800">ระดับต่ำกว่าปริญญา</h3>
                  <p className="text-sm text-gray-600 mt-1">ประกาศนียบัตรวิชาชีพ (ปวช.) และ ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)</p>
                </div>
                <div className="p-4 bg-green-50 rounded border border-green-100 hover:border-ksu-accent transition-colors cursor-pointer group">
                  <h3 className="font-heading font-semibold text-ksu-accent group-hover:text-green-800">ระดับปริญญาตรี</h3>
                  <p className="text-sm text-gray-600 mt-1">ระบบ TCAS และรับตรงโควตาพิเศษ</p>
                </div>
                <div className="p-4 bg-green-50 rounded border border-green-100 hover:border-ksu-accent transition-colors cursor-pointer group">
                  <h3 className="font-heading font-semibold text-ksu-accent group-hover:text-green-800">ระดับบัณฑิตศึกษา</h3>
                  <p className="text-sm text-gray-600 mt-1">ปริญญาโท และ ปริญญาเอก</p>
                </div>
                <button className="mt-2 w-full bg-ksu-accent hover:bg-green-700 text-white font-heading font-medium py-3 rounded transition-colors">
                  เข้าสู่ระบบรับสมัคร
                </button>
              </div>
            </div>

            {/* Column 3: คณะที่เปิดสอน (Academic Programs) */}
            <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-1">
              <h2 className="font-heading text-2xl font-bold text-ksu-navy border-b-2 border-gray-300 pb-2 inline-block">คณะที่เปิดสอน</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {[
                  "คณะเทคโนโลยีการเกษตร",
                  "คณะบริหารศาสตร์",
                  "คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม",
                  "คณะวิทยาศาสตร์และเทคโนโลยีสุขภาพ",
                  "คณะศิลปศาสตร์",
                  "คณะศึกษาศาสตร์และนวัตกรรมการศึกษา"
                ].map((faculty, idx) => (
                  <div key={idx} className="bg-white p-4 rounded shadow-sm border border-gray-100 hover:border-ksu-primary hover:shadow-md transition-all cursor-pointer flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-ksu-primary shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7" /></svg>
                    </div>
                    <span className="font-heading text-sm font-medium text-gray-700">{faculty}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* 3.4 Footer */}
      <footer className="bg-[#002244] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center text-ksu-navy font-bold">
                KSU
              </div>
              <span className="font-heading font-bold text-xl">
                มหาวิทยาลัยกาฬสินธุ์
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              มหาวิทยาลัยกาฬสินธุ์ มุ่งมั่นในการสร้างบัณฑิตที่มีคุณภาพ<br/>
              ตอบสนองความต้องการของสังคมและประเทศชาติ
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 border-b border-gray-600 pb-2 inline-block">ติดต่อเรา</h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <strong className="text-white block mb-1">พื้นที่นามน:</strong>
                13 หมู่ 14 ถนนถีนานนท์ ตำบลสงเปลือย อำเภอนามน จังหวัดกาฬสินธุ์ 46230
              </div>
              <div>
                <strong className="text-white block mb-1">พื้นที่ในเมือง:</strong>
                62/1 ถนนเกษตรสมบูรณ์ ตำบลกาฬสินธุ์ อำเภอเมือง จังหวัดกาฬสินธุ์ 46000
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 border-b border-gray-600 pb-2 inline-block">ช่องทางการติดต่อ</h4>
            <ul className="space-y-2 text-sm text-gray-300 mb-6">
              <li>📞 043-811-128 (นามน), 043-811-665 (เมือง)</li>
              <li>✉️ saraban@ksu.ac.th</li>
              <li>🌐 https://th.ksu.ac.th/</li>
            </ul>
            <div className="flex gap-4">
              {/* Social Icons Placeholders */}
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 cursor-pointer text-xs font-bold">FB</div>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 cursor-pointer text-xs font-bold">YT</div>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 cursor-pointer text-xs font-bold">LN</div>
            </div>
          </div>

        </div>
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 mt-12 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
          &copy; 2026 Kalasin University. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}