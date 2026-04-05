import { motion } from 'framer-motion';
import { HardHat, Zap, Building2, Users, ClipboardCheck, Eye, Cpu, Server, Globe, Shield, BarChart3, Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    icon: ClipboardCheck,
    title: 'Project Management & Consultancy (PMC)',
    color: 'from-blue-500 to-cyan-500',
    bg: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
    items: ['Complete project planning & coordination', 'Cost estimation & value engineering', 'Budget control & financial reporting', 'Quality assurance & auditing', 'Risk assessment & mitigation', 'Timeline management & scheduling'],
  },
  {
    icon: HardHat,
    title: 'Civil Works Execution',
    color: 'from-amber-500 to-orange-500',
    bg: 'from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
    items: ['Residential, commercial & industrial construction', 'Turnkey project execution', 'Foundation & structural works', 'Road & infrastructure development', 'Finishing & fitout works', 'Pre-engineered building (PEB) solutions'],
  },
  {
    icon: Zap,
    title: 'MEP Services',
    color: 'from-cyan-500 to-blue-600',
    bg: 'from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20',
    items: ['Electrical system design & installation', 'Plumbing & firefighting systems', 'HVAC & mechanical systems', 'ELV & Building Management Systems (BMS)', 'Testing & commissioning', 'Annual Maintenance Contracts (AMC)'],
  },
  {
    icon: Building2,
    title: 'Design & Engineering',
    color: 'from-violet-500 to-purple-600',
    bg: 'from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20',
    items: ['Architectural planning & concept design', 'Structural analysis & engineering', 'Interior design & execution', '3D visualization & BIM modeling', 'Landscape design', 'Sustainable & green building design'],
  },
  {
    icon: Eye,
    title: 'Execution & Supervision',
    color: 'from-emerald-500 to-teal-600',
    bg: 'from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
    items: ['On-site execution & real-time monitoring', 'Quality control & inspection', 'Safety management & HSE compliance', 'Contractor coordination', 'Progress reporting & documentation', 'Defect liability management'],
  },
  {
    icon: Users,
    title: 'Overseas Manpower Supply',
    color: 'from-rose-500 to-pink-600',
    bg: 'from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20',
    items: ['Skilled & semi-skilled civil workforce', 'Specialized MEP tradespeople', 'Technical & supervisory staff', 'Mobilization to Middle East & Europe', 'Visa & documentation processing', 'Workforce training & compliance'],
  },
];

const TECH_SERVICES = [
  { icon: Server, title: 'IT Infrastructure', desc: 'Data centers, networking, cloud migration, server management and IT audits for large-scale projects.' },
  { icon: Cpu, title: 'Smart Building Systems', desc: 'Building automation, smart metering, IoT-integrated facility management and energy monitoring.' },
  { icon: Globe, title: 'Digital Transformation', desc: 'Enterprise software deployment, ERP implementation, digital workflows and process automation.' },
  { icon: Shield, title: 'Cybersecurity', desc: 'Network security, compliance auditing, penetration testing and security architecture for critical infrastructure.' },
  { icon: BarChart3, title: 'Engineering Analytics', desc: 'Data-driven project dashboards, predictive maintenance analytics and performance reporting.' },
  { icon: Layers, title: 'IT Staffing', desc: 'Placement of software developers, system engineers, network architects and IT project managers.' },
];

export default function Services() {
  return (
    <div className="pt-16 bg-slate-50 dark:bg-[#030712] min-h-screen">
      {/* Header */}
      <section className="py-28 bg-white dark:bg-[#050d1a] border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4">What We Do</div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Full-Spectrum<br />Engineering &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Technology.</span>
            </h1>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              From initial design through construction, commissioning, maintenance, and digital transformation — we manage the complete engineering and technology lifecycle, globally.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[['25+', 'Years Experience'], ['50+', 'Major Projects'], ['8', 'Countries'], ['1000+', 'Professionals']].map(([v, l]) => (
                <div key={l} className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4">
                  <div className="text-2xl font-black text-cyan-600 dark:text-cyan-400">{v}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3">Core Services</div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Engineering Excellence</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`bg-gradient-to-br ${s.bg} border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-7 hover:shadow-xl transition-all`}
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <s.icon size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 leading-snug">{s.title}</h3>
                <ul className="flex flex-col gap-2">
                  {s.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IT & Technology */}
      <section className="py-24 bg-white dark:bg-[#050d1a] border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3">Technology Division</div>
              <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">IT & Smart<br />Infrastructure</h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm pt-2 lg:pt-8">
              Beyond physical construction, VS Engineering operates a dedicated technology division providing IT infrastructure, smart building solutions, digital transformation, and specialized IT staffing — bridging engineering and digital innovation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECH_SERVICES.map((s, i) => (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center mb-4">
                  <s.icon size={17} className="text-white" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">{s.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3">Our Process</div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">How We Execute</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ['01', 'Consult & Plan', 'Understand scope, requirements, and constraints to define a precise project strategy.'],
              ['02', 'Design & Engineer', 'Technical planning with multidisciplinary architects, structural and MEP engineers.'],
              ['03', 'Execute & Supervise', 'On-site delivery with strict quality, safety, and budget protocols.'],
              ['04', 'Commission & Deliver', 'Full testing, commissioning, handover with complete documentation and aftercare.'],
            ].map(([num, step, desc], i) => (
              <motion.div key={step}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6"
              >
                <div className="text-4xl font-black text-slate-100 dark:text-slate-800 mb-4 select-none">{num}</div>
                <div className="w-10 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 mb-4" />
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">{step}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Ready to Start Your Project?</h2>
          <p className="text-cyan-100 mb-8 leading-relaxed">Our team of engineers, architects and technology experts are ready to deliver your next project from concept to completion.</p>
          <Link to="/contact">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-white text-cyan-700 font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-shadow cursor-pointer text-sm">
              Get in Touch <ArrowRight size={15} />
            </motion.div>
          </Link>
        </div>
      </section>
    </div>
  );
}
</feedback>Environment details:

# VSCode Visible Files
src/pages/Projects.jsx

# VSCode Open Tabs
src/pages/Projects.jsx</parameter

Assistant: 


<xai:function_call name="create_file">
<parameter name="absolute_path">c:/Users/sha7m/vstech/src/pages/Services.jsx
