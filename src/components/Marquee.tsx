import { motion } from 'framer-motion'

const MARQUEE_TEXT = 'FRESHLY CRAFTED DAILY ✦ SWEET INDULGENCE ✦ HANDCRAFTED DESSERTS ✦ MILKSHAKES & MORE ✦ MADE WITH LOVE ✦ HAPPY BEGINNING ✦ '

export default function Marquee() {
  const doubled = MARQUEE_TEXT + MARQUEE_TEXT

  return (
    <div
      className="w-full overflow-hidden py-4 select-none"
      style={{ backgroundColor: '#015de4' }}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 100,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        <span
          className="text-white font-semibold text-sm tracking-widest uppercase"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {doubled}
        </span>
        <span
          className="text-white font-semibold text-sm tracking-widest uppercase"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {doubled}
        </span>
      </motion.div>
    </div>
  )
}
