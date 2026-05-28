import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, ChevronRight, CheckCircle, MapPin, Stethoscope } from 'lucide-react';

const services = [
  'Orthopedic Physiotherapy',
  'Sports Injury Rehab',
  'Neurological Rehab',
  'Post-Surgical Rehab',
  'Pediatric Physiotherapy',
  'Geriatric Care',
  'Manual Therapy',
  'Dry Needling',
  "Women's Health Physio",
  'Other / Consultation',
];

const timeSlots = [
  '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM',
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
];

const therapists = [
  { name: 'Dr. Sarah Chen', title: 'Orthopedic Specialist', available: true, avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Dr. Marcus Webb', title: 'Sports Physiotherapist', available: true, avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Dr. Priya Sharma', title: 'Neurological Rehab', available: false, avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { name: 'Dr. James O\'Brien', title: 'Manual Therapist', available: true, avatar: 'https://randomuser.me/api/portraits/men/56.jpg' },
];

const steps = ['Service', 'Schedule', 'Details', 'Confirm'];

export default function Appointment() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    service: '',
    therapist: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
    visitType: 'in-clinic',
  });

  const updateForm = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const canProceed = () => {
    if (step === 0) return form.service;
    if (step === 1) return form.date && form.time;
    if (step === 2) return form.name && form.email && form.phone;
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Get next 14 days
  const getDates = () => {
    const dates = [];
    for (let i = 1; i <= 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  const formatDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const formatDay = (d) => d.toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <section id="appointment" className="py-24 bg-gradient-to-br from-gray-50 to-teal-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: Info */}
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <Calendar className="w-4 h-4" />
              Easy Online Booking
            </div>
            <h2 className="section-heading mb-4">
              Book Your
              <br />
              <span className="gradient-text font-serif italic">Appointment</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Schedule your session with our expert physiotherapists in just a few clicks. We'll confirm your appointment within minutes.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-10">
              {[
                { icon: <Clock className="w-5 h-5 text-teal-600" />, title: 'Flexible Scheduling', desc: 'Morning & evening slots available, 6 days a week' },
                { icon: <MapPin className="w-5 h-5 text-teal-600" />, title: 'In-Clinic or Home Visits', desc: 'We come to you, or visit our state-of-the-art clinic' },
                { icon: <Stethoscope className="w-5 h-5 text-teal-600" />, title: 'Expert Therapists', desc: 'All therapists are HCPC registered specialists' },
                { icon: <CheckCircle className="w-5 h-5 text-teal-600" />, title: 'Free Initial Consultation', desc: 'First appointment includes a full assessment at no extra cost' },
              ].map((b) => (
                <div key={b.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{b.title}</div>
                    <div className="text-gray-500 text-sm">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div className="bg-teal-600 rounded-3xl p-6 text-white">
              <div className="font-bold text-lg mb-2">Prefer to call?</div>
              <p className="text-teal-100 text-sm mb-4">Our team is available Mon–Sat, 8am–6pm to book your appointment.</p>
              <a href="tel:+1234567890" className="flex items-center gap-3 bg-white/20 hover:bg-white/30 rounded-2xl px-4 py-3 transition-colors">
                <Phone className="w-5 h-5" />
                <span className="font-bold">+1 (234) 567-890</span>
              </a>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div>
            {submitted ? (
              <div className="bg-white rounded-3xl shadow-2xl shadow-teal-100/50 p-10 text-center">
                <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-teal-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Appointment Requested!</h3>
                <p className="text-gray-500 mb-6">
                  Thank you, <strong>{form.name}</strong>! We've received your request for <strong>{form.service}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong>.
                  <br /><br />
                  You'll receive a confirmation email at <strong>{form.email}</strong> within the next 15 minutes.
                </p>
                <div className="bg-teal-50 rounded-2xl p-4 mb-6 text-left">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-teal-600" />
                    <span><strong>{form.date}</strong> at <strong>{form.time}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 mt-2">
                    <Stethoscope className="w-4 h-4 text-teal-600" />
                    <span><strong>{form.service}</strong></span>
                  </div>
                </div>
                <button
                  onClick={() => { setSubmitted(false); setStep(0); setForm({ service: '', therapist: '', date: '', time: '', name: '', email: '', phone: '', notes: '', visitType: 'in-clinic' }); }}
                  className="btn-outline w-full"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-2xl shadow-teal-100/50 overflow-hidden">
                {/* Progress Steps */}
                <div className="bg-gradient-to-r from-teal-600 to-teal-700 p-6">
                  <div className="flex items-center justify-between">
                    {steps.map((s, i) => (
                      <React.Fragment key={s}>
                        <div className="flex flex-col items-center gap-1">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                            i < step ? 'bg-white text-teal-600' :
                            i === step ? 'bg-white text-teal-600 ring-4 ring-white/30' :
                            'bg-white/20 text-white/60'
                          }`}>
                            {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
                          </div>
                          <span className={`text-xs font-medium ${i <= step ? 'text-white' : 'text-white/50'}`}>{s}</span>
                        </div>
                        {i < steps.length - 1 && (
                          <div className={`flex-1 h-0.5 mx-2 transition-all duration-500 ${i < step ? 'bg-white' : 'bg-white/20'}`} />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="p-8">
                  {/* Step 0: Service Selection */}
                  {step === 0 && (
                    <div>
                      <h3 className="text-xl font-black text-gray-900 mb-2">Select a Service</h3>
                      <p className="text-gray-500 text-sm mb-6">Choose the type of physiotherapy you need.</p>

                      {/* Visit Type */}
                      <div className="flex gap-3 mb-6">
                        {['in-clinic', 'home-visit'].map((type) => (
                          <button
                            key={type}
                            onClick={() => updateForm('visitType', type)}
                            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold border-2 transition-all capitalize ${
                              form.visitType === type
                                ? 'border-teal-500 bg-teal-50 text-teal-700'
                                : 'border-gray-200 text-gray-500 hover:border-teal-300'
                            }`}
                          >
                            {type.replace('-', ' ')}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {services.map((s) => (
                          <button
                            key={s}
                            onClick={() => updateForm('service', s)}
                            className={`text-left p-4 rounded-2xl border-2 text-sm font-medium transition-all duration-200 ${
                              form.service === s
                                ? 'border-teal-500 bg-teal-50 text-teal-700'
                                : 'border-gray-100 text-gray-600 hover:border-teal-200 hover:bg-teal-50/50'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>

                      {/* Therapist Selection */}
                      <div className="mt-6">
                        <p className="text-sm font-semibold text-gray-700 mb-3">Preferred Therapist (optional)</p>
                        <div className="grid grid-cols-2 gap-3">
                          {therapists.map((t) => (
                            <button
                              key={t.name}
                              onClick={() => t.available && updateForm('therapist', t.name)}
                              disabled={!t.available}
                              className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${
                                !t.available ? 'opacity-50 cursor-not-allowed border-gray-100' :
                                form.therapist === t.name ? 'border-teal-500 bg-teal-50' : 'border-gray-100 hover:border-teal-200'
                              }`}
                            >
                              <div className="relative">
                                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover"
                                  onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0d9488&color=fff`; }} />
                                <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${t.available ? 'bg-green-400' : 'bg-gray-300'}`} />
                              </div>
                              <div className="text-left min-w-0">
                                <div className="text-xs font-bold text-gray-800 truncate">{t.name.split(' ').slice(-1)[0]}</div>
                                <div className="text-xs text-gray-500 truncate">{t.title.split(' ')[0]}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 1: Date & Time */}
                  {step === 1 && (
                    <div>
                      <h3 className="text-xl font-black text-gray-900 mb-2">Pick a Date & Time</h3>
                      <p className="text-gray-500 text-sm mb-6">Choose your preferred appointment slot.</p>

                      {/* Date Picker */}
                      <div className="mb-6">
                        <p className="text-sm font-semibold text-gray-700 mb-3">Select Date</p>
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                          {getDates().map((d) => {
                            const dateStr = d.toISOString().split('T')[0];
                            const isWeekend = d.getDay() === 0 || d.getDay() === 6;
                            return (
                              <button
                                key={dateStr}
                                onClick={() => !isWeekend && updateForm('date', formatDate(d))}
                                disabled={isWeekend}
                                className={`flex-shrink-0 w-14 py-3 rounded-2xl text-center border-2 transition-all ${
                                  isWeekend ? 'opacity-30 cursor-not-allowed border-gray-100' :
                                  form.date === formatDate(d) ? 'border-teal-500 bg-teal-600 text-white' :
                                  'border-gray-200 hover:border-teal-300 text-gray-700'
                                }`}
                              >
                                <div className="text-xs font-medium">{formatDay(d)}</div>
                                <div className="text-sm font-black mt-0.5">{d.getDate()}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time Slots */}
                      {form.date && (
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-3">Available Times for {form.date}</p>
                          <div className="grid grid-cols-4 gap-2">
                            {timeSlots.map((slot, i) => {
                              const unavailable = [2, 5, 9, 13].includes(i);
                              return (
                                <button
                                  key={slot}
                                  onClick={() => !unavailable && updateForm('time', slot)}
                                  disabled={unavailable}
                                  className={`py-2.5 rounded-xl text-xs font-semibold border-2 transition-all ${
                                    unavailable ? 'opacity-30 cursor-not-allowed border-gray-100 text-gray-400' :
                                    form.time === slot ? 'border-teal-500 bg-teal-600 text-white' :
                                    'border-gray-200 hover:border-teal-300 text-gray-700'
                                  }`}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 2: Personal Details */}
                  {step === 2 && (
                    <div>
                      <h3 className="text-xl font-black text-gray-900 mb-2">Your Details</h3>
                      <p className="text-gray-500 text-sm mb-6">We need a few details to confirm your booking.</p>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="text"
                              value={form.name}
                              onChange={(e) => updateForm('name', e.target.value)}
                              placeholder="John Doe"
                              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-gray-800 transition-colors"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="email"
                                value={form.email}
                                onChange={(e) => updateForm('email', e.target.value)}
                                placeholder="john@email.com"
                                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-gray-800 transition-colors"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone *</label>
                            <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="tel"
                                value={form.phone}
                                onChange={(e) => updateForm('phone', e.target.value)}
                                placeholder="+1 (234) 567-890"
                                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-gray-800 transition-colors"
                              />
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Notes</label>
                          <textarea
                            value={form.notes}
                            onChange={(e) => updateForm('notes', e.target.value)}
                            placeholder="Any specific concerns, medical history, or questions..."
                            rows={4}
                            className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none text-gray-800 transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Confirm */}
                  {step === 3 && (
                    <div>
                      <h3 className="text-xl font-black text-gray-900 mb-2">Confirm Booking</h3>
                      <p className="text-gray-500 text-sm mb-6">Review your appointment details before confirming.</p>

                      <div className="bg-gray-50 rounded-2xl p-6 space-y-4 mb-6">
                        {[
                          { icon: <Stethoscope className="w-4 h-4 text-teal-600" />, label: 'Service', val: form.service },
                          { icon: <Calendar className="w-4 h-4 text-teal-600" />, label: 'Date', val: form.date },
                          { icon: <Clock className="w-4 h-4 text-teal-600" />, label: 'Time', val: form.time },
                          { icon: <User className="w-4 h-4 text-teal-600" />, label: 'Name', val: form.name },
                          { icon: <Mail className="w-4 h-4 text-teal-600" />, label: 'Email', val: form.email },
                          { icon: <Phone className="w-4 h-4 text-teal-600" />, label: 'Phone', val: form.phone },
                          ...(form.therapist ? [{ icon: <User className="w-4 h-4 text-teal-600" />, label: 'Therapist', val: form.therapist }] : []),
                          { icon: <MapPin className="w-4 h-4 text-teal-600" />, label: 'Visit Type', val: form.visitType.replace('-', ' ') },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                              {item.icon}
                              {item.label}
                            </div>
                            <div className="font-semibold text-gray-800 text-sm capitalize">{item.val}</div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-start gap-3 bg-teal-50 border border-teal-200 rounded-2xl p-4 mb-2">
                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-teal-800">
                          Your first appointment includes a free comprehensive assessment. A confirmation will be sent to <strong>{form.email}</strong>.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex gap-3 mt-8">
                    {step > 0 && (
                      <button
                        onClick={() => setStep(s => s - 1)}
                        className="flex-1 py-3.5 rounded-2xl border-2 border-gray-200 text-gray-700 font-bold hover:border-gray-300 transition-colors"
                      >
                        Back
                      </button>
                    )}
                    {step < 3 ? (
                      <button
                        onClick={() => setStep(s => s + 1)}
                        disabled={!canProceed()}
                        className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white transition-all duration-300 ${
                          canProceed()
                            ? 'bg-teal-600 hover:bg-teal-700 hover:shadow-lg hover:-translate-y-0.5'
                            : 'bg-gray-200 cursor-not-allowed text-gray-400'
                        }`}
                      >
                        Continue
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmit}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white bg-teal-600 hover:bg-teal-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                      >
                        Confirm Appointment
                        <CheckCircle className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
