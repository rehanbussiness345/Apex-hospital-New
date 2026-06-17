import { useState } from "react";
import { doctors, hospitalInfo } from "../data/hospitalData";

interface Props { onNavigate: (p: string) => void; }

export default function DoctorsPage({ onNavigate }: Props) {
  const [dept, setDept] = useState("All");
  const [q, setQ] = useState("");
  const allDepts = ["All", ...new Set(doctors.map(d => d.department))];
  const filtered = doctors.filter(d => (dept === "All" || d.department === dept) && (q === "" || d.specialization.toLowerCase().includes(q.toLowerCase()) || d.department.toLowerCase().includes(q.toLowerCase())));
  const go = (p: string) => { onNavigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">Our Medical Team</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">Meet Our <span className="text-accent-300">Doctors</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Qualified medical professionals dedicated to compassionate, expert care.</p>
        </div>
      </section>

      {/* Notice */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="site-container py-5">
          <div className="bg-white rounded-xl p-5 border border-amber-200 flex items-start gap-3">
            <span className="text-xl mt-0.5 flex-shrink-0">ℹ️</span>
            <div><p className="text-amber-800 text-sm font-semibold">Data Transparency Notice</p><p className="text-amber-700 text-xs mt-1 leading-relaxed">Specific doctor names and credentials for this center were not available in public online directories. Listings below show available departments and specializations. Contact <a href={`tel:${hospitalInfo.phone}`} className="font-semibold underline">{hospitalInfo.phoneDisplay}</a> for specific doctor details.</p></div>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-gray-200 sticky top-[68px] md:top-[76px] z-40">
        <div className="site-container py-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" placeholder="Search by specialization or department..." value={q} onChange={e => setQ(e.target.value)} className="input !pl-12" />
          </div>
          <div className="flex gap-2 overflow-x-auto filter-scroll pb-1 md:pb-0">
            {allDepts.map(d => (
              <button key={d} onClick={() => setDept(d)} className={`px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer whitespace-nowrap flex-shrink-0 border transition-all ${dept === d ? "bg-primary-700 text-white border-primary-700" : "bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300"}`}>{d}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="surface-light section-spacing">
        <div className="site-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(doc => (
              <div key={doc.id} className="card flex flex-col">
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 h-44 flex items-center justify-center relative">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                    <svg className="w-10 h-10 text-primary-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                  </div>
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold border ${doc.available ? "bg-accent-50 text-accent-600 border-accent-200" : "bg-gray-50 text-gray-500 border-gray-200"}`}>{doc.available ? "Available" : "Check"}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="label text-primary-600 bg-primary-50 self-start px-2.5 py-1 rounded-md border border-primary-100 text-[11px] mb-3">{doc.department}</span>
                  <h3 className="font-bold text-gray-900 text-base mb-3">{doc.specialization}</h3>
                  <div className="space-y-1.5 text-sm text-gray-500 mb-4">
                    <p>Qualification: {doc.qualification}</p>
                    <p>Experience: {doc.experience}</p>
                    <p>🕐 {doc.timings}</p>
                  </div>
                  {doc.note && <p className="text-xs text-amber-600 bg-amber-50 border border-amber-100 rounded-lg p-3 mb-4">💡 {doc.note}</p>}
                  <div className="flex gap-3 mt-auto">
                    <button onClick={() => go("appointment")} className="btn btn-primary flex-1 !py-2.5 !text-sm cursor-pointer">Book Appointment</button>
                    <a href={`tel:${hospitalInfo.phone}`} className="btn btn-outline !py-2.5 !px-4 !text-sm">📞</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && <div className="text-center py-20 card"><span className="text-5xl block mb-4">🔍</span><h3 className="text-xl font-semibold text-gray-700 mb-2">No results found</h3><p className="text-gray-500 text-sm">Try adjusting your search or filter.</p></div>}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white section-spacing !py-16">
        <div className="site-container max-w-3xl text-center">
          <div className="card card-padded !p-10 border-primary-100">
            <h3 className="heading-md text-xl md:text-2xl text-gray-900 mb-3">Need Specific Doctor Information?</h3>
            <p className="body-md mb-6">Contact us directly for detailed doctor profiles, qualifications, and scheduling.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a href={`tel:${hospitalInfo.phone}`} className="btn btn-primary">📞 Call: {hospitalInfo.phoneDisplay}</a>
              <button onClick={() => go("contact")} className="btn btn-outline cursor-pointer">Contact Us Online</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
