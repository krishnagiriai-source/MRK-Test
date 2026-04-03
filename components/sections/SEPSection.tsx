import RevealWrapper from "@/components/RevealWrapper";

export default function SEPSection() {
  return (
    <section className="py-20 px-6 bg-mrk-cream">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <RevealWrapper>
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Sister Company</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.5vw,2.6rem)] font-black text-mrk-maroon leading-[1.15] mb-4">
            Elevate Your Culinary Skills<br />with School for European Pastry
          </h2>
          <p className="font-crimson text-[1.05rem] text-mrk-gray leading-[1.75] mb-7">Our sister company SEP offers professional baking, pastry and culinary diploma courses in Mumbai and Gurugram.</p>
          {[
            { ico:"🎓", title:"Diploma in Professional Baking & Pastry", desc:"6-month intensive programme · Mumbai Campus" },
            { ico:"🥐", title:"Egg-Free Baking Specialisation",           desc:"Available in Mumbai & Gurugram campuses" },
            { ico:"👨‍🍳", title:"Diploma in Professional Culinary Arts",    desc:"Full culinary programme · Gurugram Campus" },
          ].map((c, i) => (
            <div key={i} className="bg-white rounded-[12px] p-4 flex gap-3.5 items-start shadow-[0_2px_14px_rgba(0,0,0,0.06)] mb-3.5">
              <div className="text-[1.6rem] flex-shrink-0">{c.ico}</div>
              <div><h4 className="font-bold text-mrk-maroon text-[0.87rem] mb-0.5">{c.title}</h4><p className="text-[0.78rem] text-mrk-gray">{c.desc}</p></div>
            </div>
          ))}
          <a href="https://sep.in.net" target="_blank" rel="noopener noreferrer"
            className="mt-5 bg-mrk-green text-white px-7 py-3.5 rounded-full text-[0.95rem] font-semibold no-underline hover:bg-[#3a6020] transition-colors duration-200 inline-block">
            Explore Courses at SEP →
          </a>
        </RevealWrapper>
        <RevealWrapper delay={150}>
          <div className="bg-mrk-maroon rounded-[22px] p-10 text-white">
            <h3 className="font-playfair text-[1.7rem] font-bold mb-4">Why Learn at SEP?</h3>
            <p className="font-crimson text-[1rem] text-white/65 leading-[1.75] mb-7">SEP bridges international culinary standards with the Indian kitchen. Our students learn using the same premium ingredients used in 5-star hotel kitchens — sourced by MRK Foods.</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { ico:"👨‍🎓", val:"500+ Graduates", lbl:"Working in top hotels" },
                { ico:"🏫",    val:"2 Campuses",     lbl:"Mumbai & Gurugram" },
                { ico:"🌍",    val:"European Standards",lbl:"International curriculum" },
                { ico:"🏆",    val:"100% Placement", lbl:"Support for all students" },
              ].map((s, i) => (
                <div key={i} className="bg-white/[0.07] rounded-[12px] p-4">
                  <div className="text-[1.5rem] mb-1.5">{s.ico}</div>
                  <div className="font-bold text-white text-[0.88rem]">{s.val}</div>
                  <div className="text-white/40 text-[0.75rem] mt-0.5">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
