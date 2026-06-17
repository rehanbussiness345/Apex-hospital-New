import { useState } from "react";
import { faqs, hospitalInfo } from "../data/hospitalData";

interface Props { onNavigate: (p: string) => void; }

export default function PatientResourcesPage({ onNavigate }: Props) {
  const [open, setOpen] = useState<number|null>(0);
  const go = (p: string) => { onNavigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">Patient Resources</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">Patient <span className="text-accent-300">Information</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Helpful information for patients and visitors.</p>
        </div>
      </section>

      {/* Quick Cards */}
      <section className="bg-white border-b border-gray-100">
        <div className="site-container py-10 md:py-14">
          <div className="grid sm:grid-cols-3 gap-6">
            {[{i:"📞",t:"Appointments",d:"Call or book online.",link:hospitalInfo.phoneDisplay,href:`tel:${hospitalInfo.phone}`,color:"bg-primary-50 border-primary-100"},{i:"🚨",t:"Emergency",d:"24/7 critical care.",link:`Call: ${hospitalInfo.phoneDisplay}`,href:`tel:${hospitalInfo.phone}`,color:"bg-red-50 border-red-100"},{i:"📍",t:"Visit Us",d:"Walk-in OPD available.",link:"Get Directions →",action:true,color:"bg-accent-50 border-accent-100"}].map((c,i) => (
              <div key={i} className={`rounded-2xl p-6 border ${c.color}`}>
                <span className="text-3xl block mb-3">{c.i}</span>
                <h3 className="font-bold text-gray-900 mb-1">{c.t}</h3>
                <p className="text-sm text-gray-500 mb-3">{c.d}</p>
                {c.action ? <button onClick={() => go("contact")} className="text-accent-600 font-semibold text-sm hover:underline cursor-pointer">{c.link}</button> : <a href={c.href} className="text-primary-600 font-semibold text-sm hover:underline">{c.link}</a>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="surface-light section-spacing">
        <div className="site-container max-w-3xl">
          <div className="section-header">
            <span className="label text-primary-600">FAQs</span>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f,i) => (
              <div key={i} className="card overflow-hidden">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer gap-4">
                  <span className="text-[15px] font-semibold text-gray-900">{f.question}</span>
                  <svg className={`w-5 h-5 text-primary-600 flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </button>
                {open === i && <div className="px-5 md:px-6 pb-5 md:pb-6 anim-fade"><div className="border-t border-gray-100 pt-4"><p className="text-sm text-gray-600 leading-relaxed">{f.answer}</p></div></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="bg-white section-spacing">
        <div className="site-container">
          <div className="section-header"><h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">Patient <span className="gradient-text">Guidelines</span></h2></div>
          <div className="grid md:grid-cols-2 gap-6">
            {[{icon:"📋",title:"Before Your Visit",items:["Bring a valid photo ID and previous medical records","List all current medications you are taking","Arrive 15 minutes before your scheduled appointment","Bring your insurance card if applicable","Note down your symptoms and questions for the doctor","Wear comfortable clothing for examinations"]},{icon:"👥",title:"Visitor Information",items:["Check with reception for current visiting hours","Only 1-2 visitors per patient at a time","Maintain silence in patient care areas","Mobile phones on silent mode inside the hospital","Follow hand hygiene protocols","Contact reception for any assistance"]}].map((s,i) => (
              <div key={i} className="card card-padded">
                <h3 className="font-bold text-gray-900 mb-5 pb-3 border-b border-gray-100 flex items-center gap-2"><span className="text-xl">{s.icon}</span>{s.title}</h3>
                <ul className="space-y-3">{s.items.map((item,j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-gray-600"><svg className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg><span>{item}</span></li>
                ))}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-dark py-14 md:py-16 text-white">
        <div className="site-container max-w-3xl text-center">
          <h2 className="heading-md text-xl md:text-2xl text-white mb-3">Still Have Questions?</h2>
          <p className="text-primary-200 text-sm md:text-base mb-6">Our team is happy to help with any queries.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a href={`tel:${hospitalInfo.phone}`} className="btn btn-accent">📞 Call Us</a>
            <button onClick={() => go("contact")} className="btn btn-ghost cursor-pointer">Send a Message</button>
          </div>
        </div>
      </section>
    </>
  );
}
