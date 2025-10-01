import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="px-6 py-12 max-w-6xl mx-auto">
      {/* Banner */}
      <section className="relative w-full h-64 mb-16">
        <Image
          src="/aboutus.webp" 
          alt="School Banner"
          fill
          className="object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-blue-950 bg-opacity-70 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            About Our School
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className="mb-16 text-center">
        <h2 className="text-3xl font-bold text-blue-950 mb-6 relative inline-block">
          Our Aim
          <span className="absolute left-0 bottom-0 w-full h-1 bg-blue-800 rounded"></span>
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
          Our mission is to make students <span className="font-semibold text-blue-800">self-taught learners</span>. 
          We focus on building a strong foundation so they can learn and understand 
          anything independently without relying on others.
        </p>
      </section>

      {/* Facilities */}
      <section className="mb-16 text-center">
        <h2 className="text-3xl font-bold text-blue-950 mb-6 relative inline-block">
          Facilities for Girls
          <span className="absolute left-0 bottom-0 w-full h-1 bg-blue-800 rounded"></span>
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
          We provide <span className="font-semibold text-blue-800">special facilities for girls</span>, ensuring their nourishment 
          and growth in line with modern society and values. Our programs are designed 
          to empower them to achieve academic excellence and personal development.
        </p>
      </section>

      {/* Courses */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-blue-950 mb-10 text-center relative inline-block">
          Courses We Offer
          <span className="absolute left-0 bottom-0 w-full h-1 bg-blue-800 rounded"></span>
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Pre-cadet */}
          <div className="bg-white shadow-md rounded-2xl p-8 border-t-4 border-blue-800 hover:scale-105 hover:shadow-xl transition duration-300 text-center">
            <h3 className="text-2xl font-semibold text-blue-950 mb-4 underline decoration-blue-800">
              Pre-Cadet Courses 🎓
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Preparing students with discipline, knowledge, and skills to excel in 
              academic and professional challenges.
            </p>
          </div>

          {/* Languages */}
          <div className="bg-white shadow-md rounded-2xl p-8 border-t-4 border-blue-800 hover:scale-105 hover:shadow-xl transition duration-300 text-center">
            <div className="flex items-center justify-center space-x-2">
            <h3 className="text-2xl font-semibold text-blue-950 mb-4 underline decoration-blue-800">
              Language Programs 
            </h3>
            <h3 className=" font-semibold mb-3">🌍</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We offer <span className="font-medium text-blue-800">Korean, German, Arabic</span>, 
              and other global languages to help students who aim to study abroad 
              or broaden their opportunities.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
