import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, Building2, Zap, HardHat, Users, Cpu, Shield, Globe, TrendingUp } from 'lucide-react';
import Globe3D from '../components/ui/Globe3D';
import StatsCounter from '../components/ui/StatsCounter';
import Layout from '../components/ui/Layout';

const WHY_US = [
  { icon: CheckCircle2, text: 'End-to-End Project Solutions' },
  { icon: Shield, text: 'Quality & Safety Assurance' },
  { icon: TrendingUp, text: 'On-Time Delivery Track Record' },
  { icon: Globe, text: 'Global Manpower Support' },
  { icon: Cpu, text: 'Technology-Driven Execution' },
];

const SERVICES = [
  { icon: HardHat, title: 'Civil Works', desc: 'Residential, commercial & industrial construction with end-to-end execution capability.', color: 'from-amber-500 to-orange-600', link: '/services' },
  { icon: Zap, title: 'MEP Services', desc: 'Full electrical, plumbing and HVAC design, installation, commissioning and AMC.', color: 'from-cyan-500 to-blue-600', link: '/services' },
  { icon: Building2, title: 'Design & Engineering', desc: 'Architectural, structural and interior design from concept to construction.', color: 'from-violet-500 to-purple-600', link: '/services' },
  { icon: Users, title: 'Manpower Supply', desc: 'Skilled civil & MEP workforce for Middle East, Europe and beyond.', color: 'from-emerald-500 to-teal-600', link: '/manpower' },
  { icon: Cpu, title: 'IT & Technology', desc: 'Smart infrastructure, software solutions, digital transformation and IT staffing.', color: 'from-pink-500 to-rose-600', link: '/technology' },
  { icon: Globe, title: 'PMC Consultancy', desc: 'Complete project planning, cost control, timeline management and quality assurance.', color: 'from-blue-500 to-indigo-600', link: '/services' },
];

const FEATURED_PROJECTS = [
  { name: 'Delhi International Airport', tag: 'Aviation', img: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=900&q=80', flag: '🇮🇳' },
  { name: 'Al Graffa Interchange, Qatar', tag: 'Infrastructure', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80', flag: '🇶🇦' },
  { name: 'ARAMCO 300KM Roads', tag: 'Industrial', img: 'https://images.unsplash.com/photo-1473354753-e2-0d0e4a0b0b58?w=900&q=80', flag: '🇸🇦' },
];

const fadeUp = { 
  hidden: { opacity: 0, y: 28 }, 
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } } 
};

export default function Home() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { 
      attributes: true, 
      attributeFilter: ['class'] 
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/40 to-cyan-50/30 dark:from-[#030712] dark:via-[#050d1a] dark:to-[#061428]">
        <div className="absolute inset-0 opacity-20 dark:opacity-10"
             style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(99,136,200,0.25) 1px, transparent 0)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          <motion.div 
            initial="hidden" 
            animate="show" 
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/80 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-800/60 rounded-full px-4 py-1.5 text-[10px] font-mono text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-6 backdrop-blur-sm shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              Engineering · Technology · Manpower
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[4.5rem] font-black tracking-tight leading-[1.02] text-slate-900 dark:text-white">
              Built for the<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400">
                World's Hardest
              </span><br />
              Projects.
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
              VS Engineering delivers end-to-end solutions spanning civil construction, MEP systems, architectural design, IT infrastructure, and global manpower — with a legacy across India, the Middle East, and beyond.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects">
                <motion.div 
                  whileHover={{ scale: 1.03, y: -2 }} 
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3.5 text-sm font-bold rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow cursor-pointer"
                >
                  View Projects <ArrowRight size={15} />
                </motion.div>
              </Link>
              <Link to="/contact">
                <motion.div 
                  whileHover={{ scale: 1.03, y: -2 }} 
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 px-6 py-3.5 text-sm font-bold rounded-xl transition-colors cursor-pointer hover:bg-white dark:hover:bg-slate-800"
                >
                  Start a Project
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-2.5">
              {WHY_US.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <Icon size={14} className="text-cyan-500 flex-shrink-0" /> {text}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotate: -3 }} 
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="relative h-[520px] lg:h-[680px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 dark:from-cyan-500/5 dark:to-blue-600/5 rounded-3xl blur-2xl" />
            <Globe3D dark={dark} />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 animate-bounce"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
          <ChevronDown size={14} />
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 bg-white dark:bg-[#050d1a] border-y border-slate-100 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <StatsCounter />
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-28 bg-slate-50 dark:bg-[#030712]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 16 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
              >
                <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3">Our Expertise</div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">Engineering at<br />Every Scale.</h2>
              </motion.div>
            </div>
            <motion.p 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              viewport={{ once: true }} 
              className="text-slate-500 dark:text-slate-400 max-w-sm text-sm leading-relaxed"
            >
              From airports to road networks, from MEP systems to IT infrastructure — we have the expertise and manpower to deliver at any scale, anywhere in the world.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <motion.div 
                key={s.title}
                initial={{ opacity: 0, y: 24 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
              >
                <Link to={s.link} className="block bg-white dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-7 hover:shadow-xl dark:hover:shadow-black/30 hover:border-slate-300 dark:hover:border-slate-700 transition-all h-full">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg`}>
                    <s.icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2.5">{s.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }} 
            className="mt-10 text-center"
          >
            <Link to="/services">
              <motion.div 
                whileHover={{ scale: 1.03 }} 
                whileTap={{ scale: 0.97 }} 
                className="inline-flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800 rounded-xl px-6 py-3 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-colors cursor-pointer"
              >
                View All Services <ArrowRight size={14} />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-28 bg-white dark:bg-[#050d1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3">Portfolio</div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">Landmark<br />Projects.</h2>
            </div>
            <Link to="/projects" className="flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:gap-3 transition-all">
              All Projects <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {FEATURED_PROJECTS.map((p, i) => (
              <motion.div 
                key={p.name}
                initial={{ opacity: 0, y: 24 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 ? 'lg:row-span-2 min-h-[420px]' : 'min-h-[200px]'}`}
              >
                <img src={p.img} alt={p.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="text-xl">{p.flag}</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-lg">{p.tag}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="font-bold text-white leading-snug">{p.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMITMENT ── */}
      <section className="py-28 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 dark:from-[#050d1a] dark:via-[#061428] dark:to-[#030712] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30"
             style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(34,211,238,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 mb-4">Our Commitment</div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-snug">
              Innovative.<br />Efficient.<br />
              <span className="text-cyan-400">Cost-Effective.</span>
            </h2>
            <p className="mt-6 text-slate-300 leading-relaxed text-lg max-w-md">
              From the deserts of Saudi Arabia to the skylines of Dubai — we engineer solutions that exceed expectations, on budget and on schedule.
            </p>
            <div className="mt-10 flex gap-4">
              <Link to="/contact">
                <motion.div 
                  whileHover={{ scale: 1.04, y: -2 }} 
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-6 py-3.5 text-sm rounded-xl transition-all shadow-lg shadow-cyan-500/30 cursor-pointer"
                >
                  Partner With Us <ArrowRight size={14} />
                </motion.div>
              </Link>
              <Link to="/services">
                <motion.div 
                  whileHover={{ scale: 1.04 }} 
                  className="flex items-center gap-2 border border-white/20 text-white px-6 py-3.5 text-sm font-bold rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Our Services
                </motion.div>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {WHY_US.map(({ icon: Icon, text }, i) => (
              <motion.div 
                key={text}
                initial={{ opacity: 0, x: 24 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/10 transition-colors"
              >
                <div className="w-9 h-9 bg-cyan-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-cyan-400" />
                </div>
                <span className="text-sm font-semibold text-white">{text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
</feedback>Environment details:

# VSCode Visible Files
src/pages/FAQ.jsx

# VSCode Open Tabs
src/components/ui/accordion.jsx
src/components/ui/alert-dialog.jsx
src/components/ui/alert.jsx
src/components/ui/aspect-ratio.jsx
src/components/ui/avatar.jsx
src/components/ui/badge.jsx
src/components/ui/button.jsx
src/components/ui/breadcrumb.jsx
src/components/ui/calendar.jsx
src/components/ui/card.jsx
src/components/ui/carousel.jsx
src/components/ui/chart.jsx
src/components/ui/checkbox.jsx
src/components/ui/collapsible.jsx
src/components/ui/command.jsx
src/components/ui/context-menu.jsx
src/components/ui/dialog.jsx
src/components/ui/drawer.jsx
src/components/ui/dropdown-menu.jsx
src/index.css
src/components/ui/Footer.jsx
src/components/ui/Globe3D.tsx
src/components/ui/Layout.jsx
src/components/ui/StatsCounter.jsx
src/pages/Contact.jsx
src/pages/FAQ.jsx</parameter

Assistant: 

<xai:function_call name="create_file">
<parameter name="absolute_path">c:/Users/sha7m/vstech/src/pages/Home.jsx
