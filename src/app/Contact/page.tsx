"use client";
import Image from "next/image";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", form);
    alert("Your message has been sent! ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main className="px-6 py-12 max-w-6xl mx-auto">
      {/* Banner */}
      <section className="relative w-full h-64 mb-16">
        <Image
          src="/contact.webp" 
          alt="Contact Banner"
          fill
          className="object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-blue-950 bg-opacity-70 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Contact Us</h1>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="bg-gray-100 rounded-2xl shadow-md p-8 hover:shadow-xl transition duration-300">
          <h2 className="text-2xl font-semibold text-blue-950 mb-6 underline decoration-blue-600">
            Get in Touch
          </h2>
          <p className="text-gray-700 mb-8">
            We’d love to hear from you! Reach out for any queries, admissions, or course details.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li><span className="font-semibold text-blue-800">📍 Address:</span> 123 School Road, Your City</li>
            <li><span className="font-semibold text-blue-800">📧 Email:</span> contact@tksschool.com</li>
            <li><span className="font-semibold text-blue-800">📞 Phone:</span> +92 300 1234567</li>
          </ul>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-100 rounded-2xl shadow-md p-8 hover:shadow-xl transition duration-300"
        >
          <h2 className="text-2xl font-semibold text-blue-950 mb-6 underline decoration-blue-600">
            Send a Message
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
