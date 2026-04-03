"use client";
import { useEffect, useRef, useState } from "react";

const milestones = [
  { year: "1997", event: "MRK Foods founded by Mr. Dhiraj Dama in Mumbai. First office in Bhandup West." },
  { year: "2000", event: "Secured first major partnership with Taj Hotels group. Lee Kum Kee distribution rights acquired." },
  { year: "2005", event: "Expanded to Delhi. Crossed ₹25 Crore annual revenue. Team strength reached 50+." },
  { year: "2010", event: "Added Kolkata and Hyderabad offices. Portfolio expanded to 200+ brands across 15 countries." },
  { year: "2015", event: "Launched School for European Pastry (SEP) — sister company for professional culinary education." },
  { year: "2018", event: "Opened Chennai and Bengaluru offices. Revenue crossed ₹100 Crore milestone." },
  { year: "2022", event: "Pune office opened. Portfolio reached 400+ brands. Pan-India presence with 8 offices." },
  { year: "2024", event: "Revenue reaches ₹228 Crore. 213+ team members. 500+ international brands. India's undisputed #1." },
];

export default function MilestonesTimeline() {
  const [revealed, setRevealed] = useState<boolean[]>(Array(milestones.length).fill(false));
  const [lineCount, setLineCount] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealed(prev => {
              const next = [...prev];
              next[i] = true;
              return next;
            });
            setLineCount(prev => Math.max(prev, i + 1));
            obs.disconnect();
          }
        },
        { threshold: 0.25, rootMargin: "0px 0px -40px 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <section id="journey" className="py-24 px-6 scroll-mt-20" style={{ background: "#F8F5F0" }}>
      <div className="max-w-[660px] mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <p style={{ fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "#4A7C2F", marginBottom: "12px" }}>
            Our History
          </p>
          <h2 className="font-playfair" style={{ fontSize: "clamp(2rem,4vw,2.5rem)", fontWeight: 900, color: "#3D0A0A", lineHeight: 1.15 }}>
            27 Years of Milestones
          </h2>
          <div style={{ width: "40px", height: "1.5px", background: "#C9A84C", margin: "20px auto 0" }} />
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Static background track */}
          <div style={{
            position: "absolute",
            left: "19px",
            top: "20px",
            bottom: "20px",
            width: "1px",
            background: "rgba(201,168,76,0.12)",
          }} />

          {/* Animated fill line — grows with each revealed milestone */}
          <div style={{
            position: "absolute",
            left: "19px",
            top: "20px",
            width: "1px",
            transition: "height 0.9s cubic-bezier(0.4,0,0.2,1)",
            height: lineCount === 0 ? "0px"
              : lineCount >= milestones.length
              ? "calc(100% - 40px)"
              : (() => {
                  const el = itemRefs.current[lineCount - 1];
                  if (!el) return "0px";
                  const sectionEl = el.closest("section");
                  if (!sectionEl) return "0px";
                  const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
                  const dotTop = el.getBoundingClientRect().top + window.scrollY + 20;
                  return `${dotTop - sectionTop - 20}px`;
                })(),
            background: "linear-gradient(to bottom, #C9A84C 0%, rgba(201,168,76,0.4) 100%)",
          }} />

          {/* Milestones */}
          {milestones.map((m, i) => (
            <div
              key={i}
              ref={el => { itemRefs.current[i] = el; }}
              style={{
                display: "flex",
                gap: "28px",
                marginBottom: i < milestones.length - 1 ? "44px" : "0",
                opacity: revealed[i] ? 1 : 0,
                transform: revealed[i] ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.8s ease, transform 0.8s ease`,
              }}
            >
              {/* Dot */}
              <div style={{ flexShrink: 0, paddingTop: "2px" }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "11px",
                  background: "linear-gradient(135deg, #3D0A0A 0%, #6B1515 100%)",
                  border: "1.5px solid #C9A84C",
                  color: "#C9A84C",
                  letterSpacing: "0.04em",
                  boxShadow: "0 2px 12px rgba(61,10,10,0.20)",
                  position: "relative",
                  zIndex: 2,
                }}>
                  {m.year.slice(2)}
                </div>
              </div>

              {/* Card */}
              <div style={{
                flex: 1,
                background: "#ffffff",
                borderRadius: "16px",
                padding: "22px 28px",
                borderLeft: "2px solid #C9A84C",
                boxShadow: "0 2px 20px rgba(61,10,10,0.06)",
              }}>
                <p style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "11.5px",
                  letterSpacing: "0.13em",
                  textTransform: "uppercase",
                  color: "#C9A84C",
                  marginBottom: "8px",
                }}>
                  {m.year}
                </p>
                <p style={{
                  fontSize: "0.875rem",
                  lineHeight: "1.8",
                  color: "#444",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  {m.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
