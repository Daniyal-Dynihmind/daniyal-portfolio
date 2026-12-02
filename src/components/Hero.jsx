import { useEffect, useState } from 'react'
import {
  motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion,
} from 'framer-motion'
import { ArrowRight, PhoneCall, ArrowUpRight } from 'lucide-react'

// Rotating line under the headline. Edit to change what you want to highlight.
const roles = [
  'AI voice receptionists',
  'n8n workflow automation',
  'React + Python platforms',
  'booking systems',
  'SaaS dashboards',
]

// Quick stats shown under the buttons
const stats = [
  { value: '8', label: 'Live products' },
  { value: '24h', label: 'Plan & quote' },
  { value: '1–2 wks', label: 'Typical MVP' },
]

// Floating glass chips around the photo
const chips = [
  { emoji: '🎙️', text: 'Retell AI · voice agents', position: '-top-6 left-6 md:left-10', delay: 0 },
  { emoji: '⚙️', text: 'n8n · automation', position: 'top-[26%] -left-8 md:-left-16 hidden sm:flex', delay: 1.1 },
  { emoji: '🛡️', text: 'Supabase · RLS', position: 'top-[58%] -right-6 md:-right-12', delay: 0.6 },
]

// Latest project shown on the card over the photo
const latest = {
  title: 'Dunehaven Reception Desk',
  sub: 'AI voice receptionist that books real appointments',
  href: 'https://dunehaven-reception-desk.vercel.app/',
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion) return undefined
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [reduceMotion])

  // 3D tilt and light sheen that follow the cursor
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 }
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), springConfig)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), springConfig)
  const sheen = useTransform([mx, my], ([x, y]) =>
    `radial-gradient(circle at ${50 + x * 70}% ${50 + y * 70}%, rgba(255,255,255,0.38), transparent 60%)`
  )

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Floating background blobs */}
      <div className="blob w-[420px] h-[420px] bg-indigo-400 -top-24 -left-24" />
      <div className="blob w-[380px] h-[380px] bg-pink-400 top-1/3 -right-20" />
      <div className="blob w-[300px] h-[300px] bg-violet-300 bottom-0 left-1/3" />

      <div className="relative max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-semibold text-stone-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for new projects
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-stone-900">
            I turn ideas into{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent">
              working products
            </span>
          </h1>

          {/* Rotating focus line */}
          <p className="mt-5 flex flex-wrap items-center gap-x-2 text-lg md:text-xl font-semibold text-stone-800">
            <span className="font-medium text-stone-500">Currently building</span>
            <span className="relative inline-block h-7 md:h-8 min-w-[24ch] overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-0 top-0 whitespace-nowrap text-indigo-600"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>

          <p className="mt-5 text-lg text-stone-600 max-w-xl leading-relaxed">
            Hi, I'm Daniyal — a full-stack developer and AI builder for startups and small businesses
            worldwide. I ship fast with React, Python FastAPI, Supabase, n8n and Retell AI, and as a
            System Administrator I make sure what I build keeps running reliably after launch.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Start a Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </a>
            <a
              href={latest.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-stone-200 text-stone-800 font-semibold hover:border-indigo-300 hover:-translate-y-0.5 transition"
            >
              <PhoneCall size={18} className="text-indigo-600" />
              Try the AI receptionist
            </a>
          </div>
          <a
            href="#projects"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-stone-500 hover:text-indigo-600 transition"
          >
            or browse all projects <ArrowUpRight size={14} />
          </a>

          {/* Stats */}
          <div className="mt-10 flex items-center gap-8">
            {stats.map((s, i) => (
              <div key={s.label} className={i ? 'pl-8 border-l border-stone-200' : ''}>
                <p className="text-2xl font-extrabold text-stone-900">{s.value}</p>
                <p className="text-xs text-stone-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: 3D photo card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-fit mt-10 md:mt-0"
          style={{ perspective: 1200 }}
          onMouseMove={reduceMotion ? undefined : handleMove}
          onMouseLeave={handleLeave}
        >
          {/* Soft glow behind the photo */}
          <div
            className="absolute inset-0 -m-10 rounded-full bg-gradient-to-tr from-indigo-400/40 via-pink-300/30 to-violet-300/40 blur-3xl"
            aria-hidden="true"
          />

          <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative">
            {/* Animated gradient frame */}
            <div className="relative rounded-[2.75rem] p-[3px] overflow-hidden shadow-2xl shadow-indigo-500/30">
              <div
                className="absolute -inset-[45%] bg-[conic-gradient(from_0deg,#6366f1,#ec4899,#a855f7,#06b6d4,#6366f1)] animate-[spin_12s_linear_infinite]"
                aria-hidden="true"
              />
              <div className="relative rounded-[2.6rem] overflow-hidden bg-white">
                <img
                  src="/me.jpg"
                  alt="Daniyal Dynihmind"
                  className="block w-72 h-72 md:w-96 md:h-96 object-cover"
                />
                {/* Light sheen that follows the cursor */}
                <motion.div
                  style={{ background: sheen }}
                  className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-stone-900/50 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Floating glass chips */}
            {chips.map((chip) => (
              <motion.div
                key={chip.text}
                style={{ z: 40 }}
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4 + chip.delay, repeat: Infinity, ease: 'easeInOut', delay: chip.delay }}
                className={`absolute ${chip.position} inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur border border-white shadow-lg shadow-indigo-500/10 text-xs font-semibold text-stone-700`}
              >
                <span>{chip.emoji}</span>
                {chip.text}
              </motion.div>
            ))}

            {/* Latest project card */}
            <motion.a
              href={latest.href}
              target="_blank"
              rel="noreferrer"
              style={{ z: 60 }}
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="group absolute -bottom-7 -left-4 md:-left-10 max-w-[15rem] bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-white px-5 py-4 hover:shadow-2xl transition"
            >
              <p className="flex items-center gap-2 text-xs text-stone-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Latest project · Live
              </p>
              <p className="mt-1 font-bold text-stone-900 leading-tight">{latest.title}</p>
              <p className="mt-1 text-xs text-stone-500 leading-snug">{latest.sub}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                Try it <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}