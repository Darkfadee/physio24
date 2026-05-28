import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const team = [
  { name: 'Dr. Sarah Chen', title: 'Lead Physiotherapist', spec: 'Orthopedic & Sports', exp: '12 years', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Dr. Marcus Webb', title: 'Sports Rehab Specialist', spec: 'Sports & Athletic', exp: '9 years', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Dr. Priya Sharma', title: 'Neurological Rehab', spec: 'Neurological', exp: '11 years', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { name: "Dr. James O'Brien", title: 'Manual Therapy Expert', spec: 'Manual & Holistic', exp: '15 years', avatar: 'https://randomuser.me/api/portraits/men/56.jpg' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Left: Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden h-64 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80"
                    alt="Physiotherapy clinic"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden h-40 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80"
                    alt="Treatment session"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-3xl overflow-hidden h-40 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
                    alt="Rehab exercise"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden h-64 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
                    alt="Medical equipment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-teal-600 text-white rounded-2xl px-6 py-4 shadow-2xl flex items-center gap-4 whitespace-nowrap">
              <div className="text-3xl font-black">10+</div>
              <div>
                <div className="font-bold">Years of Trust</div>
                <div className="text-teal-200 text-sm">Serving our community</div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-teal-500 rounded-full" />
              About PhysioCore
            </div>
            <h2 className="section-heading mb-6">
              Advanced Care
              <br />
              <span className="font-serif italic text-teal-600">Designed for You</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              PhysioCore was founded on a simple belief: every patient deserves personalized, evidence-based physiotherapy that treats the whole person — not just the symptom.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our multidisciplinary team of HCPC-registered specialists combines the latest clinical research with hands-on expertise to deliver outcomes that last. From acute injuries to complex neurological conditions, we're equipped to help.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                'HCPC Registered Therapists',
                'State-of-the-Art Equipment',
                'Personalized Care Plans',
                'Evidence-Based Practice',
                'Home Visit Available',
                'Telehealth Sessions',
                'Insurance Accepted',
                'Same-Week Appointments',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary inline-flex items-center gap-2"
            >
              Meet Our Team
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-black text-gray-900 mb-2">Meet Our Specialists</h3>
            <p className="text-gray-500">Dedicated professionals with a passion for helping you recover.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=0d9488&color=fff&size=200`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-teal-300 text-sm font-semibold">{member.exp} experience</div>
                  </div>
                </div>
                <div className="font-black text-gray-900">{member.name}</div>
                <div className="text-teal-600 text-sm font-semibold">{member.title}</div>
                <div className="text-gray-400 text-xs mt-1">{member.spec}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
