"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hobbies() {
  const slides = [
    {
      image: "/dancing.jpg",
      alt: "Dancing",
      text:
        "One of my hobbies is dancing. I have loved dancing since I was a kid. I joined many dance competitions before, and sometimes we won and sometimes we lost. Dancing helps me become more confident and flexible, and it is something I truly enjoy.",
    },
    {
      image: "/game.png",
      alt: "Gaming",
      text:
        "Playing games is also my hobby. I really love to play games since I was a kid. I enjoy playing because it helps me to think critically. I love to play games with my cousins or friends and we can play together.",
    },
    {
      image: "/model.jpg",
      alt: "Modeling",
      text:
        "Back when I was a kid, I always wanted to be the subject of a picture. I have dreamed to be a model someday. I have joined different pageantry since grade school to senior high. Sometimes I lose, but most of the time I win.",
    },
    {
      image: "/drawing.jpg",
      alt: "Portrait",
      text:
        "Doing portrait is my main hobby. I started to make portraits when I was in grade school. I was inspired by my Dad because he is an artist too. I learned on my own and have joined different art contests and seminars.",
    },
  ];

  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  // Optional: keyboard support
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-green-800 text-white">
      <header className="w-full h-20 bg-purple-800 flex items-center px-6 lg:px-12">
        <Link href="/" className="inline-block">
          <span className="px-4 py-2 bg-purple-700 text-white rounded-full border border-white hover:bg-white hover:text-black transition-colors shadow-md text-sm lg:text-base">
            Back to Home
          </span>
        </Link>
      </header>

      <main className="max-w-7xl mx-auto pt-8 px-6 lg:px-20 py-12">
        <h1 className="text-7xl lg:text-8xl font-extrabold text-gray-300 uppercase tracking-wide select-none">
          Hobbies
        </h1>
        <p className="mt-4 text-gray-200">Here are my hobbies</p>

        <section className="mt-10">
          <div className="relative bg-gray-900/60 rounded-2xl p-8 lg:p-12 shadow-lg">
            {/* Left arrow */}
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gray-300 text-black flex items-center justify-center shadow-md"
            >
              ◀
            </button>

            {/* Right arrow */}
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gray-300 text-black flex items-center justify-center shadow-md"
            >
              ▶
            </button>

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {slides.map((s, i) => (
                  <div key={i} className="min-w-full flex items-center justify-center gap-10 px-6">
                    <div className="w-80 h-80 rounded-xl overflow-hidden bg-white flex-shrink-0 shadow-inner">
                      <Image src={s.image} alt={s.alt} width={480} height={480} className="object-cover w-full h-full rounded-xl" />
                    </div>

                    <div className="w-80 lg:w-96 bg-gray-300/70 text-black p-6 rounded-xl">
                      <p className="leading-relaxed text-sm">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
