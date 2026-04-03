"use client";
import { useState, useEffect } from "react";

export default function AnnouncementBar() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (localStorage.getItem("mrk-bar-dismissed")) setShow(false);
  }, []);

  const dismiss = () => {
    localStorage.setItem("mrk-bar-dismissed", "1");
    setShow(false);
  };

  if (!show) return null;

  const text = "🚀 India's Most Trusted Food Import Partner Since 1997  |  ☎ Toll Free: 1800-889-3701  |  📩 info@mrkfoods.in  |  🏆 ₹228 Crore Revenue FY2024  |  🌍 500+ International Brands  |  🏨 Trusted by Taj, Oberoi, Marriott & ITC  ";

  return (
    <div className="relative flex items-center h-[38px] overflow-hidden z-[1001] bg-mrk-gold">
      <div className="flex-1 overflow-hidden" style={{mask:"linear-gradient(to right,transparent 0%,black 4%,black 96%,transparent 100%)"}}>
        <div className="flex whitespace-nowrap animate-marquee text-[12.5px] font-medium text-[#1a1a1a]">
          <span className="pr-16">{text}</span>
          <span className="pr-16">{text}</span>
        </div>
      </div>
      <button onClick={dismiss} className="flex-shrink-0 px-3 text-[17px] font-bold text-[#1a1a1a] hover:bg-black/10 rounded transition-colors h-full">✕</button>
    </div>
  );
}
