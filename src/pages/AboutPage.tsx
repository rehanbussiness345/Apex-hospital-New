import { hospitalInfo } from "../data/hospitalData";

interface Props { onNavigate: (p: string) => void; }

export default function AboutPage({ onNavigate }: Props) {
  const go = (p: string) => { onNavigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">About Us</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">About <span className="text-accent-300">Apex Medical & Surgical Center</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Serving the Hyderabad community with compassion and clinical excellence.</p>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white section-spacing">
        <div className="site-container grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900 mb-6">Who <span className="gradient-text">We Are</span></h2>
            <div className="space-y-5 body-md">{[hospitalInfo.about.overview, "Located in the heart of Vijaynagar Colony, opposite Shahed's Tutorial, our center has earned the trust of the local community with a stellar 4.8/5 rating from over 152 patient reviews on Google. We believe in making quality healthcare accessible and affordable for everyone.", "Our commitment to clinical excellence, combined with a compassionate approach to patient care, has made us one of the most trusted medical facilities in the Vijaynagar Colony and greater Masab Tank area of Hyderabad."].map((t,i) => <p key={i}>{t}</p>)}</div>
          </div>
          <div className="relative">
            <img src="https://images.pexels.com/photos/5452196/pexels-photo-5452196.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Medical team" className="rounded-2xl shadow-lg w-full h-[380px] md:h-[440px] object-cover" />
            <div className="absolute bottom-5 right-5 bg-primary-700 text-white rounded-xl px-6 py-4 shadow-xl"><p className="text-2xl font-bold">{hospitalInfo.rating}★</p><p className="text-primary-100 text-sm mt-0.5">{hospitalInfo.reviewCount}+ Reviews</p></div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="surface-light section-spacing">
        <div className="site-container grid md:grid-cols-2 gap-6 md:gap-8">
          {[{icon:"🎯",title:"Our Mission",text:hospitalInfo.about.mission,border:"border-primary-100"},{icon:"🔭",title:"Our Vision",text:hospitalInfo.about.vision,border:"border-accent-100"}].map((c,i) => (
            <div key={i} className={`card card-padded ${c.border}`}>
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mb-6 text-2xl">{c.icon}</div>
              <h3 className="heading-md text-xl md:text-2xl text-gray-900 mb-4">{c.title}</h3>
              <p className="body-md">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white section-spacing">
        <div className="site-container">
          <div className="section-header">
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">Our Core <span className="gradient-text">Values</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{i:"❤️",v:"Patient-First Approach",d:"Every decision we make prioritizes the well-being and comfort of our patients."},{i:"🏆",v:"Clinical Excellence",d:"We strive for the highest standards in medical diagnosis, treatment, and care."},{i:"🤝",v:"Compassionate Care",d:"We treat every patient with empathy, dignity, and respect they deserve."},{i:"💰",v:"Affordability",d:"Quality healthcare should be accessible to all, regardless of financial status."},{i:"🔒",v:"Integrity & Transparency",d:"Honest communication and transparent practices build lasting trust."},{i:"📈",v:"Continuous Improvement",d:"We continuously invest in upgrading our skills, knowledge, and facilities."}].map((c,i) => (
              <div key={i} className="card card-padded group hover:-translate-y-1">
                <span className="text-3xl block mb-4 group-hover:scale-110 transition-transform">{c.i}</span>
                <h4 className="font-semibold text-gray-900 mb-2">{c.v}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="surface-dark section-spacing text-white">
        <div className="site-container">
          <div className="section-header"><h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-white">Our <span className="text-accent-300">Infrastructure</span></h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{i:"🏥",t:"Operation Theatre",d:"Well-equipped OT with modern surgical instruments"},{i:"🔬",t:"Diagnostic Lab",d:"In-house pathology and diagnostic laboratory"},{i:"📷",t:"Imaging Services",d:"X-Ray, Ultrasound, and ECG facilities"},{i:"💊",t:"In-House Pharmacy",d:"Convenient access to prescribed medications"},{i:"🛏️",t:"Patient Rooms",d:"Clean and comfortable patient care rooms"},{i:"🚨",t:"Emergency Unit",d:"24/7 emergency response and trauma care"},{i:"🩺",t:"Consultation Rooms",d:"Private OPD consultation chambers"},{i:"🧹",t:"Sterile Environment",d:"Strict hygiene and sterilization protocols"}].map((c,i) => (
              <div key={i} className="bg-white/[0.06] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.1] transition-all">
                <span className="text-3xl block mb-3">{c.i}</span><h4 className="font-semibold text-white text-[15px] mb-1">{c.t}</h4><p className="text-primary-200 text-sm">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white section-spacing">
        <div className="site-container max-w-3xl text-center">
          <h2 className="heading-lg text-[1.5rem] md:text-[2rem] text-gray-900 mb-4">Ready to Experience Quality Healthcare?</h2>
          <p className="body-md mb-8">Book your appointment today or call us for any medical inquiries.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button onClick={() => go("appointment")} className="btn btn-primary cursor-pointer">📅 Book Appointment</button>
            <a href={`tel:${hospitalInfo.phone}`} className="btn btn-outline">📞 Call: {hospitalInfo.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <div className="bg-gray-50 border-t border-gray-100 py-4"><div className="site-container"><p className="text-[11px] text-gray-400 text-center">Information sourced from publicly available data including Google Maps, Google Reviews, and public directories. Please verify all information directly with the hospital.</p></div></div>
    </>
  );
}
