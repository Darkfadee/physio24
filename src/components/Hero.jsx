import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Star, Users, Award, Clock } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&q=90',
    tag: 'Personalised Physiotherapy',
    heading: 'Relieve Pain, Restore',
    heading2: 'Mobility & Strength',
    italic: 'Body Balance',
    sub: 'Advanced solutions designed to reduce pain, improve mobility, and support recovery through personalised physiotherapy programs.',
  },
  {
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1600&q=90',
    tag: 'Expert-Led Recovery Programs',
    heading: 'Personalized Care',
    heading2: 'Designed for You',
    italic: 'Your Recovery',
    sub: 'Step into focused care with treatment programs built around your unique condition, lifestyle, and recovery goals.',
  },
];

const treatmentCards = [
  { title: 'Pain & Recovery Program', tag: 'Orthopedic', overlay: 'bg-teal-800/75', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80' },
  { title: 'Posture & Mobility Program', tag: 'Spinal', overlay: 'bg-slate-800/75', image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&q=80' },
  { title: 'Recovery Program Memberships', tag: 'Sports', overlay: 'bg-cyan-800/75', image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=400&q=80' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const timer = setInterval(() => setCurrent(c => (c + 1) % slides.length), 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">

      {/* ── BACKGROUND IMAGES ── */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={s.image}
              alt=""
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-[8000ms]"
              style={{ transform: i === current ? 'scale(1)' : 'scale(1.05)' }}
              onError={(e) => {
                e.target.parentElement.style.background = 'linear-gradient(135deg, #0a2540 0%, #0d4a40 100%)';
              }}
            />
          </div>
        ))}
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
        {/* Teal tint on far right */}
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-teal-900/30 to-transparent" />
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-52">
        <div className="max-w-2xl xl:max-w-3xl">

          {/* Tag */}
          <div
            className={`inline-flex items-center gap-2 border border-teal-400/40 bg-teal-500/20 backdrop-blur-sm text-teal-200 px-4 py-2 rounded-full text-sm font-semibold mb-7 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          >
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            {slide.tag}
          </div>

          {/* Heading */}
          <h1
            className={`text-5xl md:text-6xl xl:text-[4.5rem] font-black text-white leading-[1.05] mb-2 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            {slide.heading}
            <br />
            <span className="text-teal-300">{slide.heading2}</span>
          </h1>

          {/* Italic serif accent — matches Flexera reference exactly */}
          <div
            className={`mb-7 transition-all duration-700 delay-[200ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <span className="font-serif italic text-teal-200/90 text-4xl md:text-5xl xl:text-[3.2rem] leading-snug">
              {slide.italic}
            </span>
          </div>

          <p
            className={`text-white/70 text-lg leading-relaxed mb-10 max-w-lg transition-all duration-700 delay-[300ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            {slide.sub}
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap items-center gap-4 mb-12 transition-all duration-700 delay-[400ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          >
            <button
              onClick={() => scrollTo('#appointment')}
              className="group flex items-center gap-2.5 bg-teal-500 hover:bg-teal-400 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-2xl shadow-teal-500/40 hover:shadow-teal-400/60 hover:-translate-y-1 text-base"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#services')}
              className="flex items-center gap-3 text-white/80 hover:text-white font-semibold transition-colors group"
            >
              <span className="w-12 h-12 rounded-full border-2 border-white/30 group-hover:border-teal-400 flex items-center justify-center transition-all group-hover:bg-teal-500/20">
                <Play className="w-4 h-4 ml-0.5" />
              </span>
              Explore Services
            </button>
          </div>

          {/* Trust badges row */}
          <div
            className={`flex flex-wrap gap-x-6 gap-y-2 transition-all duration-700 delay-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          >
            {['HCPC Registered Therapists', 'Free Initial Consultation', 'Same-Week Appointments'].map(b => (
              <span key={b} className="text-white/55 text-sm font-medium flex items-center gap-1.5">
                <span className="text-teal-400">✓</span> {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── FLOATING STAT CARDS — top right ── */}
      <div className="absolute right-6 lg:right-10 top-32 hidden xl:flex flex-col gap-4 z-20">
        {[
          { icon: <Users className="w-5 h-5 text-white" />, bg: 'bg-teal-600', val: '3K+', label: 'Patients Treated', delay: '0s' },
          { icon: <Award className="w-5 h-5 text-white" />, bg: 'bg-amber-500', val: '10+', label: 'Years Experience', delay: '1.2s' },
          { icon: <Clock className="w-5 h-5 text-white" />, bg: 'bg-green-600', val: 'Today', label: 'Slots Available', delay: '0.7s' },
        ].map((c, i) => (
          <div
            key={i}
            className="glass rounded-2xl px-5 py-4"
            style={{ animation: `float ${3.5 + i * 0.5}s ease-in-out infinite`, animationDelay: c.delay }}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${c.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>{c.icon}</div>
              <div>
                <div className="text-white font-black text-xl leading-none">{c.val}</div>
                <div className="text-white/55 text-xs mt-0.5">{c.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── TREATMENT MINI-CARDS — bottom strip ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:grid grid-cols-3 gap-4 max-w-2xl">
            {treatmentCards.map((card) => (
              <button
                key={card.title}
                onClick={() => scrollTo('#services')}
                className="group relative rounded-t-2xl overflow-hidden h-32 shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <div className={`absolute inset-0 ${card.overlay} group-hover:opacity-90 transition-opacity`} />
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <span className="text-teal-300 text-xs font-semibold mb-0.5">{card.tag}</span>
                  <span className="text-white font-bold text-sm leading-tight">{card.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── SLIDE DOTS ── */}
      <div className="absolute bottom-8 right-8 z-30 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${i === current ? 'w-7 h-2.5 bg-teal-400' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'}`}
          />
        ))}
      </div>

      {/* ── PATIENT REVIEWS — bottom left ── */}
      <div className="absolute bottom-10 left-4 sm:left-8 z-30 hidden sm:flex items-center gap-3">
        <div className="flex -space-x-2">
          {[[44,'women'],[32,'men'],[68,'women'],[56,'men']].map(([n,g], i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-black/40 overflow-hidden bg-teal-700">
              <img src={`https://randomuser.me/api/portraits/${g}/${n}.jpg`} alt="" className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none'; }} />
            </div>
          ))}
        </div>
        <div>
          <div className="flex gap-0.5 text-yellow-400">{[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}</div>
          <span className="text-white/55 text-xs">500+ Happy Patients</span>
        </div>
      </div>
    </section>
  );
}
