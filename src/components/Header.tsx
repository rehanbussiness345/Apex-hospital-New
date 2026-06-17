import { useState, useEffect } from "react";
import { hospitalInfo } from "../data/hospitalData";

interface HeaderProps { currentPage: string; onNavigate: (page: string) => void; }

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { id: "home", label: "Home" }, { id: "about", label: "About" },
    { id: "doctors", label: "Doctors" }, { id: "departments", label: "Departments" },
    { id: "services", label: "Services" }, { id: "appointment", label: "Appointment" },
    { id: "patient-resources", label: "Resources" }, { id: "contact", label: "Contact" },
  ];

  const go = (id: string) => { onNavigate(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      {/* ── Top info bar ── */}
      <div className="bg-primary-950 text-white hidden md:block">
        <div className="site-container flex justify-between items-center py-2.5 text-[13px]">
          <div className="flex items-center gap-6">
            <a href={`tel:${hospitalInfo.phone}`} className="flex items-center gap-1.5 hover:text-primary-300 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              {hospitalInfo.phoneDisplay}
            </a>
            <a href={`mailto:${hospitalInfo.email}`} className="flex items-center gap-1.5 hover:text-primary-300 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              {hospitalInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-5 text-primary-200">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              24/7 Emergency
            </span>
            <span className="bg-red-500/90 text-white px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide">EMERGENCY LINE</span>
          </div>
        </div>
      </div>

      {/* ── Main header ── */}
      <header className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? "glass-header shadow-sm border-gray-200/70" : "bg-white border-transparent"}`}>
        <div className="site-container flex items-center justify-between h-[68px] md:h-[76px]">
          {/* Logo */}
          <button onClick={() => go("home")} className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-700 to-primary-900 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </div>
            <div>
              <div className="text-[17px] font-bold text-primary-900 leading-tight tracking-tight heading-md" style={{ fontFamily: "var(--font-heading)" }}>Apex Medical</div>
              <div className="text-[10px] font-medium text-primary-600 tracking-[0.1em] uppercase mt-px">& Surgical Center</div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <button key={l.id} onClick={() => go(l.id)}
                className={`px-3.5 py-2 rounded-lg text-[13.5px] font-medium transition-all cursor-pointer whitespace-nowrap ${currentPage === l.id ? "bg-primary-50 text-primary-700" : "text-gray-600 hover:text-primary-700 hover:bg-gray-50"}`}>
                {l.label}
              </button>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a href={`tel:${hospitalInfo.phone}`} className="btn btn-primary hidden md:inline-flex !py-2.5 !px-5 !text-[13px]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              Call Now
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer" aria-label="Menu">
              {menuOpen
                ? <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                : <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl anim-fade">
            <div className="site-container py-4 space-y-1">
              {links.map(l => (
                <button key={l.id} onClick={() => go(l.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium cursor-pointer transition-colors ${currentPage === l.id ? "bg-primary-50 text-primary-700" : "text-gray-600 hover:bg-gray-50"}`}>
                  {l.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-gray-100">
                <a href={`tel:${hospitalInfo.phone}`} className="btn btn-primary w-full !text-sm">🚨 Emergency: {hospitalInfo.phoneDisplay}</a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
