import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, ChevronRight } from 'lucide-react';

const OFFICES = [
  { city: 'India (HQ)', addr: 'New Delhi / Gurgaon / Chandigarh / Mohali', phone: '+91 98765 43210', email: 'india@vsengineering.com' },
  { city: 'UAE', addr: 'Dubai — Trans Emirates & Gulf Elite Projects', phone: '+971 50 123 4567', email: 'uae@vsengineering.com' },
  { city: 'Qatar', addr: 'Doha — L&T and J&P Overseas Collaboration', phone: '+974 55 123 456', email: 'qatar@vsengineering.com' },
  { city: 'Saudi Arabia', addr: 'Dhahran — ARAMCO Roads Division', phone: '+966 55 987 6543', email: 'ksa@vsengineering.com' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSent(true), 1500);
  };

  return (
    <div className="pt-16 bg-slate-50 dark:bg-[#030712] min-h-screen">
      {/* Header */}
      <section className="py-24 bg-white dark:bg-[#050d1a] border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4">Get In Touch</div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
              Let's Build Something Exceptional.
            </h1>
            <p className="mt-6 text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Whether it's a large-scale infrastructure project, MEP system design, or sourcing specialized manpower — we're ready to engage.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Send a Project Inquiry</h2>

            {sent ? (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }}
                className="bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl p-12 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                  <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">✓</div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Inquiry Submitted!</h3>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">Our engineering team will review your project brief and respond within 24-48 business hours.</p>
                <button 
                  onClick={() => { setForm({}); setSent(false); }}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold text-sm transition-all hover:shadow-lg"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { key: 'name', label: 'Full Name *', placeholder: 'John Doe', type: 'text' },
                    { key: 'company', label: 'Company', placeholder: 'ABC Construction Ltd.', type: 'text' },
                  ].map(field => (
                    <div key={field.key} className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">{field.label}</label>
                      <input
                        name={field.key}
                        type={field.type}
                        value={form[field.key]}
                        onChange={(e) => setForm({...form, [field.key]: e.target.value})}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all shadow-sm hover:shadow-md"
                        required={field.key === 'name'}
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    placeholder="john@construction.com"
                    className="w-full px-4 py-3 text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all shadow-sm hover:shadow-md"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">Service Category *</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={(e) => setForm({...form, service: e.target.value})}
                    className="w-full px-4 py-3 text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-lg text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all shadow-sm hover:shadow-md"
                    required
                  >
                    <option value="">Select service...</option>
                    <option value="civil">Civil Works & Infrastructure</option>
                    <option value="mep">MEP Systems</option>
                    <option value="design">Design & Engineering</option>
                    <option value="pmc">PMC Consultancy</option>
                    <option value="manpower">Manpower Supply</option>
                    <form value="turnkey">End-to-End Turnkey</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">Project Brief *</label>
                  <textarea
                    rows="6"
                    name="message"
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    placeholder="Tell us about your project: scope, location, timeline, budget range, specific challenges, required expertise..."
                    className="w-full px-4 py-3 text-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all shadow-sm hover:shadow-md resize-vertical"
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white py-4 px-6 rounded-lg font-bold text-sm uppercase tracking-wide shadow-xl shadow-cyan-500/25 hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Submit Project Inquiry
                  <ChevronRight size="16" />
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Offices */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <span>Our Global Reach</span>
            </div>
            {OFFICES.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md rounded-xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50"
              >
                <div className="font-bold text-lg text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{office.city}</div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">{office.addr}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                    <a href={`tel:${office.phone}`} className="text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 font-mono">{office.phone}</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                    <a href={`mailto:${office.email}`} className="text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 font-mono">{office.email}</a>
                  </div>
                </div>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 border border-cyan-200/50 dark:border-cyan-800/50 rounded-xl shadow-sm"
            >
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-cyan-500" />
                <span className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Guaranteed Response</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">Every legitimate project inquiry receives detailed technical proposal within 24-48 business hours.</p>
            </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
</feedback>Environment details:

# VSCode Visible Files
src/components/ui/StatsCounter.jsx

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
src/components/ui/StatsCounter.jsx</parameter

Assistant: 

<xai:function_call name="create_file">
<parameter name="absolute_path">c:/Users/sha7m/vstech/src/pages/Contact.jsx
