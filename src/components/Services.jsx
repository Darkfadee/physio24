import React, { useState } from 'react';
import { ArrowRight, Activity, Brain, Zap, Scissors, Baby, Heart } from 'lucide-react';

const categories = ['All Services', 'Orthopedic', 'Neurological', 'Sports', 'Geriatric', 'Pediatric', 'Post Surgical', "Women's Health"];

const services = [
  {
    category: 'Orthopedic',
    icon: <Activity className="w-7 h-7" />,
    color: 'from-teal-500 to-teal-700',
    bg: 'bg-teal-50',
    title: 'Orthopedic Physiotherapy',
    desc: 'Expert treatment for musculoskeletal conditions including joint pain, fractures, and mobility issues.',
    conditions: ['Slip Disc', 'Frozen Shoulder', 'Arthritis', 'Post-Fracture Rehab'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    duration: '45–60 min',
    price: 'From $80',
  },
  {
    category: 'Sports',
    icon: <Zap className="w-7 h-7" />,
    color: 'from-orange-500 to-red-500',
    bg: 'bg-orange-50',
    title: 'Sports Injury Rehab',
    desc: 'Specialized rehabilitation for athletes to recover faster and return to peak performance safely.',
    conditions: ['Ligament Sprains', 'Muscle Strains', 'Tendinitis', 'ACL Rehabilitation'],
    image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600&q=80',
    duration: '60–90 min',
    price: 'From $95',
  },
  {
    category: 'Neurological',
    icon: <Brain className="w-7 h-7" />,
    color: 'from-purple-500 to-indigo-600',
    bg: 'bg-purple-50',
    title: 'Neurological Rehab',
    desc: 'Comprehensive neurological rehabilitation for stroke, Parkinson\'s, MS and spinal cord conditions.',
    conditions: ['Stroke Recovery', 'Parkinson\'s Disease', 'Multiple Sclerosis', 'Balance Disorders'],
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80',
    duration: '60–75 min',
    price: 'From $110',
  },
  {
    category: 'Post Surgical',
    icon: <Scissors className="w-7 h-7" />,
    color: 'from-blue-500 to-cyan-600',
    bg: 'bg-blue-50',
    title: 'Post-Surgical Rehab',
    desc: 'Structured recovery programs following surgery to restore function and prevent complications.',
    conditions: ['Joint Replacement', 'Spinal Surgery', 'Rotator Cuff Repair', 'Knee Reconstruction'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    duration: '45–75 min',
    price: 'From $90',
  },
  {
    category: 'Pediatric',
    icon: <Baby className="w-7 h-7" />,
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
    title: 'Pediatric Physiotherapy',
    desc: 'Gentle, play-based therapy for children with developmental, neurological or orthopedic conditions.',
    conditions: ['Developmental Delays', 'Cerebral Palsy', 'Scoliosis', 'Growing Pains'],
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80',
    duration: '30–45 min',
    price: 'From $70',
  },
  {
    category: 'Geriatric',
    icon: <Heart className="w-7 h-7" />,
    color: 'from-green-500 to-emerald-600',
    bg: 'bg-green-50',
    title: 'Geriatric Care',
    desc: 'Specialized programs to help seniors maintain independence, prevent falls, and improve quality of life.',
    conditions: ['Fall Prevention', 'Osteoporosis', 'Hip Fracture', 'Mobility Training'],
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80',
    duration: '45–60 min',
    price: 'From $75',
  },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All Services');
  const [hoveredService, setHoveredService] = useState(null);

  const filtered = activeCategory === 'All Services'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <span className="w-2 h-2 bg-teal-500 rounded-full" />
            Pinned Services
          </div>
          <h2 className="section-heading">
            Therapeutic Treatments
            <br />
            <span className="font-serif italic text-teal-600">We Provide</span>
          </h2>
          <p className="section-subheading mx-auto text-center mt-4">
            Step into focused care with treatments designed to reduce pain, improve mobility, and support recovery.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-200 scale-105'
                  : 'bg-white text-gray-600 hover:text-teal-600 hover:bg-teal-50 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((service, idx) => (
            <div
              key={service.title}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-teal-100/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onMouseEnter={() => setHoveredService(idx)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #0d9488, #14b8a6)';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Category Tag */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${service.color}`}>
                    {service.category}
                  </span>
                </div>

                {/* Icon */}
                <div className={`absolute bottom-4 right-4 w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg`}>
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {service.desc}
                </p>

                {/* Conditions */}
                <div className="space-y-1.5 mb-5">
                  {service.conditions.map((c) => (
                    <div key={c} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-teal-500 rounded-full flex-shrink-0" />
                      {c}
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex gap-4">
                    <div className="text-xs text-gray-400">
                      <div className="font-semibold text-gray-700">{service.duration}</div>
                      <div>Duration</div>
                    </div>
                    <div className="text-xs text-gray-400">
                      <div className="font-semibold text-teal-600">{service.price}</div>
                      <div>Session</div>
                    </div>
                  </div>
                  <button className={`flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700 group/btn`}>
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">Can't find what you're looking for?</p>
          <button
            onClick={() => document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary inline-flex items-center gap-2"
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
