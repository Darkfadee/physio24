import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Marathon Runner',
    text: 'After my ACL surgery, I was told I might never run again. The team at PhysioCore changed that completely. Their sports rehab program was exceptional—I ran my first marathon 9 months post-op. I genuinely could not have done it without them.',
    rating: 5,
    condition: 'ACL Rehabilitation',
    timeframe: 'Full recovery in 9 months',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
  },
  {
    name: 'Robert Chen',
    role: 'Office Professional',
    text: 'I\'d had chronic lower back pain for 3 years before coming here. Three months later, I\'m pain-free for the first time since I can remember. Dr. Webb\'s approach is holistic and the results speak for themselves.',
    rating: 5,
    condition: 'Chronic Back Pain',
    timeframe: 'Pain-free in 3 months',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    name: 'Linda Okafor',
    role: 'Retired Teacher, 68',
    text: 'I was falling frequently and terrified of becoming dependent. The geriatric team built my confidence back step by step. I\'m now walking independently, going to the market, and even doing gentle yoga. Life-changing.',
    rating: 5,
    condition: 'Geriatric Balance Rehab',
    timeframe: 'Significant improvement in 6 weeks',
    avatar: 'https://randomuser.me/api/portraits/women/62.jpg',
  },
  {
    name: 'James Parker',
    role: 'Construction Worker',
    text: 'Frozen shoulder had put me out of work for months. The manual therapy and targeted exercises at PhysioCore restored my shoulder mobility completely. Back to work in 8 weeks and stronger than before.',
    rating: 5,
    condition: 'Frozen Shoulder',
    timeframe: 'Full mobility in 8 weeks',
    avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
  },
  {
    name: 'Maria González',
    role: 'Mother of 3',
    text: 'Post-delivery pelvic floor issues were affecting my quality of life so much. The women\'s health physio was incredibly understanding and skilled. Three months of treatment and I feel like myself again. Truly grateful.',
    rating: 5,
    condition: "Women's Health Physio",
    timeframe: 'Recovered in 3 months',
    avatar: 'https://randomuser.me/api/portraits/women/54.jpg',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const prev = () => { setAutoPlay(false); setCurrent(c => (c - 1 + testimonials.length) % testimonials.length); };
  const next = () => { setAutoPlay(false); setCurrent(c => (c + 1) % testimonials.length); };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Star className="w-4 h-4 fill-current" />
            Patient Stories
          </div>
          <h2 className="section-heading">
            Real People,
            <br />
            <span className="font-serif italic text-teal-600">Real Recovery</span>
          </h2>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl p-8 md:p-12 border border-teal-100 transition-all duration-500">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center opacity-50">
              <Quote className="w-8 h-8 text-teal-600" />
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow-lg"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0d9488&color=fff&size=80`;
                    }}
                  />
                  <div className="absolute -bottom-2 -right-2 bg-teal-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    Verified
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-5 h-5 ${i <= t.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>

                <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{t.text}"
                </blockquote>

                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <div className="font-black text-gray-900 text-lg">{t.name}</div>
                    <div className="text-gray-500 text-sm">{t.role}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">{t.condition}</span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">✓ {t.timeframe}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button onClick={prev} className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-teal-500 hover:text-teal-600 transition-all hover:bg-teal-50">
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAutoPlay(false); setCurrent(i); }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current ? 'w-8 h-2.5 bg-teal-600' : 'w-2.5 h-2.5 bg-gray-300 hover:bg-teal-300'
                  }`}
                />
              ))}
            </div>

            <button onClick={next} className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-teal-500 hover:text-teal-600 transition-all hover:bg-teal-50">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-5 gap-3 max-w-xl mx-auto mt-8">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => { setAutoPlay(false); setCurrent(i); }}
              className={`rounded-xl overflow-hidden transition-all duration-300 ${
                i === current ? 'ring-3 ring-teal-500 ring-offset-2 scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-full aspect-square object-cover"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0d9488&color=fff`;
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
