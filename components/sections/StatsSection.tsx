"use client";
import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/data";

function StatCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return;
      started.current = true;
      const dur = 1600, step = 16;
      const inc = value / (dur / step);
      let cur = 0;
      const t = setInterval(() => {
        cur += inc;
        if (cur >= value) { cur = value; clearInterval(t); }
        setCount(Math.floor(cur));
      }, step);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return <div ref={ref} className="font-playfair text-[2.8rem] font-black text-mrk-gold leading-none">{count}{suffix}</div>;
}

export default function StatsSection() {
  return (
    <section id="stats" className="bg-mrk-dark py-[4.5rem] px-6">
      <div className="max-w-[1180px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0">
        {STATS.map((s, i) => (
          <div key={i} className="text-center px-4 py-8 relative last:after:hidden after:content-[''] after:absolute after:right-0 after:top-[18%] after:h-[64%] after:w-px after:bg-mrk-gold/25">
            <StatCounter value={s.value} suffix={s.suffix} />
            <div className="text-[11.5px] text-white/50 mt-2 uppercase tracking-[0.07em]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
