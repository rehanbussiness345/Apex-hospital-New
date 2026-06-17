import { hospitalInfo, departments, testimonials, services } from "../data/hospitalData";

interface Props { onNavigate: (p: string) => void; }

const CheckIcon = () => <svg className="check-icon" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;

export default function HomePage({ onNavigate }: Props) {
  const go = (p: string) => { onNavigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary-400/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/8 rounded-full blur-[80px]" />
        </div>
        <div className="site-container relative py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="anim-fade-up">
              <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/10 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
                <span className="text-primary-100 text-[13px] font-medium">Rated {hospitalInfo.rating}/5 on Google · {hospitalInfo.reviewCount}+ Reviews</span>
              </div>
              <h1 className="heading-xl text-white text-[2.25rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem]">
                Your Trusted <span className="text-accent-300">Healthcare</span> Partner in Hyderabad
              </h1>
              <p className="text-primary-100 text-base md:text-lg leading-relaxed mt-6 max-w-xl">{hospitalInfo.about.overview.substring(0, 180)}...</p>
              <div className="flex flex-col sm:flex-row gap-3 mt-10">
                <button onClick={() => go("appointment")} className="btn btn-accent cursor-pointer">📅 Book Appointment</button>
                <a href={`tel:${hospitalInfo.phone}`} className="btn btn-ghost">🚨 Emergency Call</a>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
                {[{v:"8+",l:"Departments"},{v:"24/7",l:"Emergency"},{v:"4.8★",l:"Rating"}].map((s,i) => (
                  <div key={i}><p className="text-2xl md:text-3xl font-bold text-accent-300">{s.v}</p><p className="text-primary-200 text-sm mt-1">{s.l}</p></div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block anim-slide-right">
              <div className="relative">
                <img src="https://images.pexels.com/photos/7446996/pexels-photo-7446996.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Medical professionals" className="rounded-2xl shadow-2xl w-full h-[480px] object-cover" />
                <div className="absolute bottom-5 left-5 bg-white rounded-xl shadow-lg px-5 py-4 anim-float">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-primary-50 rounded-full flex items-center justify-center text-xl flex-shrink-0">🏥</div>
                    <div><p className="font-semibold text-gray-900 text-sm">Multi-Specialty Care</p><p className="text-gray-500 text-xs mt-0.5">Surgery · Medicine · Diagnostics</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICE RIBBON ═══════ */}
      <section className="bg-white border-b border-gray-100">
        <div className="site-container py-5">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[{i:"🚨",l:"24/7 Emergency"},{i:"🔬",l:"Surgery"},{i:"🧪",l:"Diagnostics"},{i:"💊",l:"Pharmacy"},{i:"📋",l:"Checkups"},{i:"🩹",l:"Wound Care"}].map((s,i) => (
              <div key={i} className="flex items-center gap-2 text-gray-500 text-sm font-medium"><span className="text-base">{s.i}</span>{s.l}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT OVERVIEW ═══════ */}
      <section className="surface-light section-spacing">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div>
              <span className="label text-primary-600">About Us</span>
              <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900 mt-2">Committed to Your <span className="gradient-text">Health & Well-being</span></h2>
              <p className="body-md mt-4 mb-8">{hospitalInfo.about.overview}</p>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {hospitalInfo.about.values.slice(0,4).map((v,i) => (
                  <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
                    <CheckIcon /><span className="text-sm font-medium text-gray-700">{v}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => go("about")} className="btn btn-primary cursor-pointer">Learn More →</button>
            </div>
            <div>
              <img src="https://images.pexels.com/photos/5722160/pexels-photo-5722160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Healthcare team" className="rounded-2xl shadow-lg w-full h-[380px] md:h-[440px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ DEPARTMENTS ═══════ */}
      <section className="bg-white section-spacing">
        <div className="site-container">
          <div className="section-header">
            <span className="label text-primary-600">Our Departments</span>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">Comprehensive <span className="gradient-text">Medical Departments</span></h2>
            <p className="body-md">A wide range of medical specialties providing complete healthcare under one roof.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {departments.map(d => (
              <button key={d.id} onClick={() => go("departments")} className="card card-padded text-left cursor-pointer group hover:-translate-y-1">
                <span className="text-3xl md:text-4xl block mb-4 group-hover:scale-110 transition-transform">{d.icon}</span>
                <h3 className="font-semibold text-gray-900 text-[15px] mb-1.5 group-hover:text-primary-700 transition-colors">{d.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{d.description.substring(0,75)}...</p>
              </button>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => go("departments")} className="text-primary-700 font-semibold text-sm hover:text-primary-900 cursor-pointer transition-colors">View All Departments →</button>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICES ═══════ */}
      <section className="surface-dark section-spacing text-white">
        <div className="site-container">
          <div className="section-header">
            <span className="label text-primary-300">Our Services</span>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-white">Quality Healthcare <span className="text-accent-300">Services</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0,8).map(s => (
              <div key={s.id} className="bg-white/[0.06] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.1] transition-all">
                <span className="text-3xl block mb-4">{s.icon}</span>
                <h3 className="font-semibold text-white text-[15px] mb-2">{s.name}</h3>
                <p className="text-primary-200 text-sm leading-relaxed line-clamp-3">{s.description}</p>
                <p className="text-accent-300 text-xs font-medium mt-4">{s.available}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => go("services")} className="btn btn-accent cursor-pointer">View All Services →</button>
          </div>
        </div>
      </section>

      {/* ═══════ WHY CHOOSE US ═══════ */}
      <section className="bg-white section-spacing">
        <div className="site-container">
          <div className="section-header">
            <span className="label text-primary-600">Why Choose Us</span>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">Why Patients <span className="gradient-text">Trust Us</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {i:"👨‍⚕️",t:"Experienced Doctors",d:"Qualified specialists committed to providing the best patient care with years of experience."},
              {i:"🏥",t:"Modern Facilities",d:"State-of-the-art diagnostic and surgical equipment for accurate diagnosis and effective treatment."},
              {i:"💰",t:"Affordable Care",d:"Quality healthcare that is accessible and affordable with transparent, community-friendly pricing."},
              {i:"🚨",t:"24/7 Emergency",d:"Round-the-clock emergency services with rapid response for critical medical situations."},
              {i:"❤️",t:"Patient-First Approach",d:"Every treatment decision is made keeping the patient's well-being as the top priority."},
              {i:"📍",t:"Convenient Location",d:"Centrally located in Vijaynagar Colony, accessible from Masab Tank and surrounding areas."},
            ].map((c,i) => (
              <div key={i} className="card card-padded group hover:-translate-y-1">
                <span className="text-3xl md:text-4xl block mb-5 group-hover:scale-110 transition-transform">{c.i}</span>
                <h3 className="font-semibold text-gray-900 text-base mb-2 group-hover:text-primary-700">{c.t}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="surface-light section-spacing">
        <div className="site-container">
          <div className="section-header">
            <span className="label text-primary-600">Testimonials</span>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">What Our <span className="gradient-text">Patients Say</span></h2>
            <p className="body-md">Based on {hospitalInfo.reviewCount}+ Google Reviews · {hospitalInfo.rating}/5 average rating</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map(r => (
              <div key={r.id} className="card card-padded flex flex-col">
                <div className="flex gap-0.5 mb-4">{Array.from({length:5}).map((_,i) => <span key={i} className={`text-sm ${i < r.rating ? "text-yellow-400" : "text-gray-200"}`}>★</span>)}</div>
                <p className="text-sm text-gray-600 leading-relaxed flex-1 italic">"{r.text}"</p>
                <div className="flex items-center justify-between text-xs text-gray-400 mt-5 pt-4 border-t border-gray-100">
                  <span>— {r.name}</span><span>{r.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ LOCATION ═══════ */}
      <section className="bg-white section-spacing">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="label text-primary-600">Find Us</span>
              <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900 mt-2 mb-8">Conveniently <span className="gradient-text">Located</span></h2>
              <div className="space-y-4">
                {[
                  {i:"📍",t:"Address",c:hospitalInfo.address.full},
                  {i:"📞",t:"Phone",c:hospitalInfo.phoneDisplay,href:`tel:${hospitalInfo.phone}`},
                  {i:"🕐",t:"Hours",c:`OPD: ${hospitalInfo.hours.opd} | Emergency: 24/7`},
                ].map((item,i) => (
                  <div key={i} className="flex items-start gap-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <span className="text-xl flex-shrink-0 mt-0.5">{item.i}</span>
                    <div><p className="font-semibold text-gray-900 text-sm">{item.t}</p>
                      {item.href ? <a href={item.href} className="text-primary-600 text-sm hover:underline">{item.c}</a> : <p className="text-gray-500 text-sm mt-0.5">{item.c}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-8">
                <a href={hospitalInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">📍 Get Directions</a>
                <button onClick={() => go("contact")} className="btn btn-outline cursor-pointer">Contact Us</button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-[320px] md:h-[400px]">
              <iframe src="https://www.google.com/maps?q=Apex+Medical+and+Surgical+Center,+Vijaynagar+Colony,+Hyderabad,+Telangana+500057&output=embed" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" title="Location" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
