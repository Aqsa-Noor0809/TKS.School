"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-950">T. K. S. S.</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-medium text-blue-950">
          <li><Link href="/" className=" hover:text-blue-700">Home</Link></li>
          <li><Link href="/About" className="hover:text-blue-700">About Us</Link></li>
          <li><Link href="/Courses" className="hover:text-blue-700">Courses</Link></li>
          <li><Link href="/Events" className="hover:text-blue-700">Events</Link></li>
          <li><Link href="/Contact" className="hover:text-blue-700">Contact Us</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden border px-3 py-1 rounded text-blue-950 hover:bg-blue-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 text-white px-6 py-4 space-y-3 shadow-md">
          <Link href="/Home" className="block hover:text-gray-200">Home</Link>
          <Link href="/About" className="block hover:text-gray-200">About Us</Link>
          <Link href="/Courses" className="block hover:text-gray-200">Courses</Link>
          <Link href="/Events" className="block hover:text-gray-200">Events</Link>
          <Link href="/Contact" className="block hover:text-gray-200">Contact Us</Link>
        </div>
      )}
    </header>
  );
}
