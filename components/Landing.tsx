import React from 'react';
import Image from 'next/image';
import { FaTwitter, FaInstagram, FaFacebookF } from 'react-icons/fa';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between p-8 md:p-16 overflow-hidden">
      {/* Background Image */}
      <Image
        src="/background.jpg"
        alt="Background"
        fill
        className="object-cover z-0"
        priority
        unoptimized
      />
      
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 z-10 bg-gradient-to-r from-black/40 to-transparent"
        style={{ backgroundColor: 'rgba(74, 85, 104, 0.3)' }} // Fallback overlay
      />

      {/* Content Wrapper */}
      <div className="relative z-20 flex flex-col h-full max-w-4xl">
        
        {/* Header / Logo */}
        <header className="mb-12">
          <h1 className="font-handwritten text-4xl text-white opacity-90 lowercase tracking-tight">
            zinzo phan
          </h1>
        </header>

        {/* Hero Section */}
        <section className="flex-grow flex flex-col justify-center">
          <h2 className="font-handwritten text-7xl md:text-9xl text-white uppercase leading-none mb-6">
            Coming April 2026
          </h2>
          
          <p className="text-white text-sm md:text-base max-w-lg mb-10 leading-relaxed font-mono opacity-90">
            My Travel Blog is almost ready. Be one of the first to experience it by 
            entering your email below. I'll notify you as soon as it's live. Let's do this!
          </p>

          {/* Subscription Form */}
          <form className="space-y-4 w-full max-w-lg">
            <input 
              type="text" 
              placeholder="Enter Your First and Last Name" 
              className="w-full px-4 py-3 rounded-md bg-white text-gray-800 placeholder-gray-400 focus:outline-none font-sans"
            />
            
            <div className="flex flex-col md:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter Your Email Address" 
                className="flex-grow px-4 py-3 rounded-md bg-white text-gray-800 placeholder-gray-400 focus:outline-none font-sans"
              />
              <button 
                type="submit" 
                className="bg-[#f39c12] hover:bg-[#e67e22] text-white font-sans py-3 px-8 rounded-md transition-colors uppercase text-sm tracking-wider whitespace-nowrap"
              >
                Sign Me Up!
              </button>
            </div>
          </form>

          {/* Social Icons */}
          <div className="flex gap-4 mt-10">
            <a href="#" className="text-white hover:opacity-70 transition-opacity text-2xl">
              <FaTwitter />
            </a>
            <a href="#" className="text-white hover:opacity-70 transition-opacity text-2xl">
              <FaInstagram />
            </a>
            <a href="#" className="text-white hover:opacity-70 transition-opacity text-2xl">
              <FaFacebookF />
            </a>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-auto pt-10">
        <p className="text-white text-xs opacity-60 font-sans">
          © 2023 Alexa Peterson. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}