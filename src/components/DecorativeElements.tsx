import React from 'react'

export interface DecorationProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  name:
    | 'blob-buttercream'
    | 'blob-pink'
    | 'blob-powder-blue'
    | 'castle-line-art'
    | 'chocolate-chunk'
    | 'chocolate-drip'
    | 'cupcake-line-art'
    | 'doodle-heart-blue'
    | 'doodle-heart-pink'
    | 'doodle-sparkle'
    | 'doodle-sprinkles'
    | 'wave-divider'
  className?: string
  alt?: string
}

export function Decoration({ name, className = '', alt = '', ...props }: DecorationProps) {
  return (
    <img
      src={`/assets/hb/${name}.svg`}
      className={`hb-decor ${className}`}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading="lazy"
      draggable={false}
      {...props}
    />
  )
}

export function HeroDecorations() {
  return (
    <>
      <Decoration name="blob-powder-blue" className="hb-hero-blob" style={{ left: '-8%', bottom: '-18%' }} />
      <Decoration name="doodle-sprinkles" className="hb-hero-sprinkles hb-hide-mobile" />
      <Decoration name="doodle-heart-blue" className="hb-hero-heart hb-hide-mobile" />
      <Decoration name="chocolate-chunk" className="hb-hero-chocolate hb-product-float hb-hide-mobile" style={{ right: '34%', top: '18%' }} />
    </>
  )
}

export function BestSellersDecorations() {
  return (
    <>
      <Decoration name="doodle-sparkle" className="hb-doodle-medium hb-hide-mobile" style={{ left: '5%', top: '12%' }} />
      <Decoration name="doodle-heart-pink" className="hb-doodle-small hb-hide-mobile" style={{ right: '8%', top: '18%' }} />
    </>
  )
}

export function StoryDecorations() {
  return (
    <Decoration
      name="castle-line-art"
      className="hb-decor opacity-40 dark:opacity-20 pointer-events-none"
      style={{ width: 'min(34vw, 360px)', right: '10%', bottom: '6%' }}
    />
  )
}
