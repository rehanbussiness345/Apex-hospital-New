import { departments, hospitalInfo } from "../data/hospitalData";

interface Props { onNavigate: (p: string) => void; }

const Check = () => <svg className="check-icon" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;

export default function DepartmentsPage({ onNavigate }: Props) {
  const go = (p: string) => { onNavigate(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">Our Departments</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">Medical <span className="text-accent-300">Departments</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Comprehensive healthcare across multiple specialties, all under one roof.</p>
        </div>
      </section>

      <section className="surface-light section-spacing">
        <div className="site-container space-y-8">
          {departments.map(dept => (
            <div key={dept.id} className="card overflow-hidden">
              <div className="grid md:grid-cols-3">
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 p-8 md:p-10 flex flex-col justify-center items-center text-center border-b md:border-b-0 md:border-r border-gray-100">
                  <span className="text-5xl md:text-6xl mb-4">{dept.icon}</span>
                  <h3 className="heading-md text-xl md:text-2xl text-gray-900">{dept.name}</h3>
                </div>
                <div className="md:col-span-2 p-8 md:p-10">
                  <p className="body-md mb-6">{dept.description}</p>
                  <h4 className="label text-primary-700 mb-4 pb-2 border-b border-gray-100">Services Offered</h4>
                  <div className="grid sm:grid-cols-2 gap-3 mb-8">
                    {dept.services.map((s,i) => <div key={i} className="flex items-center gap-2.5"><Check /><span className="text-sm text-gray-600">{s}</span></div>)}
                  </div>
                  <button onClick={() => go("appointment")} className="btn btn-primary cursor-pointer !text-sm">Book Consultation →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white section-spacing !py-16">
        <div className="site-container max-w-3xl text-center">
          <h2 className="heading-md text-xl md:text-2xl text-gray-900 mb-4">Need Help Choosing the Right Department?</h2>
          <p className="body-md mb-6">Our reception team can guide you to the right specialist based on your symptoms.</p>
          <a href={`tel:${hospitalInfo.phone}`} className="btn btn-primary">📞 Call Us: {hospitalInfo.phoneDisplay}</a>
        </div>
      </section>
    </>
  );
}
