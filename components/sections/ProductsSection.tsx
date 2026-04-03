"use client";
import Image from "next/image";
import { CATEGORIES } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 px-6 bg-white">
      <div className="max-w-[1180px] mx-auto">
        <RevealWrapper className="text-center mb-10">
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Our Portfolio</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.8vw,2.9rem)] font-black text-mrk-maroon leading-[1.15]">
            A World of Flavours,<br />Delivered to Your Kitchen
          </h2>
        </RevealWrapper>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, i) => (
            <RevealWrapper key={i} delay={i * 80} className="group relative rounded-[16px] overflow-hidden h-[200px] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.10)]">
              <Image src={cat.img} alt={cat.name} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-300 group-hover:from-mrk-maroon/88 group-hover:to-mrk-maroon/20" />
              <div className="absolute inset-0 border border-transparent rounded-[16px] transition-colors duration-300 group-hover:border-mrk-gold/40" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-[1.3rem] mb-1">{cat.emoji}</div>
                <div className="font-playfair text-white text-[0.95rem] font-bold leading-[1.3]">{cat.name}</div>
                <div className="text-white/70 text-[0.75rem] mt-1 leading-[1.45] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">{cat.desc}</div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
