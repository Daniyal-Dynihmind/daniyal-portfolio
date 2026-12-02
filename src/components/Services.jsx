import { motion } from 'framer-motion'
import { lift } from './motion'
import {
  PhoneCall, Workflow, Layers, Rocket, LayoutDashboard, CalendarCheck,
  UtensilsCrossed, Bot, Globe, Check, Clock, Sparkles, ArrowUpRight,
} from 'lucide-react'

// Services offered to clients. Edit titles, points, delivery times and example links here.
const services = [
  {
    icon: PhoneCall,
    title: 'AI Voice Receptionists & Call Agents',
    desc: 'An AI receptionist that answers calls or talks on your website, handles common questions, checks live availability, books appointments and notifies you — 24/7.',
    points: [
      'Live calendar checks and confirm-before-book',
      'Email and dashboard notification for every booking',
      'Web calls today; phone line (Twilio / Retell) when you are ready',
    ],
    delivery: '2 to 3 weeks',
    example: { label: 'Try the live demo', href: 'https://dunehaven-reception-desk.vercel.app/' },
    featured: true,
    color: 'from-indigo-500 to-violet-500',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    desc: 'Connect the tools you already use so bookings, leads and notifications move automatically — no more copy-pasting between apps.',
    points: [
      'n8n flows for Google Calendar, email, CRM and databases',
      'AI steps for triage, summaries and replies',
      'Secure webhooks with logging and retries',
    ],
    delivery: '3 to 7 days',
    example: { label: 'See a real workflow', href: 'https://github.com/Daniyal-Dynihmind/dunehaven-reception-desk' },
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    icon: Layers,
    title: 'Full-Stack Platforms',
    desc: 'Complete products with a React frontend, Python FastAPI backend and Supabase PostgreSQL — built security-first from day one.',
    points: [
      'Role-based dashboards with auth and Row Level Security',
      'Multi-language UI, including Arabic and Urdu RTL',
      'Keys kept server-side, origin allow-lists, rate limiting',
    ],
    delivery: '4 to 8 weeks',
    example: { label: 'Explore DiyarIQ', href: 'https://diyariq-web.vercel.app/' },
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    icon: Rocket,
    title: 'MVP & Web Apps',
    desc: 'Validate your startup idea with a working product your first users can try — fast.',
    points: [
      'Core features first, clean and scalable structure',
      'Live preview links while we build',
      'Ready to grow into a full product',
    ],
    delivery: '1 to 2 weeks',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: LayoutDashboard,
    title: 'SaaS & Dashboards',
    desc: 'CRMs, invoicing tools, analytics and admin panels built around your real workflow.',
    points: [
      'Search, filters, status management and summary cards',
      'PDF export, branding and role-based access',
      'Charts and reports your team actually reads',
    ],
    delivery: '2 to 4 weeks',
    example: { label: 'See ClientFlow CRM', href: 'https://clientflow-crm-red.vercel.app/' },
    color: 'from-indigo-500 to-cyan-500',
  },
  {
    icon: CalendarCheck,
    title: 'Booking Systems',
    desc: 'Online appointments for salons, clinics and gyms with live time slots and an admin dashboard.',
    points: [
      'Only free slots shown; double bookings blocked',
      'Services with prices and durations',
      'Owner dashboard for bookings and status updates',
    ],
    delivery: '5 to 10 days',
    example: { label: 'See Glow Studio', href: 'https://glow-studio-booking-mu.vercel.app/' },
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant Websites',
    desc: 'Digital menus, cart, WhatsApp ordering and table reservations that look premium on mobile.',
    points: [
      'Category tabs, search and animated dish cards',
      'One-click WhatsApp orders',
      'Reservation form with validation',
    ],
    delivery: '5 to 7 days',
    example: { label: 'See Spice Route', href: 'https://spice-route-restaurant-tan.vercel.app/' },
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: Bot,
    title: 'AI Integration',
    desc: 'Add useful AI to your existing product: summaries, content generation, triage and bilingual copy using Google Gemini.',
    points: [
      'AI calls routed through a secure backend proxy',
      'Guardrails so the model only does what it should',
      'Fits into your current stack',
    ],
    delivery: '3 to 7 days',
    example: { label: 'See AI Resume Builder', href: 'https://ai-resume-builder-theta-sand.vercel.app/' },
    color: 'from-emerald-500 to-lime-500',
  },
  {
    icon: Globe,
    title: 'Landing Pages & Websites',
    desc: 'Fast, responsive, conversion-focused pages for businesses — new builds or a redesign of what you have.',
    points: [
      'Services, pricing, FAQ and contact forms',
      'Mobile-first and quick to load',
      'Redesign and bug fixing for existing sites',
    ],
    delivery: '3 to 7 days',
    example: { label: 'See Nexora Digital', href: 'https://agency-landing-page-taupe-kappa.vercel.app/' },
    color: 'from-amber-500 to-orange-500',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 px-5 bg-white/60">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">Services</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-stone-900">What I can build for you</h2>
          <p className="mt-4 text-stone-600">
            From an AI receptionist that books appointments to a full SaaS platform, I cover the whole
            journey — design, build, automate and launch.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon
            const dark = Boolean(s.featured)
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                {...lift}
                className={`group relative hover:z-10 flex flex-col rounded-3xl p-7 border transition-shadow ${
                  dark
                    ? 'bg-stone-900 border-stone-800 text-white shadow-2xl shadow-indigo-500/20'
                    : 'bg-white border-stone-100 shadow-sm hover:shadow-xl'
                }`}
              >
                {s.featured && (
                  <span className="absolute top-5 right-5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-semibold ring-1 ring-indigo-400/40">
                    <Sparkles size={12} /> Most requested
                  </span>
                )}

                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="text-white" size={22} />
                </div>

                <h3 className={`mt-5 text-xl font-bold ${dark ? 'text-white' : 'text-stone-900'}`}>{s.title}</h3>
                <p className={`mt-2 leading-relaxed ${dark ? 'text-stone-300' : 'text-stone-600'}`}>{s.desc}</p>

                <ul className="mt-5 space-y-2">
                  {s.points.map((point) => (
                    <li key={point} className={`flex items-start gap-2 text-sm ${dark ? 'text-stone-200' : 'text-stone-700'}`}>
                      <Check size={16} className={`mt-0.5 shrink-0 ${dark ? 'text-indigo-300' : 'text-indigo-600'}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className={`mt-auto pt-5 flex items-center justify-between gap-3 border-t ${dark ? 'border-white/10' : 'border-stone-100'}`} style={{ marginTop: 'auto' }}>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${dark ? 'text-stone-300' : 'text-stone-500'}`}>
                    <Clock size={14} /> {s.delivery}
                  </span>
                  {s.example && (
                    <a
                      href={s.example.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 text-sm font-semibold transition ${
                        dark ? 'text-indigo-300 hover:text-white' : 'text-indigo-600 hover:text-indigo-800'
                      }`}
                    >
                      {s.example.label} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-500/20"
        >
          <div>
            <h3 className="text-2xl font-extrabold">Not sure which one fits?</h3>
            <p className="mt-2 text-indigo-100">
              Send me your idea and I will reply with a clear plan and a quote within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition"
            >
              Get a quote
            </a>
            <a
              href="https://wa.me/923232621608"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-white/40 font-semibold hover:bg-white/10 transition"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}