import React, { useEffect, useRef, useState } from 'react';
import { Users, Award, Clock, TrendingUp } from 'lucide-react';

function AnimatedNumber({ target, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !startedRef.current) {
        startedRef.current = true;
        const startTime = performance.now();
        const animate = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(animate);
          else setCount(target);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { icon: <Users className="w-8 h-8" />, value: 3200, suffix: '+', label: 'Patients Treated', sub: 'Across all specialties', color: 'text-teal-400', bg: 'bg-teal-500/20' },
  { icon: <Award className="w-8 h-8" />, value: 10, suffix: '+', label: 'Years of Excellence', sub: 'Trusted by generations', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  { icon: <Clock className="w-8 h-8" />, value: 98, suffix: '%', label: 'Success Rate', sub: 'Clinically measured outcomes', color: 'text-green-400', bg: 'bg-green-500/20' },
  { icon: <TrendingUp className="w-8 h-8" />, value: 50, suffix: '+', label: 'Expert Specialists', sub: 'HCPC registered therapists', color: 'text-purple-400', bg: 'bg-purple-500/20' },
];

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-r from-teal-900 via-slate-900 to-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-teal-500 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-teal-500 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className={`w-16 h-16 ${stat.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 ${stat.color} transition-transform duration-300 group-hover:scale-110`}>
                {stat.icon}
              </div>
              <div className={`text-4xl md:text-5xl font-black ${stat.color} mb-1`}>
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white font-bold text-lg">{stat.label}</div>
              <div className="text-white/50 text-sm mt-1">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
