import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import DoctorsPage from "./pages/DoctorsPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import ServicesPage from "./pages/ServicesPage";
import AppointmentPage from "./pages/AppointmentPage";
import PatientResourcesPage from "./pages/PatientResourcesPage";
import ContactPage from "./pages/ContactPage";
import { hospitalInfo } from "./data/hospitalData";

function App() {
  const [page, setPage] = useState("home");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t: Record<string,string> = {
      home: `${hospitalInfo.name} | Multi-Specialty Hospital in Vijaynagar Colony, Hyderabad`,
      about: `About Us | ${hospitalInfo.name}`,
      doctors: `Our Doctors | ${hospitalInfo.name}`,
      departments: `Departments | ${hospitalInfo.name}`,
      services: `Services | ${hospitalInfo.name}`,
      appointment: `Book Appointment | ${hospitalInfo.name}`,
      "patient-resources": `Patient Resources | ${hospitalInfo.name}`,
      contact: `Contact Us | ${hospitalInfo.name}`,
    };
    document.title = t[page] || t.home;
  }, [page]);

  const render = () => {
    switch (page) {
      case "home": return <HomePage onNavigate={setPage} />;
      case "about": return <AboutPage onNavigate={setPage} />;
      case "doctors": return <DoctorsPage onNavigate={setPage} />;
      case "departments": return <DepartmentsPage onNavigate={setPage} />;
      case "services": return <ServicesPage onNavigate={setPage} />;
      case "appointment": return <AppointmentPage />;
      case "patient-resources": return <PatientResourcesPage onNavigate={setPage} />;
      case "contact": return <ContactPage />;
      default: return <HomePage onNavigate={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={page} onNavigate={setPage} />
      <main>{render()}</main>
      <Footer onNavigate={setPage} />

      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 bg-primary-700 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-800 transition-all anim-fade cursor-pointer"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
        </button>
      )}

      {/* Mobile call FAB */}
      <div className="fixed bottom-6 left-6 z-50 md:hidden">
        <a href={`tel:${hospitalInfo.phone}`} className="w-12 h-12 bg-accent-500 text-white rounded-full shadow-xl flex items-center justify-center" aria-label="Call">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
        </a>
      </div>
    </div>
  );
}

export default App;
