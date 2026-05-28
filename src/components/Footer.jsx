import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';

const links = {
  Services: ['Orthopedic Physiotherapy', 'Sports Injury Rehab', 'Neurological Rehab', 'Post-Surgical Rehab', 'Pediatric Physiotherapy', 'Geriatric Care'],
  Company: ['About Us', 'Our Team', 'Patient Stories', 'Blog & Resources', 'Careers', 'Contact Us'],
  Support: ['How It Works', 'Insurance & Billing', 'FAQs', 'Privacy Policy', 'Terms of Service', 'Accessibility'],
};

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-gray-950 text-white">
      {/* Top CTA Banner */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-white">Ready to Start Your Recovery?</h3>
              <p className="text-teal-100 mt-1">Book your free initial assessment today. No obligation, just results.</p>
            </div>
            <div className="flex gap-4 flex-shrink-0">
              <button
                onClick={() => scrollTo('#appointment')}
                className="bg-white text-teal-700 font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-xl"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <a href="tel:+1234567890" className="border-2 border-white/40 text-white font-bold px-6 py-3 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="rgba(255,255,255,0.2)"/>
                  <path d="M8 10c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <circle cx="12" cy="16" r="1.5" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="font-black text-xl">Physio<span className="text-teal-400">Core</span></div>
                <div className="text-teal-400 text-xs">Advanced Physiotherapy</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Evidence-based physiotherapy for lasting recovery. Trusted by 3,200+ patients. HCPC registered specialists across all disciplines.
            </p>

            {/* Contact Details */}
            <div className="space-y-3 mb-6">
              <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-teal-400 transition-colors text-sm">
                <Phone className="w-4 h-4 text-teal-500 flex-shrink-0" />
                +1 (234) 567-890
              </a>
              <a href="mailto:hello@physiocore.com" className="flex items-center gap-3 text-gray-400 hover:text-teal-400 transition-colors text-sm">
                <Mail className="w-4 h-4 text-teal-500 flex-shrink-0" />
                hello@physiocore.com
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                123 Wellness Avenue, Medical District, City 10001
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Clock className="w-4 h-4 text-teal-500 flex-shrink-0" />
                Mon–Sat: 8:00 AM – 6:00 PM
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: <Facebook className="w-4 h-4" />, href: '#' },
                { icon: <Instagram className="w-4 h-4" />, href: '#' },
                { icon: <Twitter className="w-4 h-4" />, href: '#' },
                { icon: <Linkedin className="w-4 h-4" />, href: '#' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 bg-gray-800 hover:bg-teal-600 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <button className="text-gray-400 hover:text-teal-400 transition-colors text-sm text-left">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} PhysioCore. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
              <button key={item} className="text-gray-500 hover:text-teal-400 text-sm transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
