import { motion } from 'framer-motion'

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function AboutSection() {
  const lines = [
    'Happy Beginning was born from a simple belief —',
    'that the finest moments in life are sweetened with love.',
    '',
    'We blend age-old recipes with modern flair to craft desserts',
    'that feel like coming home.',
    '',
    'Every bite is a beginning — of joy, of warmth, of something beautiful.',
  ]

  return (
    <section id="about" className="py-20" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="order-2 md:order-1">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#015de4] text-sm font-semibold tracking-widest uppercase"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-bold mt-2 mb-8"
              style={{ color: 'var(--color-text)' }}
            >
              Sweet Beginnings,<br />Lasting Memories
            </motion.h2>
            <div className="space-y-1">
              {lines.map((line, i) =>
                line === '' ? (
                  <div key={i} className="h-4" />
                ) : (
                  <motion.p
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={textVariants}
                    className="text-lg leading-relaxed opacity-80"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {line}
                  </motion.p>
                )
              )}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 flex gap-10"
            >
              {[['2024', 'Founded'], ['5000+', 'Happy Guests'], ['50+', 'Menu Items']].map(([num, label]) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-bold text-[#015de4]" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {num}
                  </div>
                  <div className="text-sm mt-1 opacity-60" style={{ color: 'var(--color-text)' }}>
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: image */}
          <div className="order-1 md:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-3xl bg-[#015de4] translate-x-4 translate-y-4" />
              <img
                src="/images/about.jpg"
                alt="Happy Beginning kitchen"
                className="relative w-full max-w-sm rounded-3xl object-cover shadow-2xl"
                style={{ aspectRatio: '4/5' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
