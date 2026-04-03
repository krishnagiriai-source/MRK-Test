"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/data";
import MRKLogo from "./MRKLogo";

export default function Navbar() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const [mobSubs, setMobSubs] = useState<Record<string, boolean>>({});
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenIdx(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenIdx(null); setMobOpen(false); }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobOpen]);

  const handleMouseEnter = useCallback((idx: number, hasChildren: boolean) => {
    if (!hasChildren) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenIdx(idx);
  }, []);

  const handleMouseLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenIdx(null), 150);
  }, []);

  const handleDropdownEnter = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`sticky top-0 z-[998] bg-white/[0.97] backdrop-blur-md border-b border-black/[0.07] transition-all duration-300 ${
          scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.09)]" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center h-[68px] px-5 lg:px-8 gap-3">

          {/* LOGO */}
          <Link href="/" aria-label="MRK Foods Home">
            <MRKLogo size="md" />
          </Link>

          {/* DESKTOP NAV */}
          <ul role="menubar" className="hidden lg:flex items-center justify-center gap-px flex-1 list-none">
            {NAV_ITEMS.map((item, idx) => (
              <li
                key={item.label}
                role="none"
                className="relative"
                onMouseEnter={() => handleMouseEnter(idx, !!item.children)}
                onMouseLeave={handleMouseLeave}
              >
                {item.children ? (
                  <button
                    role="menuitem"
                    aria-haspopup="true"
                    aria-expanded={openIdx === idx}
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                    className={`flex items-center gap-[4px] px-[13px] py-[8px] text-[14.5px] font-semibold tracking-[0.01em] rounded-[7px] transition-all duration-150 whitespace-nowrap border-none cursor-pointer bg-transparent
                      ${openIdx === idx
                        ? "text-mrk-green bg-mrk-green-light"
                        : "text-[#333] hover:text-mrk-green hover:bg-mrk-green-light"}`}
                  >
                    {item.label}
                    <svg
                      className={`w-[10px] h-[10px] transition-transform duration-200 flex-shrink-0 ${openIdx === idx ? "rotate-180" : ""}`}
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    role="menuitem"
                    className="flex items-center px-[13px] py-[8px] text-[14.5px] font-semibold tracking-[0.01em] rounded-[7px] transition-all duration-150 whitespace-nowrap text-[#333] hover:text-mrk-green hover:bg-mrk-green-light no-underline"
                  >
                    {item.label}
                  </Link>
                )}

                {/* DROPDOWN PANEL */}
                {item.children && (
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleMouseLeave}
                    className={`absolute top-full left-0 pt-2 z-[9999] min-w-[230px] transition-all duration-[170ms] pointer-events-none
                      ${openIdx === idx
                        ? "opacity-100 pointer-events-auto translate-y-0"
                        : "opacity-0 -translate-y-[5px]"}`}
                  >
                    <div className="bg-white border border-[#e5e5e5] rounded-[14px] shadow-[0_16px_50px_rgba(0,0,0,0.13)] py-2 px-1.5 overflow-hidden">
                      {item.children.map((child, ci) => (
                        <Link
                          key={ci}
                          href={child.href}
                          role="menuitem"
                          onClick={() => setOpenIdx(null)}
                          className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-[9px] transition-all duration-150 hover:bg-mrk-green-light group no-underline"
                        >
                          <span className="text-[1rem] flex-shrink-0 mt-[1px] leading-none" aria-hidden="true">{child.icon}</span>
                          <div>
                            <div className="text-[13.5px] font-semibold text-[#333] group-hover:text-mrk-green leading-[1.3]">{child.label}</div>
                            {child.desc && (
                              <div className="text-[11px] text-[#999] group-hover:text-mrk-green/70 mt-[2px] leading-[1.4]">{child.desc}</div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* Social Icons */}
            <div className="hidden xl:flex items-center gap-1.5">
              {[
                { href: "https://facebook.com/mrkfoodspvtltd",  label: "Facebook",  color: "hover:bg-[#1877F2]",  d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { href: "https://instagram.com/mrkfoodspvtltd", label: "Instagram", color: "hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#dc2743]", d: "" },
                { href: "https://youtube.com/mrkfoodspvtltd",   label: "YouTube",   color: "hover:bg-[#FF0000]",  d: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" },
                { href: "https://linkedin.com/company/mrkfoodspvtltd", label: "LinkedIn", color: "hover:bg-[#0A66C2]", d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className={`w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#bbb] border-[1.5px] border-[#e8e8e8] hover:text-white hover:border-transparent transition-all duration-200 ${s.color}`}
                >
                  {s.d ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true"><path d={s.d} /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                    </svg>
                  )}
                </a>
              ))}
              <a
                href="https://linktr.ee/mrkfoods"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linktree"
                title="Linktree"
                className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#bbb] border-[1.5px] border-[#e8e8e8] hover:bg-[#43E660] hover:text-white hover:border-transparent transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">
                  <path d="M13.51 5.11l3.54-3.55 1.42 1.41-3.54 3.55 3.54 3.54-1.42 1.42-3.54-3.55v3.54h-2V7.93l-3.54 3.55-1.41-1.42L9.9 6.52 6.37 2.97l1.41-1.41 3.73 3.73V1.08h2v4.03zm-2 7.09h2v10h-2z"/>
                </svg>
              </a>
            </div>

            <a
              href="tel:18008893701"
              aria-label="Call us on 1800-889-3701"
              className="hidden md:inline-flex items-center border-[1.5px] border-mrk-green text-mrk-green px-[16px] py-[8px] rounded-full text-[13.5px] font-semibold hover:bg-mrk-green hover:text-white transition-all duration-200 whitespace-nowrap no-underline"
            >
              ☎&nbsp;1800-889-3701
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobOpen}
              aria-controls="mobile-menu"
              className="lg:hidden flex flex-col gap-[5px] p-2 border-[1.5px] border-[#ddd] rounded-[8px] cursor-pointer bg-transparent hover:border-mrk-green transition-colors duration-200"
            >
              <span className="w-[20px] h-[2px] bg-[#333] rounded block" />
              <span className="w-[20px] h-[2px] bg-[#333] rounded block" />
              <span className="w-[20px] h-[2px] bg-[#333] rounded block" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
        className={`fixed inset-0 z-[999] transition-all duration-300 ${mobOpen ? "visible" : "invisible"}`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${mobOpen ? "opacity-50" : "opacity-0"}`}
          onClick={() => setMobOpen(false)}
          aria-hidden="true"
        />
        {/* Panel */}
        <div
          className={`absolute top-0 right-0 w-[min(340px,92vw)] h-full bg-white shadow-2xl overflow-y-auto transition-transform duration-300 ease-out ${mobOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-5 border-b border-[#f0f0f0] sticky top-0 bg-white z-10">
            <MRKLogo size="sm" />
            <button
              onClick={() => setMobOpen(false)}
              aria-label="Close navigation menu"
              className="border border-[#e0e0e0] rounded-[8px] px-3 py-1.5 text-sm cursor-pointer bg-transparent hover:border-mrk-green transition-colors duration-200 text-mrk-gray"
            >
              ✕ Close
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="py-2">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[#f5f5f5]">
                {item.children ? (
                  <>
                    <button
                      onClick={() => setMobSubs(p => ({ ...p, [item.label]: !p[item.label] }))}
                      aria-expanded={!!mobSubs[item.label]}
                      className="w-full flex items-center justify-between px-6 py-4 text-[14px] font-medium text-[#333] hover:bg-mrk-green-light hover:text-mrk-green transition-all duration-150 bg-transparent cursor-pointer"
                    >
                      {item.label}
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 text-mrk-gray ${mobSubs[item.label] ? "rotate-90" : ""}`}
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                    {mobSubs[item.label] && (
                      <div className="bg-[#fafafa] py-1">
                        {item.children.map((child, ci) => (
                          <Link
                            key={ci}
                            href={child.href}
                            onClick={() => setMobOpen(false)}
                            className="flex items-center gap-2.5 px-8 py-3 text-[13px] text-[#555] hover:text-mrk-green hover:bg-mrk-green-light no-underline transition-all duration-150"
                          >
                            <span className="text-[0.9rem]" aria-hidden="true">{child.icon}</span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobOpen(false)}
                    className="block px-6 py-4 text-[14px] font-medium text-[#333] hover:bg-mrk-green-light hover:text-mrk-green no-underline transition-all duration-150"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="p-5 flex flex-col gap-3 border-t border-[#f0f0f0] mt-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-mrk-gray mb-1">Get in Touch</p>
            <a
              href="tel:18008893701"
              className="flex items-center justify-center gap-2 bg-mrk-green text-white py-3.5 rounded-full font-semibold text-[14px] no-underline hover:bg-[#3a6020] transition-colors duration-200"
            >
              ☎ 1800-889-3701 (Toll Free)
            </a>
            <a
              href="https://wa.me/912225943580?text=Hello%20MRK%20Foods!%20I%20would%20like%20to%20enquire%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-white py-3.5 rounded-full font-semibold text-[14px] no-underline transition-colors duration-200"
              style={{ background: "#25D366" }}
            >
              💬 WhatsApp Us
            </a>
            <a
              href="mailto:info@mrkfoods.in"
              className="flex items-center justify-center gap-2 border border-mrk-green text-mrk-green py-3.5 rounded-full font-semibold text-[14px] no-underline hover:bg-mrk-green hover:text-white transition-all duration-200"
            >
              📩 info@mrkfoods.in
            </a>
          </div>
          <p className="text-center text-[10.5px] text-[#ccc] pb-6 px-5 leading-[1.6]">
            MRK Foods Private Limited · Bhandup West, Mumbai 400078<br />
            Mon–Sat 9:00 AM – 6:30 PM IST
          </p>
        </div>
      </div>
    </>
  );
}
