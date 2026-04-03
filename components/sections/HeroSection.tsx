"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const SLIDES = [
  { src: "/hero-slide-1.jpg", alt: "Yokoso Sushi Rice" },
  { src: "/hero-slide-2.jpg", alt: "Lee Kum Kee Asian Sauces" },
  { src: "/hero-slide-3.jpg", alt: "Sriraja Panich Chilli Sauce" },
  { src: "/hero-slide-4.jpg", alt: "Freshos Maple Syrup" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 400);
  }, [animating]);

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length);
  }, [current, goTo]);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen min-h-[580px] flex items-center justify-center overflow-hidden">

      {/* Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            className="object-cover"
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: "linear-gradient(150deg,rgba(61,10,10,0.72) 0%,rgba(61,10,10,0.40) 45%,rgba(10,10,10,0.60) 100%)" }}
      />

      {/* Hero text */}
      <div className="relative z-20 text-center max-w-[860px] px-6 animate-fade-up">
      </div>

      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-[48px] h-[48px] rounded-full flex items-center justify-center cursor-pointer border-none transition-all duration-200 hover:scale-110"
        style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)", border: "1.5px solid rgba(255,255,255,0.3)" }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="20" height="20">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 -translate-y-1/2 z-30 w-[48px] h-[48px] rounded-full flex items-center justify-center cursor-pointer border-none transition-all duration-200 hover:scale-110"
        style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)", border: "1.5px solid rgba(255,255,255,0.3)" }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="20" height="20">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="cursor-pointer border-none p-0 transition-all duration-300"
            style={{
              width: i === current ? "28px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === current ? "#C9A84C" : "rgba(255,255,255,0.45)",
            }}
          />
        ))}
      </div>

      {/* Scroll down chevron */}
      <button
        onClick={() => document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 text-white/45 animate-bounce-slow cursor-pointer bg-transparent border-none p-2"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="30" height="30">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    </section>
  );
}
