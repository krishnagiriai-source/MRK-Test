"use client";
import { useState, useRef, useEffect } from "react";
import RevealWrapper from "@/components/RevealWrapper";

type FormType = "sales" | "complaint" | "distributor" | "support" | "general";
type Status = "idle" | "sending" | "success" | "error";

interface FormData {
  type:       FormType;
  name:       string;
  company:    string;
  phone:      string;
  email:      string;
  city:       string;
  subject:    string;
  orderId:    string;
  product:    string;
  priority:   string;
  message:    string;
  consent:    boolean;
}

const FORM_TABS: { id: FormType; label: string; icon: string; color: string }[] = [
  { id: "sales",       label: "Sales Enquiry",       icon: "📞", color: "text-mrk-green  bg-mrk-green-light  border-mrk-green" },
  { id: "complaint",   label: "Complaint",           icon: "🔴", color: "text-red-600    bg-red-50           border-red-400" },
  { id: "distributor", label: "Become a Distributor",icon: "🤝", color: "text-mrk-gold   bg-mrk-gold/10      border-mrk-gold" },
  { id: "support",     label: "Support / Help",      icon: "🛠️", color: "text-blue-600   bg-blue-50          border-blue-400" },
  { id: "general",     label: "General Enquiry",     icon: "💬", color: "text-mrk-gray   bg-gray-50          border-gray-400" },
];

const INITIAL: FormData = {
  type: "sales", name: "", company: "", phone: "", email: "",
  city: "", subject: "", orderId: "", product: "", priority: "medium",
  message: "", consent: false,
};

const CITIES = ["Mumbai","Delhi","Bengaluru","Hyderabad","Chennai","Kolkata","Pune","Jaipur","Ahmedabad","Surat","Other"];
const PRIORITIES = [
  { value:"low",      label:"🟢 Low — General query, no urgency" },
  { value:"medium",   label:"🟡 Medium — Issue affecting operations" },
  { value:"high",     label:"🔴 High — Urgent, business impacted" },
];
const PRODUCTS = [
  "Lee Kum Kee","Figaro","La Valle","Cirio","Molino Pagani","Forno Bonomi",
  "Urbani Truffles","Nestlé","Twinings","Davidoff","Gallo","Triple Elephant",
  "Yokoso","Ewald Gelatine","Olymp","Sriraja Panich","Splenda","Kewpie",
  "Barbera Oleifici","Frantoia Fattoria","Primagoccia","Freshos","Other / Not Listed",
];

const SUBJECTS: Record<FormType, string[]> = {
  sales:       ["Product Pricing Enquiry","Bulk Order Request","New Account Opening","Product Availability","Import / Custom Order","Catalogue Request","Other"],
  complaint:   ["Wrong Product Delivered","Damaged / Expired Product","Short Shipment / Missing Items","Quality Issue","Delayed Delivery","Billing / Invoice Error","Customer Service Issue","Other"],
  distributor: ["Become Regional Distributor","Territory Enquiry","Margin / Terms Enquiry","Brand Partnership","Modern Trade Partnership","Other"],
  support:     ["Order Tracking","Invoice / Payment Issue","Returns & Replacements","Technical Support","Account Management","Other"],
  general:     ["Media / PR Enquiry","Career / Jobs","Event Collaboration","SEP — School for European Pastry","General Feedback","Other"],
};

export default function ContactFormClient() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [ticketId] = useState(() => `MRK-${Date.now().toString().slice(-6)}`);
  const formRef = useRef<HTMLDivElement>(null);

  // Auto-select tab based on URL hash
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const hashToType: Record<string, FormType> = {
      sales: "sales",
      complaint: "complaint",
      distributor: "distributor",
      "distributor-form": "distributor",
      support: "support",
      general: "general",
      sep: "general",
      team: "general",
    };
    if (hashToType[hash]) {
      setForm(prev => ({ ...prev, type: hashToType[hash] }));
    }
  }, []);

  const set = (key: keyof FormData, val: string | boolean) =>
    setForm(prev => ({ ...prev, [key]: val, ...(key === "type" ? { subject: "", orderId: "", product: "", message: "" } : {}) }));

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim())    e.name    = "Full name is required";
    if (!form.phone.trim())   e.phone   = "Phone number is required";
    else if (!/^[0-9+\s\-]{8,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (!form.email.trim())   e.email   = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.city)           e.city    = "Please select your city";
    if (!form.subject)        e.subject = "Please select a subject";
    if (!form.message.trim()) e.message = "Please describe your enquiry";
    else if (form.message.trim().length < 20) e.message = "Please provide at least 20 characters";
    if (!form.consent)        e.consent = "Please accept to proceed";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      // Scroll to first error
      formRef.current?.querySelector("[data-error]")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStatus("sending");
    // Simulate API call
    await new Promise(r => setTimeout(r, 1800));
    setStatus("success");
  };

  const activeTab = FORM_TABS.find(t => t.id === form.type)!;
  const isComplaint = form.type === "complaint";

  if (status === "success") {
    return (
      <section id="complaint-form" className="py-20 px-6 bg-white">
        <div className="max-w-[660px] mx-auto text-center">
          <div className="bg-mrk-cream rounded-[24px] p-12 shadow-[0_8px_40px_rgba(0,0,0,0.07)]">
            <div className="text-[4rem] mb-5">
              {isComplaint ? "🎫" : "✅"}
            </div>
            <h2 className="font-playfair text-[2rem] font-black text-mrk-maroon mb-3">
              {isComplaint ? "Complaint Registered!" : "Enquiry Submitted!"}
            </h2>
            {isComplaint && (
              <div className="bg-mrk-green-light border border-mrk-green/30 rounded-[14px] px-6 py-4 mb-5 inline-block">
                <p className="text-[11px] font-bold text-mrk-gray uppercase tracking-wider mb-1">Your Ticket ID</p>
                <p className="font-playfair text-[1.8rem] font-black text-mrk-green tracking-wider">{ticketId}</p>
                <p className="text-[11.5px] text-mrk-gray mt-1">Save this for follow-up</p>
              </div>
            )}
            <p className="text-mrk-gray leading-[1.8] text-[0.95rem] mb-2">
              Thank you, <strong className="text-mrk-maroon">{form.name}</strong>. Your {form.type} has been received.
            </p>
            <p className="text-mrk-gray text-[0.88rem] mb-7">
              We&apos;ll get back to you at <strong>{form.email}</strong> within{" "}
              <strong>{isComplaint ? "4 business hours" : "24 hours"}</strong>.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                onClick={() => { setForm(INITIAL); setStatus("idle"); setErrors({}); }}
                className="bg-mrk-green text-white px-6 py-3 rounded-full font-semibold text-[14px] cursor-pointer border-none hover:bg-[#3a6020] transition-colors"
              >
                Submit Another Form
              </button>
              <a href="tel:18008893701"
                className="border border-mrk-green text-mrk-green px-6 py-3 rounded-full font-semibold text-[14px] no-underline hover:bg-mrk-green hover:text-white transition-all">
                ☎ Call Us Instead
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="complaint-form" className="py-20 px-6 bg-white scroll-mt-20">
      <div className="max-w-[820px] mx-auto" ref={formRef}>
        <RevealWrapper className="text-center mb-10">
          <p className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-mrk-green mb-3">Online Form</p>
          <h2 className="font-playfair text-[2.2rem] font-black text-mrk-maroon mb-3">
            Send Us a Message
          </h2>
          <p className="font-crimson text-[1.05rem] text-mrk-gray leading-[1.75]">
            Sales enquiries, complaints, distributor applications or general questions — we respond to every message.
          </p>
        </RevealWrapper>

        {/* Form Type Tabs */}
        <RevealWrapper>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-8">
            {FORM_TABS.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => set("type", tab.id)}
                className={`flex flex-col items-center gap-1.5 px-3 py-4 rounded-[14px] border-2 cursor-pointer transition-all duration-200 text-center
                  ${form.type === tab.id
                    ? `${tab.color} font-bold shadow-md scale-[1.02]`
                    : "border-[#e8e8e8] text-mrk-gray bg-white hover:border-mrk-green/30 hover:bg-mrk-cream font-medium"}`}
              >
                <span className="text-[1.4rem] leading-none">{tab.icon}</span>
                <span className="text-[11.5px] leading-[1.3]">{tab.label}</span>
              </button>
            ))}
          </div>
        </RevealWrapper>

        {/* Complaint Notice Banner */}
        {isComplaint && (
          <div className="bg-red-50 border border-red-200 rounded-[14px] p-5 mb-6 flex gap-3 items-start">
            <span className="text-[1.4rem] flex-shrink-0">⚠️</span>
            <div>
              <p className="font-bold text-red-700 text-[0.9rem] mb-1">Filing a Complaint</p>
              <p className="text-red-600/80 text-[0.83rem] leading-[1.6]">
                Your complaint will be assigned a unique ticket ID and escalated to our customer care team.
                You&apos;ll receive a response within <strong>4 business hours</strong>.
                For urgent issues call <a href="tel:18008893701" className="underline font-semibold">1800-889-3701</a>.
              </p>
            </div>
          </div>
        )}

        {/* THE FORM */}
        <RevealWrapper>
          <form onSubmit={handleSubmit} noValidate className="bg-white rounded-[22px] shadow-[0_8px_50px_rgba(0,0,0,0.08)] border border-[#f0f0f0] overflow-hidden">

            {/* Form Header Strip */}
            <div className={`px-8 py-5 flex items-center gap-3 border-b border-[#f0f0f0] ${
              isComplaint ? "bg-red-50" : "bg-mrk-cream"}`}>
              <span className="text-[1.6rem]">{activeTab.icon}</span>
              <div>
                <p className="font-bold text-mrk-maroon text-[0.95rem]">{activeTab.label}</p>
                <p className="text-mrk-gray text-[12px]">All fields marked <span className="text-red-500">*</span> are required</p>
              </div>
            </div>

            <div className="p-8 space-y-7">

              {/* ── SECTION 1: Personal Info ── */}
              <fieldset className="space-y-5">
                <legend className="text-[11px] font-bold uppercase tracking-[0.15em] text-mrk-gray mb-4 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-mrk-green text-white text-[10px] flex items-center justify-center font-black">1</span>
                  Your Information
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name" type="text" value={form.name}
                      onChange={e => { set("name", e.target.value); setErrors(p => ({...p, name:""})); }}
                      placeholder="e.g. Rajesh Kumar"
                      aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined}
                      className={`w-full border rounded-[10px] px-4 py-3 text-[13.5px] outline-none transition-colors duration-200 focus:border-mrk-green placeholder:text-[#bbb] ${errors.name ? "border-red-400 bg-red-50/50" : "border-[#ddd]"}`}
                    />
                    {errors.name && <p id="name-err" className="text-red-500 text-[12px] mt-1" data-error>{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Company / Hotel Name
                    </label>
                    <input
                      id="company" type="text" value={form.company}
                      onChange={e => set("company", e.target.value)}
                      placeholder="e.g. Taj Hotels, ABC Restaurants"
                      className="w-full border border-[#ddd] rounded-[10px] px-4 py-3 text-[13.5px] outline-none focus:border-mrk-green transition-colors duration-200 placeholder:text-[#bbb]"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone" type="tel" value={form.phone}
                      onChange={e => { set("phone", e.target.value); setErrors(p => ({...p, phone:""})); }}
                      placeholder="+91 98765 43210"
                      aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined}
                      className={`w-full border rounded-[10px] px-4 py-3 text-[13.5px] outline-none transition-colors duration-200 focus:border-mrk-green placeholder:text-[#bbb] ${errors.phone ? "border-red-400 bg-red-50/50" : "border-[#ddd]"}`}
                    />
                    {errors.phone && <p id="phone-err" className="text-red-500 text-[12px] mt-1" data-error>{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email" type="email" value={form.email}
                      onChange={e => { set("email", e.target.value); setErrors(p => ({...p, email:""})); }}
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined}
                      className={`w-full border rounded-[10px] px-4 py-3 text-[13.5px] outline-none transition-colors duration-200 focus:border-mrk-green placeholder:text-[#bbb] ${errors.email ? "border-red-400 bg-red-50/50" : "border-[#ddd]"}`}
                    />
                    {errors.email && <p id="email-err" className="text-red-500 text-[12px] mt-1" data-error>{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Your City <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="city" value={form.city}
                      onChange={e => { set("city", e.target.value); setErrors(p => ({...p, city:""})); }}
                      aria-invalid={!!errors.city}
                      className={`w-full border rounded-[10px] px-4 py-3 text-[13.5px] outline-none transition-colors duration-200 focus:border-mrk-green bg-white cursor-pointer ${errors.city ? "border-red-400" : "border-[#ddd]"}`}
                    >
                      <option value="">— Select city —</option>
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.city && <p className="text-red-500 text-[12px] mt-1" data-error>{errors.city}</p>}
                  </div>
                </div>
              </fieldset>

              <hr className="border-[#f0f0f0]" />

              {/* ── SECTION 2: Enquiry Details ── */}
              <fieldset className="space-y-5">
                <legend className="text-[11px] font-bold uppercase tracking-[0.15em] text-mrk-gray mb-4 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-mrk-green text-white text-[10px] flex items-center justify-center font-black">2</span>
                  {isComplaint ? "Complaint Details" : "Enquiry Details"}
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className={isComplaint ? "" : "sm:col-span-2"}>
                    <label htmlFor="subject" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="subject" value={form.subject}
                      onChange={e => { set("subject", e.target.value); setErrors(p => ({...p, subject:""})); }}
                      aria-invalid={!!errors.subject}
                      className={`w-full border rounded-[10px] px-4 py-3 text-[13.5px] outline-none transition-colors duration-200 focus:border-mrk-green bg-white cursor-pointer ${errors.subject ? "border-red-400" : "border-[#ddd]"}`}
                    >
                      <option value="">— Select a subject —</option>
                      {SUBJECTS[form.type].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.subject && <p className="text-red-500 text-[12px] mt-1" data-error>{errors.subject}</p>}
                  </div>

                  {/* Complaint-specific: Order ID */}
                  {isComplaint && (
                    <div>
                      <label htmlFor="orderId" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                        Order / Invoice ID
                        <span className="text-mrk-gray font-normal ml-1 text-[11px]">(if applicable)</span>
                      </label>
                      <input
                        id="orderId" type="text" value={form.orderId}
                        onChange={e => set("orderId", e.target.value)}
                        placeholder="e.g. MRK-INV-2024-00123"
                        className="w-full border border-[#ddd] rounded-[10px] px-4 py-3 text-[13.5px] outline-none focus:border-mrk-green transition-colors duration-200 placeholder:text-[#bbb]"
                      />
                    </div>
                  )}

                  {/* Product selector */}
                  <div className={isComplaint ? "" : "sm:col-span-2"}>
                    <label htmlFor="product" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                      Related Product / Brand
                      <span className="text-mrk-gray font-normal ml-1 text-[11px]">(optional)</span>
                    </label>
                    <select
                      id="product" value={form.product}
                      onChange={e => set("product", e.target.value)}
                      className="w-full border border-[#ddd] rounded-[10px] px-4 py-3 text-[13.5px] outline-none focus:border-mrk-green transition-colors duration-200 bg-white cursor-pointer"
                    >
                      <option value="">— Select a brand —</option>
                      {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>

                  {/* Complaint-specific: Priority */}
                  {isComplaint && (
                    <div className="sm:col-span-2">
                      <label className="block text-[12.5px] font-semibold text-mrk-maroon mb-2">
                        Complaint Priority
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {PRIORITIES.map(p => (
                          <label key={p.value}
                            className={`flex items-center gap-2.5 px-4 py-3 rounded-[10px] border-2 cursor-pointer transition-all duration-150 ${
                              form.priority === p.value
                                ? "border-mrk-green bg-mrk-green-light"
                                : "border-[#e5e5e5] bg-white hover:border-mrk-green/30"}`}>
                            <input type="radio" name="priority" value={p.value}
                              checked={form.priority === p.value}
                              onChange={() => set("priority", p.value)}
                              className="accent-mrk-green" />
                            <span className="text-[12.5px] font-medium text-mrk-maroon">{p.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-[12.5px] font-semibold text-mrk-maroon mb-1.5">
                    {isComplaint ? "Describe Your Complaint" : "Your Message"} <span className="text-red-500">*</span>
                    <span className="text-mrk-gray font-normal ml-1 text-[11px]">(minimum 20 characters)</span>
                  </label>
                  <textarea
                    id="message" rows={isComplaint ? 6 : 5}
                    value={form.message}
                    onChange={e => { set("message", e.target.value); setErrors(p => ({...p, message:""})); }}
                    placeholder={isComplaint
                      ? "Please describe your complaint in detail — what happened, when it happened, which product was involved, and what resolution you expect..."
                      : "Tell us about your requirements, the brands or products you're interested in, your volume requirements, or any questions you have..."}
                    aria-invalid={!!errors.message}
                    className={`w-full border rounded-[10px] px-4 py-3 text-[13.5px] outline-none transition-colors duration-200 focus:border-mrk-green resize-none placeholder:text-[#bbb] leading-[1.7] ${errors.message ? "border-red-400 bg-red-50/50" : "border-[#ddd]"}`}
                  />
                  <div className="flex justify-between mt-1">
                    {errors.message
                      ? <p className="text-red-500 text-[12px]" data-error>{errors.message}</p>
                      : <span />}
                    <span className={`text-[11.5px] ${form.message.length >= 20 ? "text-mrk-green" : "text-mrk-gray"}`}>
                      {form.message.length} chars
                    </span>
                  </div>
                </div>
              </fieldset>

              <hr className="border-[#f0f0f0]" />

              {/* ── SECTION 3: Consent + Submit ── */}
              <div className="space-y-5">
                <label className={`flex items-start gap-3 cursor-pointer p-4 rounded-[12px] border-2 transition-colors duration-150 ${
                  form.consent ? "border-mrk-green bg-mrk-green-light/50" : errors.consent ? "border-red-300 bg-red-50/50" : "border-[#e8e8e8] hover:border-mrk-green/30"}`}>
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={e => { set("consent", e.target.checked); setErrors(p => ({...p, consent:""})); }}
                    className="accent-mrk-green mt-0.5 w-4 h-4 flex-shrink-0"
                  />
                  <div className="text-[12.5px] leading-[1.6] text-mrk-gray">
                    I consent to MRK Foods Private Limited contacting me at the email/phone provided above.
                    My information will be used solely to respond to this {form.type} and will not be shared with third parties.
                    <span className="text-red-500 ml-1">*</span>
                  </div>
                </label>
                {errors.consent && <p className="text-red-500 text-[12px] -mt-3" data-error>{errors.consent}</p>}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`w-full py-4 rounded-full font-bold text-[15px] cursor-pointer border-none transition-all duration-300 flex items-center justify-center gap-3
                    ${isComplaint
                      ? "bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300"
                      : "bg-mrk-green text-white hover:bg-[#3a6020] disabled:bg-mrk-green/50"}`}
                >
                  {status === "sending" ? (
                    <>
                      <span className="inline-flex gap-1">
                        {[0,1,2].map(i => (
                          <span key={i} className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}} />
                        ))}
                      </span>
                      Submitting…
                    </>
                  ) : (
                    <>
                      {activeTab.icon} {isComplaint ? "Submit Complaint" : `Send ${activeTab.label}`}
                    </>
                  )}
                </button>

                {/* Reassurance */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {[
                    { ico:"🔒", text:"100% Secure & Private" },
                    { ico:"⚡", text:isComplaint ? "Reply in 4 hrs" : "Reply in 24 hrs" },
                    { ico:"✅", text:"Every message read" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center gap-2 text-[12px] text-mrk-gray justify-center">
                      <span>{r.ico}</span> {r.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </form>
        </RevealWrapper>

        {/* Alternative Contact Strip */}
        <RevealWrapper className="mt-8">
          <div className="bg-mrk-cream rounded-[16px] p-5 flex flex-wrap items-center gap-4 justify-between">
            <div>
              <p className="font-semibold text-mrk-maroon text-[0.9rem] mb-0.5">Prefer to speak with someone?</p>
              <p className="text-mrk-gray text-[0.82rem]">Our team is available Mon–Sat 9AM–6:30PM IST</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <a href="tel:18008893701" className="bg-mrk-green text-white px-5 py-2.5 rounded-full text-[13px] font-semibold no-underline hover:bg-[#3a6020] transition-colors">☎ 1800-889-3701</a>
              <a href="https://wa.me/912225943580" target="_blank" rel="noopener noreferrer"
                className="text-white px-5 py-2.5 rounded-full text-[13px] font-semibold no-underline transition-colors"
                style={{background:"#25D366"}}>💬 WhatsApp</a>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
