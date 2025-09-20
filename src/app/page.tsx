"use client";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      {/* Navbar */}
      <header className="p-4 bg-blue-600 text-white flex gap-6 justify-center sticky top-0">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </header>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold mb-4">🏠 Welcome to Home</h1>
        <img src="/via.jpg" alt="Home" className="rounded-lg shadow-md w-80" />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className="text-4xl font-bold mb-4">ℹ️ About Us</h1>
        <img src="/nic.jpg" alt="About" className="rounded-lg shadow-md w-80 mb-4" />
        <p className="max-w-xl text-center text-gray-700">
          We are a passionate team dedicated to building modern and user-friendly web apps.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold mb-4">📩 Contact Us</h1>
        <img src="/abc.jpg" alt="Contact" className="rounded-lg shadow-md w-80 mb-4" />
        <form className="bg-white p-6 rounded-lg shadow space-y-4 w-80">
          <input type="text" placeholder="Your Name" className="w-full border rounded p-2" />
          <input type="email" placeholder="Your Email" className="w-full border rounded p-2" />
          <textarea placeholder="Your Message" className="w-full border rounded p-2" rows={4} />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
