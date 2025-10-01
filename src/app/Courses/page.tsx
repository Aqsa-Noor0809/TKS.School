import Image from "next/image";
import { courses } from "@/data/courses";

export default function Courses() {
  return (
    <main className="px-6 py-12 max-w-6xl mx-auto">
      {/* Banner */}
      <section className="relative w-full h-64 mb-16">
        <Image
          src="/courses.webp"
          alt="Courses Banner"
          fill
          className="object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-blue-950 bg-opacity-70 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Our Courses</h1>
        </div>
      </section>

      {/* Courses Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-gray-100 rounded-2xl shadow-md overflow-hidden hover:scale-105 hover:shadow-xl transition duration-300"
          >
            <Image
              src={course.image}
              alt={course.title}
              width={600}
              height={400}
              className="object-cover w-full h-48"
            />
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold text-blue-950 mb-3 underline decoration-blue-600">
                {course.title}
              </h3>
              <p className="text-gray-600">{course.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
