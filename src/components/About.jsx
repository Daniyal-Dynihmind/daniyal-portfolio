import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Server, LayoutDashboard, ShoppingBag } from 'lucide-react'
import { lift, liftSoft } from './motion'


// Service focus areas shown as cards
const focusAreas = [
  { icon: Mic, title: 'AI Voice & Automation', desc: 'Voice receptionists, n8n workflows and calendar booking', color: 'from-indigo-500 to-violet-500' },
  { icon: Server, title: 'Full-Stack Platforms', desc: 'React frontends with Python FastAPI and Supabase', color: 'from-violet-500 to-fuchsia-500' },
  { icon: LayoutDashboard, title: 'Web Apps & SaaS', desc: 'Dashboards, CRMs, booking systems and admin panels', color: 'from-fuchsia-500 to-pink-500' },
  { icon: ShoppingBag, title: 'E-commerce', desc: 'Online stores, product pages and checkout', color: 'from-cyan-500 to-teal-500' },
]

// Skills grouped into tabs, so they take less space
const skillGroups = {
  Frontend: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Three.js / WebGL'],
  Backend: ['Node.js', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL & RLS', 'Edge Functions'],
  'AI & Automation': ['Retell AI', 'n8n', 'Gemini API', 'Google Calendar API', 'REST APIs & Webhooks'],
  'Commerce & Tools': ['E-commerce Development', 'Shopify', 'Stripe Payments', 'Vercel', 'Git & GitHub'],
}

const highlights = [
  { label: 'Clear communication', icon: '💬' },
  { label: 'On-time delivery', icon: '⏱️' },
  { label: 'Clean, responsive UI', icon: '🎨' },
  { label: 'Post-launch support', icon: '🛠️' },
  { label: 'Security-first builds', icon: '🔒' },
  { label: 'Live demos, not mockups', icon: '🚀' },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
}

const card =
  'relative hover:z-10 rounded-3xl bg-white/80 backdrop-blur-md border border-white shadow-sm hover:shadow-xl transition-shadow'


export default function About() {
  const groups = Object.keys(skillGroups)
  const [tab, setTab] = useState(groups[0])

  return (
    <section id="about" className="relative py-20 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Intro */}
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="grid md:grid-cols-5 gap-6 md:gap-12 items-end">
          <div className="md:col-span-2">
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">About Me</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-stone-900">
              A builder who ships fast and cares about details
            </h2>
          </div>

          <div className="md:col-span-3 space-y-4 text-stone-600 leading-relaxed">
            <p>
              I'm a full-stack developer and AI builder. I build{' '}
              <span className="font-semibold text-stone-800">AI voice receptionists</span>,{' '}
              <span className="font-semibold text-stone-800">n8n automations</span> and full-stack platforms with
              React, Python FastAPI and Supabase, with private keys always kept server-side.
            </p>
            <p>
              Recent work includes <span className="font-semibold text-stone-800">Dunehaven</span>, an AI voice
              receptionist for a Dubai clinic, and <span className="font-semibold text-stone-800">DiyarIQ</span>, a
              multilingual UAE real-estate platform. I also build SaaS dashboards, booking systems, restaurant
              websites and online stores, and support every product after launch.
            </p>
          </div>
        </motion.div>


        {/* Focus cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {focusAreas.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                {...fadeUp}
                {...lift}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`${card} p-6`}
              >
                <span className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-md`}>
                  <Icon className="text-white" size={20} />
                </span>
                <p className="mt-4 font-bold text-stone-900">{f.title}</p>
                <p className="mt-1 text-sm text-stone-500">{f.desc}</p>
              </motion.div>
            )
          })}
        </div>


        {/* Skills tabs + highlights */}
        <div className="mt-4 grid lg:grid-cols-5 gap-4">
          <motion.div {...fadeUp} {...liftSoft} transition={{ duration: 0.5 }} className={`${card} lg:col-span-3 p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-bold text-stone-900">Tech I work with</p>
              <div role="tablist" aria-label="Skill groups" className="flex flex-wrap gap-1 p-1 rounded-full bg-stone-100">
                {groups.map((g) => (
                  <button
                    key={g}
                    role="tab"
                    aria-selected={tab === g}
                    onClick={() => setTab(g)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                      tab === g ? 'bg-white text-indigo-600 shadow' : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-5 flex flex-wrap gap-2"
            >
              {skillGroups[tab].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-white border border-stone-200 text-sm font-medium text-stone-700 shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div {...fadeUp} {...liftSoft} transition={{ duration: 0.5, delay: 0.1 }} className={`${card} lg:col-span-2 p-6`}>
            <p className="font-bold text-stone-900">Why clients work with me</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-2 text-sm font-semibold text-stone-700">
                  <span className="text-lg">{h.icon}</span>
                  {h.label}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}