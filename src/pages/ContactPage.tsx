import { useState } from "react";
import { hospitalInfo } from "../data/hospitalData";

export default function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", subject:"", message:"" });
  const [done, setDone] = useState(false);
  const set = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => setForm({...form,[e.target.name]:e.target.value});
  const submit = (e: React.FormEvent) => { e.preventDefault(); setDone(true); };

  return (
    <>
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">Contact Us</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">Get in <span className="text-accent-300">Touch</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Reach out for appointments, inquiries, or any assistance.</p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="bg-white border-b border-gray-100">
        <div className="site-container py-10 md:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {i:"📍",t:"Address",lines:[hospitalInfo.address.street, `${hospitalInfo.address.area}`, `${hospitalInfo.address.city}, ${hospitalInfo.address.state} ${hospitalInfo.address.pincode}`],bg:"bg-primary-50 border-primary-100"},
              {i:"📞",t:"Phone",lines:[hospitalInfo.phoneDisplay],sub:"24/7 for emergencies",href:`tel:${hospitalInfo.phone}`,bg:"bg-accent-50 border-accent-100"},
              {i:"✉️",t:"Email",lines:[hospitalInfo.email],href:`mailto:${hospitalInfo.email}`,bg:"bg-blue-50 border-blue-100"},
              {i:"🕐",t:"Hours",lines:["OPD: Mon–Sat 9AM–9PM","Emergency: 24/7"],bg:"bg-purple-50 border-purple-100"},
            ].map((c,i) => (
              <div key={i} className={`rounded-2xl p-6 text-center border ${c.bg} hover:shadow-md transition-shadow`}>
                <span className="text-3xl md:text-4xl block mb-3">{c.i}</span>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{c.t}</h3>
                {c.lines.map((l,j) => c.href && j === 0 ? <a key={j} href={c.href} className="text-primary-600 text-sm font-semibold hover:underline block break-all">{l}</a> : <p key={j} className="text-sm text-gray-600">{l}</p>)}
                {c.sub && <p className="text-xs text-gray-400 mt-1">{c.sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="surface-light section-spacing">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
            <div>
              <h2 className="heading-md text-xl md:text-2xl text-gray-900 mb-6">Send Us a <span className="gradient-text">Message</span></h2>
              {!done ? (
                <form onSubmit={submit} className="card card-padded">
                  <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div><label className="input-label">Your Name *</label><input name="name" value={form.name} onChange={set} required placeholder="Full name" className="input" /></div>
                    <div><label className="input-label">Phone *</label><input name="phone" value={form.phone} onChange={set} required placeholder="+91 XXXXX XXXXX" className="input" /></div>
                  </div>
                  <div className="mb-5"><label className="input-label">Email</label><input name="email" value={form.email} onChange={set} placeholder="your@email.com" className="input" /></div>
                  <div className="mb-5"><label className="input-label">Subject *</label><select name="subject" value={form.subject} onChange={set} required className="input bg-white"><option value="">Select Subject</option>{["General Inquiry","Appointment","Insurance Query","Feedback","Other"].map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                  <div className="mb-6"><label className="input-label">Message *</label><textarea name="message" value={form.message} onChange={set} required rows={5} placeholder="Write your message here..." className="input resize-none" /></div>
                  <button type="submit" className="btn btn-primary w-full cursor-pointer">Send Message →</button>
                </form>
              ) : (
                <div className="card card-padded !p-10 text-center border-accent-200">
                  <div className="w-14 h-14 bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✅</div>
                  <h3 className="font-bold text-gray-900 text-xl mb-2">Message Sent!</h3>
                  <p className="text-sm text-gray-500 mb-6">Thank you, {form.name}! We'll respond shortly.</p>
                  <button onClick={() => { setDone(false); setForm({name:"",email:"",phone:"",subject:"",message:""}); }} className="text-primary-600 font-semibold text-sm hover:underline cursor-pointer">Send Another →</button>
                </div>
              )}
            </div>

            <div>
              <h2 className="heading-md text-xl md:text-2xl text-gray-900 mb-6">Find <span className="gradient-text">Us</span></h2>
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-[320px] md:h-[380px] mb-6">
                <iframe src="https://www.google.com/maps?q=Apex+Medical+and+Surgical+Center,+Vijaynagar+Colony,+Hyderabad,+Telangana+500057&output=embed" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" title="Location" />
              </div>
              <div className="card card-padded">
                <h3 className="font-bold text-gray-900 mb-5 pb-3 border-b border-gray-100 flex items-center gap-2"><span className="text-lg">🗺️</span>How to Reach Us</h3>
                <div className="space-y-3">
                  {[{s:"1",t:<><strong>From Masab Tank:</strong> Via Potti Sriramulu Nagar road (1-2 km).</>},{s:"2",t:<><strong>From Mehdipatnam:</strong> Via Vijaynagar Colony road (3 km).</>},{s:"3",t:<><strong>Landmark:</strong> Opposite Shahed's Tutorial, APHB Colony.</>}].map((d,i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{d.s}</span>
                      <p className="text-sm text-gray-600">{d.t}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-gray-100">
                  <h4 className="label text-gray-700 mb-3">Nearby Landmarks</h4>
                  <div className="flex flex-wrap gap-2">{hospitalInfo.nearbyLandmarks.map((l,i) => <span key={i} className="bg-gray-50 text-gray-600 px-3 py-1.5 rounded-lg text-xs border border-gray-200">{l}</span>)}</div>
                </div>
                <a href={hospitalInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 !text-sm">🗺️ Open in Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
