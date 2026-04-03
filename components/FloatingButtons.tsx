"use client";
import { useState, useEffect } from "react";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setShowTop(pct > 30);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-7 right-5 flex flex-col gap-3 z-[990] items-center">
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-[0_4px_18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-110 cursor-pointer text-white"
          style={{ background: "var(--mrk-maroon)" }} title="Back to Top">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="20" height="20">
            <polyline points="6 15 12 9 18 15" />
          </svg>
        </button>
      )}
      <a href="tel:18008893701"
        className="w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-[0_4px_18px_rgba(0,0,0,0.25)] hover:scale-110 transition-all duration-300"
        style={{ background: "var(--mrk-green)" }} title="Call 1800-889-3701">
        <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.43 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.92a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>
      <a href="https://wa.me/912225943580?text=Hello%20MRK%20Foods!" target="_blank" rel="noopener noreferrer"
        className="w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-[0_4px_18px_rgba(0,0,0,0.25)] hover:scale-110 transition-all duration-300 relative"
        style={{ background: "#25D366" }} title="WhatsApp">
        <span className="absolute inset-[-4px] rounded-full border-2 border-[rgba(37,211,102,0.35)] animate-ping-slow" />
        <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.115.547 4.103 1.508 5.836L0 24l6.352-1.484A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.873 0-3.637-.479-5.172-1.322L2 22l1.35-4.707A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </a>
    </div>
  );
}
