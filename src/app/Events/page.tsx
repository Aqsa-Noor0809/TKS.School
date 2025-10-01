import Image from "next/image";
import { events } from "@/data/events";

export default function Events() {
  return (
    <main className="px-6 py-12 max-w-6xl mx-auto">
      {/* Banner */}
      <section className="relative w-full h-64 mb-16">
        <Image
          src="/events.webp"
          alt="Events Banner"
          fill
          className="object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-blue-950 bg-opacity-70 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Our Events</h1>
        </div>
      </section>

      {/* Events Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-gray-100 rounded-2xl shadow-md overflow-hidden hover:scale-105 hover:shadow-xl transition duration-300"
          >
            <Image
              src={event.image}
              alt={event.title}
              width={600}
              height={400}
              className="object-cover w-full h-48"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-blue-950 mb-2 underline decoration-blue-600">
                {event.title}
              </h3>
              <p className="text-gray-600 mb-2">{event.description}</p>
              <p className="text-sm text-blue-800 font-medium">{event.date}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
