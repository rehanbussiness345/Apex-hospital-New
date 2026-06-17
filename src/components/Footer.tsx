import { hospitalInfo, departments } from "../data/hospitalData";

interface FooterProps { onNavigate: (page: string) => void; }

export default function Footer({ onNavigate }: FooterProps) {
  const go = (id: string) => { onNavigate(id); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <footer>
      {/* ── CTA Strip ── */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="site-container py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-white heading-md" style={{ fontFamily: "var(--font-heading)" }}>Need Medical Assistance?</h3>
            <p className="text-primary-200 mt-2 text-[15px]">Our team is available 24/7 for emergencies. Don't hesitate to reach out.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a href={`tel:${hospitalInfo.phone}`} className="btn btn-white">📞 Call Now</a>
            <button onClick={() => go("appointment")} className="btn btn-ghost cursor-pointer">Book Appointment</button>
          </div>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="bg-primary-950 text-white">
        <div className="site-container py-14 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
            {/* Col 1: Brand */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
                <div>
                  <div className="font-bold text-lg leading-tight" style={{ fontFamily: "var(--font-heading)" }}>Apex Medical</div>
                  <div className="text-[11px] text-primary-300 tracking-wider uppercase mt-px">& Surgical Center</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">Trusted healthcare facility in Vijaynagar Colony, Hyderabad providing quality medical and surgical care.</p>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => <span key={s} className={`text-sm ${s <= 4 ? "text-yellow-400" : "text-gray-600"}`}>★</span>)}
                <span className="text-gray-400 text-[13px] ml-2">{hospitalInfo.rating}/5 ({hospitalInfo.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Col 2: Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-5 pb-3 border-b border-primary-800/60">Quick Links</h4>
              <ul className="space-y-2.5">
                {[{id:"home",l:"Home"},{id:"about",l:"About Us"},{id:"doctors",l:"Our Doctors"},{id:"departments",l:"Departments"},{id:"services",l:"Services"},{id:"appointment",l:"Book Appointment"},{id:"contact",l:"Contact Us"}].map(lk => (
                  <li key={lk.id}><button onClick={() => go(lk.id)} className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">{lk.l}</button></li>
                ))}
              </ul>
            </div>

            {/* Col 3: Departments */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-5 pb-3 border-b border-primary-800/60">Departments</h4>
              <ul className="space-y-2.5">
                {departments.map(d => (
                  <li key={d.id}><button onClick={() => go("departments")} className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">{d.name}</button></li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-5 pb-3 border-b border-primary-800/60">Contact</h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3"><span className="mt-0.5 flex-shrink-0 text-primary-400">📍</span><p className="text-gray-400 leading-relaxed">{hospitalInfo.address.street}, {hospitalInfo.address.area}, {hospitalInfo.address.city} – {hospitalInfo.address.pincode}</p></div>
                <div className="flex items-center gap-3"><span className="flex-shrink-0 text-primary-400">📞</span><a href={`tel:${hospitalInfo.phone}`} className="text-gray-400 hover:text-white transition-colors">{hospitalInfo.phoneDisplay}</a></div>
                <div className="flex items-center gap-3"><span className="flex-shrink-0 text-primary-400">✉️</span><a href={`mailto:${hospitalInfo.email}`} className="text-gray-400 hover:text-white transition-colors break-all">{hospitalInfo.email}</a></div>
                <div className="flex items-start gap-3"><span className="flex-shrink-0 text-primary-400">🕐</span><div className="text-gray-400"><p>OPD: Mon–Sat, 9 AM – 9 PM</p><p>Emergency: 24/7</p></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-900/80">
          <div className="site-container py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-gray-500">
            <p>© {new Date().getFullYear()} {hospitalInfo.name}. All rights reserved.</p>
            <p className="text-[11px] text-center md:text-right">Information sourced from publicly available data. Verify details directly with the hospital.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
