export default function EducationPage() {
  return (
    <section className="w-full py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Gradient Header */}
        <div
          className="rounded-3xl p-10 text-center shadow-xl mb-14"
          style={{
            background: "linear-gradient(to right,  #008000, #66cc66)",
          }}
        >
          <h1 className="text-5xl font-extrabold text-black drop-shadow-lg">
            Education
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            My academic journey and achievements
          </p>
        </div>

        {/* TIMELINE */}
        <div className="space-y-10">
          
          <div className="bg-white rounded-3xl shadow-lg p-8 flex items-center gap-6">
            <img
              src="/ncf.jpg"
              alt="School Logo"
              className="w-20 h-20 rounded-2xl shadow"
            />

            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                Naga Collage Foundation.inc
              </h2>
              <p className="text-gray-600 font-semibold mt-1">
                Bachelor of Science in Information Technology
              </p>
              <p className="text-gray-500 text-sm">2024 – Present</p>
            </div>
          </div>

        
          <div className="bg-white rounded-3xl shadow-lg p-8 flex items-center gap-6">
            <img
              src="/BDBSHS.jpg"
              alt="High School Logo"
              className="w-20 h-20 rounded-2xl shadow"
            />

            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                Bonifacio D Borebor Sr High School
              </h2>
              <p className="text-gray-600 font-semibold mt-1">HUMSS Strand</p>
              <p className="text-gray-500 text-sm">2021 – 2023</p>
            </div>
          </div>

          
          <div className="bg-white rounded-3xl shadow-lg p-8 flex items-center gap-6">
            <img
              src="/NPHS.jpg"
              alt="Junior High Logo"
              className="w-20 h-20 rounded-2xl shadow"
            />

            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                Northern Peninsula High School
              </h2>
              <p className="text-gray-600 font-semibold mt-1">
                Grade 7 – Grade 10
              </p>
              <p className="text-gray-500 text-sm">2017 – 2021</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}