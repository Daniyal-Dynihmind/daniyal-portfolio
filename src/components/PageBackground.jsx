import { motion, useScroll, useTransform } from 'framer-motion'


// Soft gradient blobs behind the whole page. Each moves at a different speed on scroll.
const blobs = [
  { pos: '-top-40 -left-40', size: 'w-[520px] h-[520px]', color: 'bg-indigo-300', speed: -140 },
  { pos: 'top-[28%] -right-40', size: 'w-[460px] h-[460px]', color: 'bg-pink-300', speed: 180 },
  { pos: '-bottom-24 left-[8%]', size: 'w-[420px] h-[420px]', color: 'bg-cyan-200', speed: -100 },
  { pos: 'top-[55%] left-[42%]', size: 'w-[360px] h-[360px]', color: 'bg-violet-300', speed: 130 },
]


function Blob({ pos, size, color, speed, progress, delay }) {
  const y = useTransform(progress, [0, 1], [0, speed])
  return (
    <motion.div style={{ y }} className={`absolute ${pos}`}>
      <div className={`mesh-blob ${size} ${color}`} style={{ animationDelay: `${delay}s` }} />
    </motion.div>
  )
}


export default function PageBackground() {
  const { scrollYProgress } = useScroll()

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((b, i) => (
        <Blob key={i} {...b} progress={scrollYProgress} delay={i * -6} />
      ))}
      <div className="page-dots absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/40" />
    </div>
  )
}