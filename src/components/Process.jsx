import { motion } from 'framer-motion'
import { MessagesSquare, PenTool, Code2, Rocket, Check } from 'lucide-react'
import { lift } from './motion'


// The steps clients go through when working with me
const steps = [
  {
    icon: MessagesSquare,
    title: 'Discover',
    desc: 'We talk about your goals, users and must-have features on a short call or chat.',
    outcome: 'Clear requirements',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    icon: PenTool,
    title: 'Plan & Quote',
    desc: 'You get a written plan with scope, timeline and a fixed price before any work starts.',
    outcome: 'Plan and quote in 24 hours',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    icon: Code2,
    title: 'Build',
    desc: 'I build in small milestones and share live preview links so you can test and give feedback.',
    outcome: 'Regular live previews',
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    icon: Rocket,
    title: 'Launch & Support',
    desc: 'I deploy your product, hand over the code and accounts, and fix issues after launch.',
    outcome: 'Post-launch support',
    color: 'from-pink-500 to-rose-500',
  },
]


export default function Process() {
  return (
    <section id="process" className="relative py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">Process</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-stone-900">How we work together</h2>
          <p className="mt-4 text-stone-600">A simple, transparent process from the first idea to the live launch.</p>
        </motion.div>


        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Line that draws across the steps (large screens) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ originX: 0 }}
            className="hidden lg:block absolute top-[58px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-rose-300"
          />

          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                {...lift}
                className="group relative hover:z-10 overflow-hidden bg-white/85 backdrop-blur-md rounded-3xl p-7 border border-white shadow-sm hover:shadow-2xl transition-shadow"
              >
                {/* Glow on hover */}
                <div className={`pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${s.color} opacity-0 blur-3xl group-hover:opacity-25 transition duration-500`} />

                {/* Large step number */}
                <span className="pointer-events-none absolute top-3 right-5 text-6xl font-extrabold text-stone-100 group-hover:text-indigo-100 transition">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="text-white" size={24} />
                </div>

                <p className="relative mt-6 text-xs font-semibold uppercase tracking-widest text-stone-400">
                  Step {i + 1}
                </p>
                <h3 className="relative mt-1 text-xl font-bold text-stone-900">{s.title}</h3>
                <p className="relative mt-3 text-sm text-stone-600 leading-relaxed">{s.desc}</p>

                <span className="relative mt-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                  <Check size={14} /> {s.outcome}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}