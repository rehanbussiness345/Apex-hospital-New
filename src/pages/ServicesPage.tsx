import { services, healthPackages, hospitalInfo } from "../data/hospitalData";

interface Props { onNavigate: (p: string) => void; }

export default function ServicesPage({ onNavigate }: Props) {
  const go = (p: string) => { onNavigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">Our Services</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">Medical <span className="text-accent-300">Services</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Comprehensive medical services designed to meet all your healthcare needs.</p>
        </div>
      </section>

      <section className="bg-white section-spacing">
        <div className="site-container">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map(s => (
              <div key={s.id} className="card group">
                {s.image && <div className="h-48 overflow-hidden"><img src={s.image} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>}
                <div className="p-6 md:p-7">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl md:text-4xl flex-shrink-0 mt-0.5">{s.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <h3 className="font-bold text-gray-900 text-lg">{s.name}</h3>
                        <span className="text-xs bg-accent-50 text-accent-600 px-3 py-1 rounded-full font-medium border border-accent-100 whitespace-nowrap self-start">{s.available}</span>
                      </div>
                      <p className="body-md !text-sm">{s.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Packages */}
      <section className="surface-light section-spacing">
        <div className="site-container">
          <div className="section-header">
            <span className="label text-primary-600">Preventive Care</span>
            <h2 className="heading-lg text-[1.75rem] md:text-[2.25rem] text-gray-900">Health Checkup <span className="gradient-text">Packages</span></h2>
            <p className="body-md">Prevention is better than cure. Get regular health screenings.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthPackages.map((pkg,i) => (
              <div key={i} className="card card-padded flex flex-col group hover:-translate-y-1">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-primary-700">{pkg.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{pkg.description}</p>
                  <ul className="space-y-2.5">
                    {pkg.tests.map((t,j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-accent-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-5 mt-5 border-t border-gray-100">
                  <p className="text-primary-700 font-semibold text-sm mb-3">{pkg.price}</p>
                  <button onClick={() => go("appointment")} className="btn btn-primary w-full !text-sm cursor-pointer">Book Package</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="bg-red-600 text-white">
        <div className="site-container py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span className="text-4xl animate-pulse hidden md:block">🚨</span>
            <div><h3 className="text-xl font-bold">🚨 Emergency? Call Now!</h3><p className="text-red-100 text-sm mt-1">Our emergency team is available 24/7 for immediate assistance.</p></div>
          </div>
          <a href={`tel:${hospitalInfo.phone}`} className="btn btn-white !text-red-600 font-bold text-lg flex-shrink-0">📞 {hospitalInfo.phoneDisplay}</a>
        </div>
      </section>
    </>
  );
}
