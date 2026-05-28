import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, ArrowRight, Zap, Clock, TrendingUp, Shield } from 'lucide-react';

const painPoints = [
  {
    id: 1,
    icon: '🤕',
    title: 'Chronic Back & Neck Pain',
    brief: 'Persistent pain that limits your daily activities and work.',
    fullDesc: 'Chronic back and neck pain affects millions, often caused by poor posture, disc degeneration, or muscle imbalances. Our evidence-based approach combines manual therapy, targeted exercises, and ergonomic education.',
    symptoms: ['Constant dull ache', 'Sharp pain with movement', 'Radiating pain to arms/legs', 'Limited range of motion', 'Muscle stiffness in mornings'],
    ourApproach: ['Comprehensive postural assessment', 'Manual spinal manipulation', 'Core stabilization exercises', 'Dry needling therapy', 'Ergonomic advice & education'],
    timeToRecover: '4–8 weeks',
    successRate: '92%',
    color: 'from-red-500 to-orange-500',
    bgLight: 'bg-red-50',
    image: 'https://images.unsplash.com/photo-1600280627895-48b5e5ac7b52?w=600&q=80',
  },
  {
    id: 2,
    icon: '🦵',
    title: 'Knee & Joint Pain',
    brief: 'Debilitating joint pain that stops you from moving freely.',
    fullDesc: 'Knee and joint pain from arthritis, injuries, or overuse can significantly impact your mobility. Our specialized joint care programs address root causes and restore pain-free movement.',
    symptoms: ['Swelling and stiffness', 'Pain while climbing stairs', 'Clicking or popping sounds', 'Weakness in the joint', 'Pain after long sitting'],
    ourApproach: ['Biomechanical gait analysis', 'Strengthening exercises', 'Joint mobilization techniques', 'Hydrotherapy sessions', 'Kinesiotaping'],
    timeToRecover: '6–12 weeks',
    successRate: '89%',
    color: 'from-blue-500 to-cyan-500',
    bgLight: 'bg-blue-50',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
  },
  {
    id: 3,
    icon: '🤸',
    title: 'Sports & Activity Injuries',
    brief: 'Sports injuries keeping you off the field or out of the gym.',
    fullDesc: 'From weekend warriors to professional athletes, sports injuries need expert care. Our sports rehab specialists create targeted recovery plans to get you back performing at your best.',
    symptoms: ['Acute muscle tears', 'Ligament sprains', 'Overuse injuries', 'Performance decline', 'Recurrent injuries'],
    ourApproach: ['Sports-specific functional testing', 'Progressive loading program', 'Proprioception training', 'Return-to-sport protocol', 'Injury prevention education'],
    timeToRecover: '3–16 weeks',
    successRate: '95%',
    color: 'from-orange-500 to-yellow-500',
    bgLight: 'bg-orange-50',
    image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600&q=80',
  },
  {
    id: 4,
    icon: '🧠',
    title: 'Post-Stroke & Neurological',
    brief: 'Neurological conditions affecting movement and independence.',
    fullDesc: 'Stroke, Parkinson\'s disease, and other neurological conditions require specialized rehabilitation. Our neuro physiotherapists use the latest neuroplasticity-based approaches for meaningful recovery.',
    symptoms: ['Weakness on one side', 'Balance and coordination issues', 'Difficulty walking', 'Tremors or rigidity', 'Functional independence loss'],
    ourApproach: ['Constraint-induced movement therapy', 'Balance retraining', 'Mirror therapy', 'Task-specific training', 'Family education & support'],
    timeToRecover: '3–12 months',
    successRate: '78%',
    color: 'from-purple-500 to-indigo-600',
    bgLight: 'bg-purple-50',
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80',
  },
  {
    id: 5,
    icon: '🚶',
    title: 'Post-Surgery Recovery',
    brief: 'Slow or painful recovery after orthopedic surgery.',
    fullDesc: 'Post-surgical rehabilitation is critical to maximizing outcomes. Our structured recovery programs minimize complications, reduce pain, and restore full function faster than unguided recovery.',
    symptoms: ['Post-operative stiffness', 'Muscle atrophy', 'Scar tissue formation', 'Delayed wound healing', 'Fear of re-injury'],
    ourApproach: ['Early mobilization protocols', 'Scar tissue management', 'Progressive strength training', 'Swelling management', 'Functional milestone tracking'],
    timeToRecover: '6–24 weeks',
    successRate: '94%',
    color: 'from-teal-500 to-cyan-600',
    bgLight: 'bg-teal-50',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
  },
  {
    id: 6,
    icon: '👴',
    title: 'Age-Related Mobility Loss',
    brief: 'Loss of independence due to aging and reduced mobility.',
    fullDesc: 'Aging doesn\'t have to mean accepting pain or reduced mobility. Our geriatric specialists use evidence-based interventions to keep seniors active, independent, and pain-free.',
    symptoms: ['Balance problems', 'Frequent falls', 'Reduced walking speed', 'Difficulty with daily tasks', 'General weakness'],
    ourApproach: ['Falls risk assessment', 'Balance training programs', 'Strengthening exercises', 'Home safety advice', 'Carer training'],
    timeToRecover: 'Ongoing maintenance',
    successRate: '86%',
    color: 'from-green-500 to-emerald-600',
    bgLight: 'bg-green-50',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80',
  },
];

function PainPointCard({ point, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 group
        ${isActive
          ? 'border-teal-500 bg-white shadow-xl shadow-teal-100'
          : 'border-gray-100 bg-white hover:border-teal-200 hover:shadow-md'
        }`}
    >
      <div className="flex items-start gap-4">
        <div className={`text-3xl flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
          isActive ? 'bg-teal-50' : 'bg-gray-50 group-hover:bg-teal-50'
        }`}>
          {point.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-base mb-1 transition-colors ${isActive ? 'text-teal-700' : 'text-gray-900'}`}>
            {point.title}
          </h3>
          <p className="text-gray-500 text-sm">{point.brief}</p>
        </div>
        <ArrowRight className={`w-5 h-5 flex-shrink-0 transition-all duration-300 mt-1 ${
          isActive ? 'text-teal-500 translate-x-1' : 'text-gray-300 group-hover:text-teal-400'
        }`} />
      </div>
    </button>
  );
}

export default function PainPoints() {
  const [activeId, setActiveId] = useState(1);
  const activePoint = painPoints.find(p => p.id === activeId);
  const detailRef = useRef(null);

  const handleClick = (id) => {
    setActiveId(id);
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <section id="pain-points" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" />
            We Understand Your Pain
          </div>
          <h2 className="section-heading">
            Common Conditions
            <br />
            <span className="font-serif italic text-teal-600">We Treat Daily</span>
          </h2>
          <p className="section-subheading mx-auto text-center">
            Select your condition to discover how our expert physiotherapists create personalized solutions for lasting relief.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* Left: Pain Point List */}
          <div className="lg:col-span-2 space-y-3">
            {painPoints.map((point) => (
              <PainPointCard
                key={point.id}
                point={point}
                isActive={activeId === point.id}
                onClick={() => handleClick(point.id)}
              />
            ))}
          </div>

          {/* Right: Detail Panel */}
          <div ref={detailRef} className="lg:col-span-3 sticky top-24">
            {activePoint && (
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 border border-gray-100 transition-all duration-300">

                {/* Image Header */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={activePoint.image}
                    alt={activePoint.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.style.background = 'linear-gradient(135deg, #0d9488, #14b8a6)';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="text-4xl mb-2">{activePoint.icon}</div>
                    <h3 className="text-2xl font-black text-white">{activePoint.title}</h3>
                    <p className="text-white/80 text-sm mt-1">{activePoint.fullDesc.substring(0, 100)}...</p>
                  </div>

                  {/* Stats overlay */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <div className="bg-white/90 backdrop-blur rounded-xl px-3 py-2 text-center">
                      <div className="text-teal-600 font-black text-lg">{activePoint.successRate}</div>
                      <div className="text-gray-500 text-xs">Success</div>
                    </div>
                    <div className="bg-white/90 backdrop-blur rounded-xl px-3 py-2 text-center">
                      <div className="text-teal-600 font-black text-sm">{activePoint.timeToRecover}</div>
                      <div className="text-gray-500 text-xs">Recovery</div>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-gray-600 leading-relaxed mb-8">{activePoint.fullDesc}</p>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Symptoms */}
                    <div>
                      <h4 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <Shield className="w-4 h-4 text-red-500" />
                        </div>
                        Common Symptoms
                      </h4>
                      <div className="space-y-2.5">
                        {activePoint.symptoms.map((s) => (
                          <div key={s} className="flex items-start gap-2.5">
                            <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <div className="w-2 h-2 bg-red-400 rounded-full" />
                            </div>
                            <span className="text-gray-600 text-sm">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Our Approach */}
                    <div>
                      <h4 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-teal-600" />
                        </div>
                        Our Approach
                      </h4>
                      <div className="space-y-2.5">
                        {activePoint.ourApproach.map((a) => (
                          <div key={a} className="flex items-start gap-2.5">
                            <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-sm">{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })}
                      className={`flex-1 flex items-center justify-center gap-2 text-white font-bold py-3.5 px-6 rounded-2xl transition-all duration-300 bg-gradient-to-r ${activePoint.color} hover:shadow-lg hover:-translate-y-0.5`}
                    >
                      Get Treatment for This
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                      className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 font-bold py-3.5 px-6 rounded-2xl hover:border-teal-500 hover:text-teal-600 transition-all duration-300"
                    >
                      View All Services
                    </button>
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
