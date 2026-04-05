import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQS = [
  { category: 'General', q: 'What is VS Engineering & Overseas Manpower Solutions?', a: 'VS Engineering is a multidisciplinary engineering and technology firm providing end-to-end project solutions across civil, architectural, structural, MEP, and IT domains. We also operate a specialized overseas manpower supply division, placing skilled engineering and trade professionals in the Middle East, Europe, and other global markets.' },
  { category: 'General', q: 'In which countries does VS Engineering operate?', a: 'We have a strong operational presence in India (Delhi, Gurgaon, Mohali, Chandigarh), the UAE (Dubai), Qatar (Doha), Saudi Arabia (Dhahran — ARAMCO zone), and Malaysia (Kuala Lumpur). Our manpower supply division serves clients across the Middle East and Europe.' },
  { category: 'General', q: 'How many years of experience does VS Engineering have?', a: 'VS Engineering brings over 25 years of combined expertise in engineering, construction, MEP, and project management. Our leadership team has delivered projects valued in the hundreds of millions of dollars across multiple continents.' },
  { category: 'General', q: 'What makes VS Engineering different from other engineering firms?', a: 'Our key differentiator is our complete end-to-end capability — from initial design and project planning, through construction and MEP installation, to commissioning, handover, and even post-delivery manpower supply. Few firms can offer this integrated scope under one roof, with proven global execution at scale.' },
  { category: 'General', q: 'Is VS Engineering suitable for large government or international contracts?', a: 'Absolutely. VS Engineering has a strong track record delivering government contracts (DMRC IT Park), ARAMCO-standard industrial works, and multi-hundred-million QR infrastructure projects in Qatar. We understand the compliance, documentation, and delivery standards required for international and government contracts.' },
  { category: 'Services', q: 'What types of civil construction projects does VS Engineering handle?', a: 'We handle the full spectrum — residential buildings, commercial complexes, industrial facilities, airports, mixed-use developments, highways, bridges, underpasses, and specialized works like ARAMCO rig platforms and industrial yards. Our execution capability includes turnkey and partial-scope contracts.' },
  { category: 'Services', q: 'Does VS Engineering provide full MEP services or just installation?', a: 'We provide the complete MEP lifecycle: system design & engineering, detailed drawings, procurement, installation, testing, commissioning, and ongoing maintenance through Annual Maintenance Contracts (AMC). We cover electrical, plumbing, firefighting, HVAC, and ELV systems.' },
  { category: 'Services', q: 'What does your Project Management & Consultancy (PMC) service include?', a: 'Our PMC service covers project planning & scheduling (Primavera/MS Project), cost estimation & value engineering, budget control & financial reporting, quality assurance programs, risk management, contractor management, progress monitoring, and monthly reporting to clients.' },
  { category: 'Services', q: 'Can VS Engineering handle interior design as well as construction?', a: 'Yes. Our design division covers architectural planning, structural design, interior design and execution, 3D visualization, BIM modeling, and landscape design. We can take a project from concept sketch to fully furnished, commissioned interior.' },
  { category: 'Services', q: 'Do you offer Annual Maintenance Contracts (AMC) after project handover?', a: 'Yes. We offer comprehensive AMC services for MEP systems including HVAC preventive maintenance, electrical systems, plumbing, firefighting, and BMS. AMC packages are customizable to monthly, quarterly, or annual schedules with defined response time SLAs.' },
  { category: 'Services', q: 'Does VS Engineering provide IT and technology services?', a: 'Yes. Our technology division provides IT infrastructure design and deployment, smart building systems (IoT/BMS), enterprise software (ERP, BIM platforms), cybersecurity, engineering analytics, cloud solutions, and IT staffing. We bridge physical engineering with digital infrastructure.' },
  { category: 'Projects', q: 'What is the largest project VS Engineering has delivered?', a: 'One of our largest delivered projects is the Al Graffa Interchange & Highway in Qatar — a QR 200M+ mega-infrastructure project involving bridge construction, underpass engineering, multi-lane roads, drainage systems, and large-scale earthworks, executed in partnership with J&P Overseas.' },
  { category: 'Projects', q: 'Has VS Engineering worked on airport projects?', a: 'Yes. We played a key role in the construction of Terminal 2, Terminal 3, and the Cargo Complex at Delhi International Airport, as well as the Hajj Terminal and runway maintenance works. We also collaborated on Kuala Lumpur International Airport through DMRC.' },
  { category: 'Projects', q: 'Can VS Engineering handle ARAMCO-standard projects in Saudi Arabia?', a: 'Yes. We have direct experience executing 300KM of road infrastructure in Dhahran, including industrial yards, rig platforms, and drainage — all compliant with stringent ARAMCO specifications and quality standards. Our teams are familiar with ARAMCO-specific documentation, safety protocols, and inspection requirements.' },
  { category: 'Projects', q: 'Do you have experience with mixed-use and hospitality developments?', a: 'Yes. Our Mega Mixed-Use Development in Mohali is a prime example — encompassing 700K sq ft of commercial space, a 5-star Radisson Hotel, a 1.2M sq ft IT Park, and luxury residential towers, all delivered under integrated project management. We have also delivered the Waraba Center in Dubai.' },
  { category: 'Manpower', q: 'What categories of workers does VS Engineering supply?', a: 'We supply a wide range of skilled and semi-skilled professionals: civil engineers, structural engineers, MEP engineers, formwork carpenters, steel fixers, masons, electricians, plumbers, HVAC technicians, ELV specialists, site supervisors, QA/QC engineers, safety officers, and quantity surveyors.' },
  { category: 'Manpower', q: 'Which regions does your manpower supply division serve?', a: 'We primarily supply workforce to the Middle East (UAE, Qatar, Saudi Arabia, Kuwait, Bahrain) and Europe (UK, Germany, Poland, and other EU countries). We also fulfill requirements within India for large-scale project deployments.' },
  { category: 'Manpower', q: 'How do you ensure the quality of the workforce you supply?', a: 'Our process includes thorough skill assessment and trade testing, verification of certifications and experience documents, medical fitness screening, safety induction training, and reference checks. Workers are also briefed on client-specific protocols before mobilization.' },
  { category: 'Manpower', q: 'Can you supply manpower on short notice for urgent project requirements?', a: 'For standard categories (civil laborers, general trades), we can typically mobilize within 2–4 weeks. For specialized roles (ELV engineers, HVAC commissioning specialists), we target 4–8 weeks depending on availability. We maintain a pre-screened talent pool to accelerate urgent deployments.' },
  { category: 'Manpower', q: 'Do you handle visa processing and documentation for overseas workers?', a: 'Yes. We manage the complete mobilization process including work permit applications, medical examinations, police clearance, skills attestation, visa stamping, travel arrangements, and in-country orientation coordination. Our documentation team ensures full compliance with destination country labour laws.' },
  { category: 'Manpower', q: 'What is the typical engagement model for manpower supply?', a: 'We operate on three models: (1) Direct hire — we recruit and the worker is employed by the client; (2) Secondment — workers remain on VS Engineering payroll and are deployed to the client; and (3) Contract staffing — fixed-term project-based deployment with VS Engineering managing payroll, insurance, and compliance.' },
  { category: 'Process', q: 'How does VS Engineering approach a new project inquiry?', a: 'Our process begins with a detailed discovery call to understand scope, location, budget, and timeline. We then prepare a detailed proposal including methodology, team composition, schedule, and cost breakdown. After alignment, we issue formal contract documents and mobilize the project team within agreed timelines.' },
  { category: 'Process', q: 'What is your approach to quality assurance on construction projects?', a: 'We follow a comprehensive QA/QC framework aligned with ISO 9001. This includes pre-construction planning (inspection and test plans), material testing and approvals, in-process inspections, non-conformance reporting and closure, final handover inspections, and full documentation packages delivered at project completion.' },
  { category: 'Process', q: 'How does VS Engineering manage project safety?', a: 'Safety is embedded in every phase. We operate under a formal HSE Management Plan that includes site safety inductions, daily toolbox talks, PPE enforcement, risk assessments for all activities, permit-to-work systems for high-risk tasks, incident reporting and root cause analysis, and third-party safety audits.' },
  { category: 'Process', q: 'Can VS Engineering manage multiple projects simultaneously across countries?', a: 'Yes. Our distributed leadership structure allows simultaneous delivery across multiple geographies. We assign dedicated project managers and site teams to each engagement, supported by a centralized PMO that monitors cross-project performance, resource allocation, and financial reporting.' },
  { category: 'Technology', q: 'What BIM capabilities does VS Engineering offer?', a: 'We offer full BIM (Building Information Modeling) services including 3D architectural and structural modeling in Revit, MEP coordination and clash detection, 4D construction scheduling (BIM + timeline), 5D cost integration, and model-based quantity takeoffs. We deliver BIM models to LOD 300–500 as required by clients.' },
  { category: 'Technology', q: 'What smart building technologies does VS Engineering integrate?', a: 'We integrate Honeywell, Siemens, and Schneider Electric BMS platforms, IoT-based energy monitoring, smart lighting (DALI), access control, CCTV surveillance, fire alarm integration, occupancy sensing, and predictive HVAC control. All systems can be unified under a single facility management dashboard.' },
  { category: 'Technology', q: 'Does VS Engineering provide IT staffing for engineering companies?', a: 'Yes. We specifically recruit and place IT professionals for engineering and construction firms: BIM coordinators, CAD technicians, ERP administrators, data analysts, cybersecurity officers, IT project managers, and software engineers familiar with construction-industry tools and workflows.' },
  { category: 'Commercial', q: 'Does VS Engineering take on turnkey contracts?', a: 'Yes. Turnkey (EPC — Engineering, Procurement, Construction) contracts are one of our core capabilities. We assume full responsibility from design through construction, MEP installation, testing, commissioning, and handover — giving clients a single point of accountability for the entire project.' },
  { category: 'Commercial', q: 'How can I start a project with VS Engineering?', a: 'Simply reach out via our Contact page or email us at info@vsengineering.com. Provide a brief description of your project — scope, location, budget range, and timeline — and our team will respond within 24 hours to schedule a discovery meeting and outline our proposed approach.' },
];

const CATEGORIES = ['All', ...Array.from(new Set(FAQS.map(f => f.category)))];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');

  const filtered = FAQS.filter(f => {
    const matchCat = cat === 'All' || f.category === cat;
    const matchSearch = !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-16 bg-slate-50 dark:bg-[#030712] min-h-screen">
      {/* Header */}
      <section className="py-28 bg-white dark:bg-[#050d1a] border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-4">Knowledge Base</div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-5">
              Frequently Asked<br />Questions.
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed mb-10">
              Everything you need to know about VS Engineering — our services, process, manpower supply, and technology capabilities.
            </p>
            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 transition-colors shadow-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {CATEGORIES.map(c => (
              <motion.button key={c} onClick={() => setCat(c)} whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                  cat === c
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}>{c}</motion.button>
            ))}
          </div>

          {/* Count */}
          <div className="text-xs font-mono text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-6 text-center">
            Showing {filtered.length} of {FAQS.length} questions
          </div>

          {/* FAQ items */}
          <div className="flex flex-col gap-3">
            <AnimatePresence>
              {filtered.map((f, i) => (
                <motion.div key={f.q}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
                  transition={{ delay: Math.min(i * 0.03, 0.3) }}
                  className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-200 dark:hover:border-cyan-800/50 transition-colors"
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/30 px-2 py-0.5 rounded-lg flex-shrink-0">{f.category}</span>
                      <span className="font-semibold text-slate-900 dark:text-white text-sm leading-snug">{f.q}</span>
                    </div>
                    <motion.div animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                      <Plus size={16} className="text-slate-400" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <div className="px-6 pb-5 pt-0">
                          <div className="w-full h-px bg-slate-100 dark:bg-slate-800 mb-4" />
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.a}</p>
                        </div>

                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>

            {filtered.length === 0 && (
              <div className="text-center py-16 text-slate-400">
                <div className="text-4xl mb-4">🔍</div>
                <div className="font-semibold text-slate-600 dark:text-slate-400">No results found</div>
                <div className="text-sm mt-1">Try a different search term or category</div>
              </div>
            )}
          </div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-16 bg-gradient-to-br from-slate-900 to-blue-950 dark:from-slate-900 dark:to-blue-950 rounded-3xl p-10 text-center">
            <h3 className="text-2xl font-black text-white mb-3">Still Have Questions?</h3>
            <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">Our team responds to all inquiries within 24 business hours.</p>
            <Link to="/contact">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-cyan-500/30 cursor-pointer text-sm">
                Contact Our Team <ArrowRight size={14} />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

