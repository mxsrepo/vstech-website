import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Globe, Award, Wrench, Zap, HardHat, ChevronRight } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const WORKFORCE_DATA = [
  { name: 'Civil Engineers', value: 35, fill: '#22d3ee' },
  { name: 'MEP Specialists', value: 28, fill: '#3b82f6' },
  { name: 'Supervisors', value: 18, fill: '#f59e0b' },
  { name: 'Skilled Labor', value: 19, fill: '#10b981' },
];

const REGION_DATA = [
  { region: 'UAE', workers: 420 },
  { region: 'Qatar', workers: 280 },
  { region: 'KSA', workers: 390 },
  { region: 'Europe', workers: 110 },
  { region: 'India', workers: 650 },
];

const ROLES = [
  { icon: HardHat, title: 'Civil Works', roles: ['Formwork Carpenters', 'Steel Fixers', 'Masons', 'Concrete Finishers', 'Site Engineers'] },
  { icon: Zap, title: 'MEP Trades', roles: ['Electricians', 'Plumbers', 'HVAC Technicians', 'ELV Specialists', 'Commissioning Engineers'] },
  { icon: Award, title: 'Technical & Supervisory', roles: ['Site Supervisors', 'QA/QC Engineers', 'Safety Officers', 'Project Engineers', 'Quantity Surveyors'] },
];

export default function Manpower() {
  const [form, setForm] = useState({ name: '', company: '', domain: 'Civil', qty: '', region: '', email: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-16 bg-slate-50 dark:bg-[#030712] min-h-screen">
      {/* Header */}
      <section className="py-24 bg-white dark:bg-[#050d1a] border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4">Global Workforce</div>
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white max-w-2xl leading-tight">
              Skilled Manpower.<br />Anywhere in the World.
            </h1>
            <p className="mt-5 text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
              We supply skilled and semi-skilled civil & MEP workforce to the Middle East, Europe, and beyond — vetted, trained, and ready to mobilize.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats + Charts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Radial chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-sm p-8">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">Workforce Distribution</div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">By Discipline</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="30%" outerRadius="100%" data={WORKFORCE_DATA} startAngle={180} endAngle={0}>
                  <RadialBar dataKey="value" cornerRadius={4} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {WORKFORCE_DATA.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: d.fill }} />
                  <span className="text-xs text-slate-500 dark:text-slate-400">{d.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bar chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-sm p-8">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">Deployment</div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Workers by Region</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REGION_DATA} barSize={28}>
                  <XAxis dataKey="region" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 4, fontSize: 12 }}
                    labelStyle={{ color: '#94a3b8' }}
                    itemStyle={{ color: '#22d3ee' }}
                  />
                  <Bar dataKey="workers" radius={[3, 3, 0, 0]}>
                    {REGION_DATA.map((_, i) => (
                      <Cell key={i} fill={i % 2 === 0 ? '#22d3ee' : '#3b82f6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROLES.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-sm p-7"
              >
                <div className="w-10 h-10 bg-cyan-50 dark:bg-cyan-900/30 rounded-sm flex items-center justify-center mb-5">
                  <r.icon size={18} className="text-cyan-600 dark:text-cyan-400" />
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">{r.title}</h4>
                <ul className="flex flex-col gap-2">
                  {r.roles.map(role => (
                    <li key={role} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <ChevronRight size={12} className="text-cyan-500" /> {role}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="py-24 bg-white dark:bg-[#050d1a] border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3">Request Manpower</div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Tell Us Your Requirements</h2>
          </motion.div>

          {sent ? (
            <div className="bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-800 rounded-sm p-8 text-center">
              <div className="text-2xl mb-3">✓</div>
              <div className="font-semibold text-slate-900 dark:text-white mb-2">Request Received</div>
              <p className="text-sm text-slate-500 dark:text-slate-400">We'll get back to you within 24 hours with a tailored proposal.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { key: 'name', label: 'Contact Name', placeholder: 'Your full name', col: 1 },
                { key: 'company', label: 'Company', placeholder: 'Company name', col: 1 },
                { key: 'email', label: 'Email', placeholder: 'you@company.com', col: 1 },
                { key: 'region', label: 'Deployment Region', placeholder: 'e.g. Dubai, UAE', col: 1 },
                { key: 'qty', label: 'Number of Workers', placeholder: 'e.g. 25', col: 1 },
              ].map(f => (
                <div key={f.key} className={f.col === 2 ? 'md:col-span-2' : ''}>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">{f.label}</label>
                  <input
                    required={f.key !== 'company'} type={f.key === 'email' ? 'email' : 'text'}
                    value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    placeholder={f.placeholder}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Domain</label>
                <select
                  value={form.domain} onChange={e => setForm(p => ({ ...p, domain: e.target.value }))}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-colors"
                >
                  <option value="">Select domain...</option>
                  <option value="Civil">Civil Works</option>
                  <option value="MEP">MEP Systems</option>
                  <option value="Both">Both Civil & MEP</option>
                  <option value="Supervisory">Supervisory Roles</option>
                </select>
              </div>
              <motion.button 
                type="submit" 
                className="md:col-span-2 flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-3 text-sm font-bold rounded-sm transition-all hover:shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-0.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Manpower Proposal <ChevronRight size={14} />
              </motion.button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
</feedback>Environment details:

# VSCode Visible Files
src/pages/Home.jsx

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
src/pages/FAQ.jsx
src/pages/Home.jsx</parameter

Assistant: 


<xai:function_call name="create_file">
<parameter name="absolute_path">c:/Users/sha7m/vstech/src/pages/Manpower.jsx
