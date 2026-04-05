e thimport { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowUpRight, Linkedin, Twitter, Globe } from 'lucide-react';

const associations = [
  'ARAMCO · Saudi Arabia', 'L&T · Doha Qatar', 'Trans Emirates · Dubai', 'J&P Overseas · Qatar',
  'Gulf Elite Contracting · UAE', 'CCC Contracting · Dubai', 'Unitech · Gurgaon', 'Bestech · Gurgaon',
  'RDC · Gurgaon', 'Shoba Contracting · Dubai', 'United Technocrate · Chandigarh', 'KL Airport · Malaysia',
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-[#010409] text-slate-300">
      {/* Marquee ticker */}
      <div className="border-b border-slate-800 py-3 overflow-hidden">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[...associations, ...associations].map((a, i) => (
            <span key={i} className="text-[10px] tracking-widest uppercase text-slate-500 font-mono flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 inline-block" />{a}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-sm">VS</span>
            </div>
            <div>
              <div className="font-black text-white text-sm tracking-tight">VS ENGINEERING</div>
              <div className="text-[9px] text-cyan-400 tracking-widest uppercase font-medium">& Overseas Manpower Solutions</div>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            A multidisciplinary engineering & technology firm delivering end-to-end solutions across civil, architectural, structural, MEP, and IT domains — globally.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-sm text-slate-400"><MapPin size={12} className="text-cyan-500" /> India · UAE · Qatar · Saudi Arabia · Europe</div>
            <div className="flex items-center gap-2 text-sm text-slate-400"><Mail size={12} className="text-cyan-500" /> info@vsengineering.com</div>
            <div className="flex items-center gap-2 text-sm text-slate-400"><Phone size={12} className="text-cyan-500" /> +91 98765 43210</div>
          </div>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Twitter, Globe].map((SocialIcon, i) => (
            <button key={i} className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-cyan-600 flex items-center justify-center transition-colors">
              <SocialIcon size={13} className="text-slate-400" />
            </button>
          ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-5">Navigation</div>
          <div className="flex flex-col gap-3">
            {[['Home', '/'], ['Services', '/services'], ['Projects', '/projects'], ['Manpower', '/manpower'], ['Technology', '/technology'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([label, path]) => (
              <Link key={path} to={path} className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1 group">
                {label} <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-5">Services</div>
          <div className="flex flex-col gap-3">
            {['PMC Consultancy', 'Civil Works', 'MEP Services', 'Design & Engineering', 'IT Solutions', 'Manpower Supply', 'Supervision', 'Smart Infrastructure'].map(s => (
              <span key={s} className="text-sm text-slate-400">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        <p className="text-xs text-slate-600">© 2026 VS Engineering & Overseas Manpower Solutions. All rights reserved.</p>
        <p className="text-xs text-slate-600 font-mono tracking-wider">ENGINEERING THE FUTURE · GLOBALLY</p>
      </div>
    </footer>
  );
}
