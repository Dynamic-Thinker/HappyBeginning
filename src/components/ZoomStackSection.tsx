import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ZoomStackSectionProps {
  children: React.ReactNode
  id?: string
  className?: string
  style?: React.CSSProperties
  isLast?: boolean
}

export default function ZoomStackSection({
  children,
  id,
  className = '',
  style = {},
  isLast = false,
}: ZoomStackSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Subtle zoom-out stack effect as the next section scrolls up over it
  const scale = useTransform(scrollYProgress, [0, 1], isLast ? [1, 1] : [1, 0.94])
  const opacity = useTransform(scrollYProgress, [0.65, 1], isLast ? [1, 1] : [1, 0.75])
  const borderRadius = useTransform(scrollYProgress, [0, 1], isLast ? ['0px', '0px'] : ['0px', '36px'])

  return (
    <div ref={containerRef} id={id} className={`relative ${className}`} style={style}>
      <motion.div
        style={{
          scale,
          opacity,
          borderRadius,
        }}
        className="origin-top transition-shadow duration-500 overflow-hidden"
      >
        {children}
      </motion.div>
    </div>
  )
}
