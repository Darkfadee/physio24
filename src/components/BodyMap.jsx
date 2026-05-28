import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

const bodyPoints = [
  {
    id: 'shoulder',
    label: 'Shoulder Joint',
    x: 68, y: 22,
    services: ['Frozen Shoulder Treatment', 'Rotator Cuff Rehab', 'Shoulder Impingement', 'AC Joint Injury'],
    color: 'bg-teal-500',
  },
  {
    id: 'neck',
    label: 'Neck & Cervical',
    x: 50, y: 14,
    services: ['Cervical Spondylosis', 'Whiplash Treatment', 'Neck Pain Rehab', 'Torticollis'],
    color: 'bg-blue-500',
  },
  {
    id: 'lower-back',
    label: 'Lower Back',
    x: 50, y: 50,
    services: ['Lumbar Disc Treatment', 'Sciatica Rehab', 'Spinal Stenosis', 'Posture Correction'],
    color: 'bg-purple-500',
  },
  {
    id: 'knee',
    label: 'Knee Joint',
    x: 38, y: 72,
    services: ['ACL/PCL Rehabilitation', 'Knee Replacement Rehab', 'Meniscus Injury', 'Patellar Tendinitis'],
    color: 'bg-orange-500',
  },
  {
    id: 'hip',
    label: 'Hip & Pelvis',
    x: 44, y: 57,
    services: ['Hip Replacement Rehab', 'Hip Flexor Strain', 'Bursitis Treatment', 'Pelvis Alignment'],
    color: 'bg-pink-500',
  },
  {
    id: 'ankle',
    label: 'Ankle & Foot',
    x: 40, y: 89,
    services: ['Ankle Sprain Rehab', 'Plantar Fasciitis', 'Achilles Tendinitis', 'Foot Drop Treatment'],
    color: 'bg-green-500',
  },
  {
    id: 'elbow',
    label: 'Elbow & Wrist',
    x: 74, y: 38,
    services: ['Tennis Elbow', 'Golfer\'s Elbow', 'Carpal Tunnel', 'Wrist Fracture Rehab'],
    color: 'bg-yellow-500',
  },
];

export default function BodyMap() {
  const [activePoint, setActivePoint] = useState(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const active = activePoint ? bodyPoints.find(p => p.id === activePoint) : null;
  const hovered = hoveredPoint ? bodyPoints.find(p => p.id === hoveredPoint) : null;
  const displayPoint = active || hovered;

  return (
    <section id="body-map" className="py-24 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 relative overflow-hidden">
      {/* Tech grid */}
      <div className="absolute inset-0 tech-grid opacity-40" />

      {/* Glow effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-500/30 text-teal-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            Interactive Body Map
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Find Treatment for
            <br />
            <span className="gradient-text font-serif italic">Your Pain Point</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Click on any highlighted area of the body to discover targeted treatment options for that region.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Body Map Visual */}
          <div className="flex justify-center">
            <div className="relative w-72 sm:w-80">
              {/* Background glow */}
              <div className="absolute inset-0 bg-teal-500/5 rounded-full blur-2xl scale-150" />

              {/* Human Body Silhouette - SVG */}
              <div className="relative">
                <svg
                  viewBox="0 0 200 500"
                  className="w-full drop-shadow-2xl"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(13,148,136,0.3))' }}
                >
                  {/* Body silhouette */}
                  <defs>
                    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2"/>
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Head */}
                  <ellipse cx="100" cy="45" rx="28" ry="35" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Neck */}
                  <rect x="91" y="76" width="18" height="20" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" rx="3" opacity="0.8"/>

                  {/* Torso */}
                  <path d="M65 95 L135 95 L145 200 L55 200 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Left Arm */}
                  <path d="M65 100 L40 110 L30 170 L45 175 L58 120 L65 115 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>
                  {/* Left Forearm */}
                  <path d="M30 172 L25 230 L40 232 L47 178 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Right Arm */}
                  <path d="M135 100 L160 110 L170 170 L155 175 L142 120 L135 115 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>
                  {/* Right Forearm */}
                  <path d="M170 172 L175 230 L160 232 L153 178 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Pelvis */}
                  <path d="M55 200 L145 200 L148 250 L52 250 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Left Leg Upper */}
                  <path d="M55 248 L95 248 L100 360 L58 360 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>
                  {/* Left Leg Lower */}
                  <path d="M58 358 L100 358 L102 440 L55 440 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Right Leg Upper */}
                  <path d="M105 248 L145 248 L142 360 L100 360 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>
                  {/* Right Leg Lower */}
                  <path d="M100 358 L142 358 L145 440 L98 440 Z" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Feet */}
                  <ellipse cx="75" cy="448" rx="20" ry="8" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>
                  <ellipse cx="125" cy="448" rx="20" ry="8" fill="url(#bodyGrad)" stroke="#0d9488" strokeWidth="1" opacity="0.8"/>

                  {/* Glow line grid on body */}
                  {[120, 140, 160, 180].map(y => (
                    <line key={y} x1="55" y1={y} x2="145" y2={y} stroke="#0d9488" strokeWidth="0.3" opacity="0.3"/>
                  ))}
                  {[75, 90, 100, 115, 125, 135].map(x => (
                    <line key={x} x1={x} y1="95" x2={x} y2="200" stroke="#0d9488" strokeWidth="0.3" opacity="0.3"/>
                  ))}
                </svg>

                {/* Clickable Points */}
                {bodyPoints.map((point) => (
                  <button
                    key={point.id}
                    className="absolute group"
                    style={{ left: `${point.x}%`, top: `${point.y}%`, transform: 'translate(-50%, -50%)' }}
                    onClick={() => setActivePoint(activePoint === point.id ? null : point.id)}
                    onMouseEnter={() => setHoveredPoint(point.id)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    {/* Pulse ring */}
                    <div className={`absolute inset-0 rounded-full ${point.color} opacity-30 animate-ping`}
                      style={{ width: '28px', height: '28px', transform: 'translate(-4px, -4px)' }} />

                    {/* Dot */}
                    <div className={`relative w-5 h-5 rounded-full ${point.color} border-2 border-white shadow-lg flex items-center justify-center
                      transition-all duration-300 hover:scale-150 ${activePoint === point.id ? 'scale-150 ring-4 ring-white/30' : ''}`}>
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>

                    {/* Label Tooltip */}
                    <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 whitespace-nowrap
                      bg-white text-gray-800 text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg
                      transition-all duration-200 pointer-events-none
                      ${hoveredPoint === point.id || activePoint === point.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}>
                      {point.label}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {bodyPoints.slice(0, 4).map(p => (
                  <button
                    key={p.id}
                    onClick={() => setActivePoint(activePoint === p.id ? null : p.id)}
                    className={`flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors px-2 py-1 rounded-full border border-white/10 hover:border-white/30`}
                  >
                    <div className={`w-2 h-2 rounded-full ${p.color}`} />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Info Panel */}
          <div className="space-y-6">
            {/* Info Card */}
            {displayPoint ? (
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 animate-fade-in">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-white mb-3 ${displayPoint.color}`}>
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      {displayPoint.label}
                    </div>
                    <h3 className="text-2xl font-black text-white">Available Treatments</h3>
                  </div>
                  {activePoint && (
                    <button onClick={() => setActivePoint(null)} className="text-white/40 hover:text-white transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {displayPoint.services.map((service) => (
                    <div key={service} className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-2xl p-4 cursor-pointer transition-all group border border-white/10 hover:border-teal-500/40">
                      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${displayPoint.color}`} />
                      <span className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">{service}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-bold py-3.5 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/30"
                >
                  Book Treatment for {displayPoint.label}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
                <div className="w-16 h-16 bg-teal-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
                  </svg>
                </div>
                <p className="text-white/60 text-lg">Click on a highlighted point on the body map to see relevant treatments</p>
                <p className="text-white/40 text-sm mt-2">7 treatment areas available</p>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { val: '85%', label: 'Rehab Success Rate', color: 'text-teal-400' },
                { val: '20%', label: 'Faster Recovery', color: 'text-cyan-400' },
                { val: '7', label: 'Treatment Areas', color: 'text-purple-400' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <div className={`text-2xl font-black ${stat.color}`}>{stat.val}</div>
                  <div className="text-white/50 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* All Points List */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <h4 className="text-white/80 font-semibold mb-4 text-sm uppercase tracking-wider">All Treatment Areas</h4>
              <div className="grid grid-cols-2 gap-2">
                {bodyPoints.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActivePoint(activePoint === p.id ? null : p.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left
                      ${activePoint === p.id
                        ? 'bg-teal-500/30 text-white border border-teal-500/50'
                        : 'text-white/60 hover:text-white hover:bg-white/10 border border-transparent'
                      }`}
                  >
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${p.color}`} />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
