import { useEffect, useRef, useState } from 'react';

function useCountUp(target, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

function StatItem({ value, suffix, label, delay }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, 2200, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { 
      if (e.isIntersecting) setVisible(true); 
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div 
      ref={ref} 
      className="text-center" 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
    >
      <div className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}

export default function StatsCounter() {
  const stats = [
    { value: 25, suffix: '+', label: 'Years Experience' },
    { value: 300, suffix: 'KM', label: 'Roads Built' },
    { value: 50, suffix: '+', label: 'Major Projects' },
    { value: 8, suffix: '', label: 'Countries Served' },
  ];

  return (
    <div className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-[#030712]/50 dark:to-[#010409]/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} delay={i * 150} />
          ))}
        </div>
      </div>
    </div>
  );
}
