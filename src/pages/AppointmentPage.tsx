import { useState } from "react";
import { departments, hospitalInfo } from "../data/hospitalData";

export default function AppointmentPage() {
  const [form, setForm] = useState({ name:"", phone:"", email:"", department:"", date:"", time:"", message:"" });
  const [done, setDone] = useState(false);
  const set = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) => setForm({...form,[e.target.name]:e.target.value});
  const submit = (e: React.FormEvent) => { e.preventDefault(); setDone(true); };
  const times = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM","05:30 PM","06:00 PM","06:30 PM","07:00 PM","07:30 PM","08:00 PM","08:30 PM"];
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate()+1); const min = tomorrow.toISOString().split("T")[0];

  return (
    <>
      <section className="hero-gradient py-16 md:py-24 lg:py-28">
        <div className="site-container text-center">
          <span className="label text-primary-200">Appointment</span>
          <h1 className="heading-xl text-white text-[2rem] sm:text-[2.5rem] md:text-[3rem] mt-3">Book Your <span className="text-accent-300">Appointment</span></h1>
          <p className="text-primary-100 mt-4 max-w-2xl mx-auto text-base md:text-lg">Schedule your visit or call us directly at {hospitalInfo.phoneDisplay}.</p>
        </div>
      </section>

      <section className="surface-light section-spacing">
        <div className="site-container">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              {!done ? (
                <form onSubmit={submit} className="card card-padded !p-8 md:!p-10">
                  <h2 className="heading-md text-xl md:text-2xl text-gray-900 mb-8">Patient Information</h2>
                  <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div><label className="input-label">Full Name *</label><input name="name" value={form.name} onChange={set} required placeholder="Your full name" className="input" /></div>
                    <div><label className="input-label">Phone Number *</label><input name="phone" value={form.phone} onChange={set} required placeholder="+91 XXXXX XXXXX" className="input" /></div>
                  </div>
                  <div className="mb-5"><label className="input-label">Email</label><input name="email" value={form.email} onChange={set} placeholder="your@email.com" className="input" /></div>
                  <div className="mb-5"><label className="input-label">Department *</label><select name="department" value={form.department} onChange={set} required className="input bg-white"><option value="">Select Department</option>{departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
                  <div className="grid md:grid-cols-2 gap-5 mb-5">
                    <div><label className="input-label">Preferred Date *</label><input type="date" name="date" value={form.date} onChange={set} required min={min} className="input" /></div>
                    <div><label className="input-label">Preferred Time *</label><select name="time" value={form.time} onChange={set} required className="input bg-white"><option value="">Select Time</option>{times.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                  </div>
                  <div className="mb-8"><label className="input-label">Reason for Visit</label><textarea name="message" value={form.message} onChange={set} rows={4} placeholder="Briefly describe your symptoms..." className="input resize-none" /></div>
                  <button type="submit" className="btn btn-primary w-full !py-4 !text-base cursor-pointer">📅 Request Appointment</button>
                  <p className="text-xs text-gray-400 mt-4 text-center">* Our staff will call to confirm. For urgent needs, call directly.</p>
                </form>
              ) : (
                <div className="card card-padded !p-10 md:!p-14 text-center border-accent-200">
                  <div className="w-16 h-16 bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl">✅</div>
                  <h2 className="heading-md text-xl md:text-2xl text-gray-900 mb-3">Appointment Request Submitted!</h2>
                  <p className="body-md mb-6">Thank you, <strong>{form.name}</strong>! Request for <strong>{form.department}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong> received.</p>
                  <p className="text-sm text-gray-500 mb-8">We'll call <strong>{form.phone}</strong> to confirm.</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <a href={`tel:${hospitalInfo.phone}`} className="btn btn-primary">📞 Call: {hospitalInfo.phoneDisplay}</a>
                    <button onClick={() => { setDone(false); setForm({name:"",phone:"",email:"",department:"",date:"",time:"",message:""}); }} className="btn btn-outline cursor-pointer">Book Another</button>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-primary-700 text-white rounded-2xl p-6 md:p-7">
                <h3 className="font-bold text-lg mb-5 pb-3 border-b border-primary-600/50">Quick Contact</h3>
                <div className="space-y-4 text-sm">
                  <a href={`tel:${hospitalInfo.phone}`} className="flex items-center gap-3 text-primary-100 hover:text-white transition-colors"><span className="flex-shrink-0">📞</span>{hospitalInfo.phoneDisplay}</a>
                  <a href={`mailto:${hospitalInfo.email}`} className="flex items-center gap-3 text-primary-100 hover:text-white transition-colors"><span className="flex-shrink-0">✉️</span><span className="break-all">{hospitalInfo.email}</span></a>
                  <div className="flex items-start gap-3 text-primary-100"><span className="flex-shrink-0">📍</span><span>{hospitalInfo.address.area}, {hospitalInfo.address.city}</span></div>
                </div>
              </div>
              <div className="card card-padded">
                <h3 className="font-bold text-gray-900 mb-5 pb-3 border-b border-gray-100">⏰ Operating Hours</h3>
                {[{l:"OPD",v:"9 AM – 9 PM",c:"text-gray-900"},{l:"Mon–Sat",v:"Open",c:"text-accent-600"},{l:"Sunday",v:"Emergency Only",c:"text-gray-900"},{l:"Emergency",v:"24/7",c:"text-red-600"}].map((r,i) => (
                  <div key={i} className={`flex justify-between py-3 ${i < 3 ? "border-b border-gray-50" : ""}`}><span className="text-sm text-gray-500">{r.l}</span><span className={`text-sm font-semibold ${r.c}`}>{r.v}</span></div>
                ))}
              </div>
              <div className="bg-gradient-to-br from-accent-50 to-primary-50 rounded-2xl p-6 border border-accent-200">
                <div className="flex gap-0.5 mb-2">{[1,2,3,4,5].map(s => <span key={s} className={`text-lg ${s <= 4 ? "text-yellow-400" : "text-gray-300"}`}>★</span>)}</div>
                <p className="text-2xl font-bold text-gray-900">{hospitalInfo.rating}/5</p>
                <p className="text-sm text-gray-500 mt-1">{hospitalInfo.reviewCount}+ Google Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
