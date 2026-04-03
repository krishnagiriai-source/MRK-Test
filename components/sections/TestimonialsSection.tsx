"use client";
import { useState, useEffect } from "react";
import { TESTIMONIALS } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

export default function TestimonialsSection() {
  const [cur, setCur] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCur(c => (c + 1) % TESTIMONIALS.length);
        setAnimating(false);
      }, 300);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const goTo = (i: number) => {
    if (i === cur) return;
    setAnimating(true);
    setTimeout(() => { setCur(i); setAnimating(false); }, 300);
  };

  const t = TESTIMONIALS[cur];

  return (
    <section className="py-24 px-6" style={{ background: "#2D0808" }}>
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper className="text-center mb-14">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-mrk-gold mb-4">Testimonials</p>
          <h2 className="font-playfair text-[clamp(2rem,4.2vw,3.2rem)] font-black text-white leading-[1.15]">
            Trusted By India&apos;s Most<br />Iconic Hospitality Brands
          </h2>
        </RevealWrapper>

        <div className="max-w-[820px] mx-auto">
          {/* Card */}
          <div
            className="relative rounded-[24px] overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
              border: "1px solid rgba(201,168,76,0.25)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            {/* Gold accent top bar */}
            <div className="h-[3px] w-full" style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />

            <div
              className="px-10 pt-10 pb-12 transition-all duration-300"
              style={{ opacity: animating ? 0 : 1, transform: animating ? "translateY(8px)" : "translateY(0)" }}
            >
              {/* Large decorative quote mark */}
              <div
                className="font-playfair leading-none mb-6 select-none"
                style={{ fontSize: "5rem", color: "#C9A84C", opacity: 0.6, lineHeight: 1 }}
              >
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1.5 justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="#C9A84C" width="20" height="20">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Quote text — fully white, large, clear */}
              <blockquote className="text-center mb-8" style={{ fontFamily: "'Crimson Pro', serif" }}>
                <p
                  className="font-crimson leading-[1.85]"
                  style={{
                    fontSize: "clamp(1.1rem, 2vw, 1.3rem)",
                    color: "#FFFFFF",
                    fontStyle: "italic",
                    fontWeight: 400,
                    textShadow: "0 1px 2px rgba(0,0,0,0.3)",
                  }}
                >
                  {t.quote}
                </p>
              </blockquote>

              {/* Divider */}
              <div className="flex items-center gap-4 justify-center mb-6">
                <div className="h-px flex-1 max-w-[80px]" style={{ background: "rgba(201,168,76,0.3)" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-mrk-gold opacity-60" />
                <div className="h-px flex-1 max-w-[80px]" style={{ background: "rgba(201,168,76,0.3)" }} />
              </div>

              {/* Author */}
              <div className="text-center">
                <p className="font-bold text-white text-[1rem] mb-1">{t.author}</p>
                <p className="text-[0.82rem]" style={{ color: "#C9A84C", opacity: 0.8 }}>{t.role}</p>
              </div>
            </div>

            {/* Bottom gold glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }} />
          </div>

          {/* Dots */}
          <div className="flex gap-2.5 justify-center mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="cursor-pointer border-none p-0 transition-all duration-300"
                style={{
                  height: "8px",
                  width: i === cur ? "28px" : "8px",
                  borderRadius: "4px",
                  background: i === cur ? "#C9A84C" : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
