import Image from "next/image";
import Link from "next/link";
import { courses } from "@/data/courses";
import { events } from "@/data/events";

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] mb-16">
        <Image
          src="/school.webp"
          alt="School Banner"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-blue-950 bg-opacity-70 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            The Knowledge School System
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-6">
            Empowering students to become <span className="font-semibold">self-taught learners</span> with strong foundations, global language skills, and discipline for life.
          </p>
          <Link
            href="/About"
            className="bg-white text-blue-950 px-6 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition"
          >
            Learn More About Us
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section className="max-w-6xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-center text-blue-950 mb-8 underline decoration-blue-600">
          About Us
        </h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto mb-6">
          We aim to make students independent learners who can thrive without
          external help. Our school nurtures especially young girls, offering
          modern facilities, discipline, and global language programs to prepare
          them for today’s world.
        </p>
        <div className="text-center">
          <Link
            href="/About"
            className="text-blue-600 font-medium hover:underline"
          >
            Read More →
          </Link>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="max-w-6xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-center text-blue-950 mb-12 underline decoration-blue-600">
          Our Courses
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {courses.slice(0, 2).map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 hover:shadow-xl transition duration-300"
            >
              <Image
                src={course.image}
                alt={course.title}
                width={600}
                height={400}
                className="object-cover w-full h-48"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-950 mb-2 underline decoration-blue-600">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm font-semibold">{course.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/Courses"
            className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition"
          >
            View All Courses
          </Link>
        </div>
      </section>

      {/* Events Preview */}
      <section className="max-w-6xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-center text-blue-950 mb-12 underline decoration-blue-600">
          Latest Events
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {events.slice(0, 2).map((event) => (
            <div
              key={event.id}
              className="bg-gray-50 rounded-2xl shadow-md overflow-hidden hover:scale-105 hover:shadow-xl transition duration-300"
            >
              <Image
                src={event.image}
                alt={event.title}
                width={600}
                height={400}
                className="object-cover w-full h-48"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-blue-950 mb-2 underline decoration-blue-600">
                  {event.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  {event.description}
                </p>
                <p className="text-sm text-blue-800 font-medium">{event.date}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/Events"
            className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition"
          >
            View All Events
          </Link>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="bg-blue-950 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-200">
          Have questions about admissions, facilities, or programs? We’re here
          to help you. Reach out today and let’s shape your child’s future.
        </p>
        <Link
          href="/Contact"
          className="bg-white text-blue-950 px-6 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}
