import { Sparkles } from 'lucide-react'
import { Decoration } from './DecorativeElements'

export type AtmosphereVariant =
  | 'menu-index'
  | 'product'
  | 'about'
  | 'location'
  | 'faq'
  | 'party'
  | 'general'

interface PageAtmosphereProps {
  variant?: AtmosphereVariant
  className?: string
}

// Deterministic star field for galaxy atmosphere across subpages
const ATMOSPHERE_STARS = Array.from({ length: 48 }, (_, i) => ({
  id: i,
  x: ((i * 37) + 13) % 98,
  y: ((i * 23) + 7) % 96,
  size: (i % 3) + 1.2,
  opacity: 0.25 + ((i % 5) * 0.13),
  duration: 2.2 + (i % 4) * 0.8,
}))

export default function PageAtmosphere({ variant = 'general', className = '' }: PageAtmosphereProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Soft Cosmic Aurora Blurs */}
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-blue-400/12 via-pink-300/10 to-amber-200/10 dark:from-blue-600/15 dark:via-purple-600/10 dark:to-pink-600/12 blur-3xl" />
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-amber-300/10 via-blue-400/8 to-pink-400/10 dark:from-indigo-600/12 dark:via-purple-600/8 dark:to-blue-600/10 blur-3xl" />
      <div className="absolute -bottom-40 left-1/4 w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-blue-500/10 via-pink-400/8 to-amber-200/10 dark:from-blue-700/12 dark:via-purple-700/8 dark:to-pink-700/10 blur-3xl" />

      {/* Twinkling Galaxy Stars */}
      {ATMOSPHERE_STARS.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white dark:bg-amber-100 shadow-[0_0_6px_rgba(255,255,255,0.7)] animate-pulse"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

      {/* Floating Sparkle Icons */}
      <div
        className="absolute top-28 left-6 text-amber-400/60 animate-bounce"
        style={{ animationDuration: '4s' }}
      >
        <Sparkles size={18} />
      </div>
      <div
        className="absolute top-1/2 right-8 text-pink-400/60 animate-bounce"
        style={{ animationDuration: '4.8s' }}
      >
        <Sparkles size={16} />
      </div>
      <div
        className="absolute bottom-48 left-12 text-blue-400/60 animate-bounce"
        style={{ animationDuration: '5.2s' }}
      >
        <Sparkles size={15} />
      </div>

      {/* Contextual SVG Accents from AGENT-INSTRUCTIONS.md */}
      {variant === 'menu-index' && (
        <>
          <Decoration
            name="blob-powder-blue"
            className="hb-decor opacity-60 dark:opacity-20"
            style={{ width: 'clamp(200px, 28vw, 420px)', left: '-6%', top: '8%' }}
          />
          <Decoration
            name="blob-pink"
            className="hb-decor opacity-45 dark:opacity-15 hb-hide-mobile"
            style={{ width: 'clamp(140px, 18vw, 260px)', right: '2%', top: '35%' }}
          />
          <Decoration
            name="cupcake-line-art"
            className="hb-decor opacity-35 dark:opacity-15"
            style={{ width: 'clamp(160px, 20vw, 280px)', right: '4%', bottom: '8%' }}
          />
          <Decoration
            name="doodle-sparkle"
            className="hb-doodle-medium hb-hide-mobile"
            style={{ left: '4%', top: '22%' }}
          />
          <Decoration
            name="doodle-heart-blue"
            className="hb-doodle-small hb-hide-mobile"
            style={{ right: '8%', top: '15%' }}
          />
        </>
      )}

      {variant === 'product' && (
        <>
          <Decoration
            name="blob-buttercream"
            className="hb-decor opacity-65 dark:opacity-20"
            style={{ width: 'clamp(180px, 24vw, 360px)', right: '-4%', top: '12%' }}
          />
          <Decoration
            name="blob-powder-blue"
            className="hb-decor opacity-55 dark:opacity-18 hb-hide-mobile"
            style={{ width: 'clamp(160px, 22vw, 320px)', left: '-5%', top: '48%' }}
          />
          <Decoration
            name="doodle-sparkle"
            className="hb-doodle-medium hb-hide-mobile"
            style={{ left: '5%', top: '14%' }}
          />
          <Decoration
            name="doodle-heart-pink"
            className="hb-doodle-small hb-hide-mobile"
            style={{ right: '6%', top: '32%' }}
          />
          <Decoration
            name="chocolate-chunk"
            className="hb-hero-chocolate hb-product-float hb-hide-mobile"
            style={{ right: '12%', top: '20%' }}
          />
        </>
      )}

      {variant === 'about' && (
        <>
          <Decoration
            name="castle-line-art"
            className="hidden sm:block opacity-55 dark:opacity-15 pointer-events-none !bottom-auto !top-55 sm:!top-34"
            style={{ width: 'clamp(220px, 32vw, 420px)', right: '8%' }}
          />
          <Decoration
            name="blob-buttercream"
            className="hb-decor opacity-20 dark:opacity-15 pointer-events-none !bottom-auto !top-40 sm:!top-74"
            style={{ width: 'clamp(220px, 32vw, 420px)', right: '-10%' }}
          />
          <Decoration
            name="blob-powder-blue"
            className="hb-decor opacity-70 dark:opacity-25 !top-130 sm:!top-100 pointer-events-none"
            style={{ width: 'clamp(200px, 30vw, 450px)', left: '-8%', top: '10%' }}
          />
          <Decoration
            name="blob-pink"
            className="hb-decor opacity-40 dark:opacity-15 hb-hide-mobile"
            style={{ width: 'clamp(140px, 18vw, 260px)', right: '5%', top: '25%' }}
          />
          <Decoration
            name="castle-line-art"
            className="hb-decor opacity-35 dark:opacity-15 pointer-events-none"
            style={{ width: 'clamp(220px, 32vw, 420px)', right: '4%', bottom: '5%' }}
          />
          <Decoration
            name="doodle-heart-pink"
            className="hb-doodle-small opacity-80 dark:opacity-25 hb-hide-mobile !bottom-auto !top-20 sm:!top-75 -rotate-35"
            style={{ left: '20%', top: '12%' }}
          />
          <Decoration
            name="doodle-sparkle"
            className="hb-doodle-medium hb-hide-mobile"
            style={{ left: '6%', top: '17%' }}
          />
          <Decoration
            name="doodle-heart-blue"
            className="hb-doodle-small opacity-70 dark:opacity-25 hb-hide-mobile !bottom-auto !top-20 sm:!top-100 -rotate-320"
            style={{ right: '10%', top: '12%' }}
          />
          <Sparkles
            size={13}
            className="text-[#F59E0B] hb-doodle-small opacity-70 dark:opacity-25 hb-hide-mobile !bottom-auto !top-20 sm:!top-150 -rotate-320"
            style={{ right: '20%', top: '12%' }}
           />
        </>
      )}

      {variant === 'location' && (
        <>
          <Decoration
            name="blob-powder-blue"
            className="hb-decor opacity-60 dark:opacity-20"
            style={{ width: 'clamp(200px, 26vw, 380px)', left: '-6%', top: '10%' }}
          />
          <Decoration
            name="blob-buttercream"
            className="hb-decor opacity-55 dark:opacity-18 hb-hide-mobile"
            style={{ width: 'clamp(180px, 22vw, 320px)', right: '-4%', top: '42%' }}
          />
          <Decoration
            name="doodle-sparkle"
            className="hb-doodle-medium hb-hide-mobile"
            style={{ right: '6%', top: '14%' }}
          />
          <Decoration
            name="doodle-heart-blue"
            className="hb-doodle-small hb-hide-mobile"
            style={{ left: '5%', top: '30%' }}
          />
        </>
      )}

      {variant === 'faq' && (
        <>
          <Decoration
            name="cupcake-line-art"
            className="hb-decor opacity-40 dark:opacity-15"
            style={{ width: 'clamp(160px, 20vw, 300px)', right: '5%', top: '8%' }}
          />
          <Decoration
            name="blob-pink"
            className="hb-decor opacity-40 dark:opacity-15 hb-hide-mobile"
            style={{ width: 'clamp(160px, 20vw, 280px)', left: '-4%', top: '38%' }}
          />
          <Decoration
            name="doodle-sparkle"
            className="hb-doodle-medium hb-hide-mobile"
            style={{ left: '6%', top: '15%' }}
          />
          <Decoration
            name="doodle-heart-pink"
            className="hb-doodle-small hb-hide-mobile"
            style={{ right: '8%', top: '24%' }}
          />
        </>
      )}

      {variant === 'party' && (
        <>
          <Decoration
            name="cupcake-line-art"
            className="hb-decor opacity-40 dark:opacity-18"
            style={{ width: 'clamp(170px, 22vw, 320px)', right: '4%', top: '10%' }}
          />
          <Decoration
            name="blob-buttercream"
            className="hb-decor opacity-65 dark:opacity-20 hb-hide-mobile"
            style={{ width: 'clamp(180px, 22vw, 320px)', left: '-5%', top: '35%' }}
          />
          <Decoration
            name="doodle-sprinkles"
            className="hb-decor hb-hide-mobile"
            style={{ width: '70px', left: '8%', top: '14%', transform: 'rotate(-10deg)' }}
          />
          <Decoration
            name="doodle-sparkle"
            className="hb-doodle-medium hb-hide-mobile"
            style={{ right: '12%', top: '25%' }}
          />
          <Decoration
            name="doodle-heart-pink"
            className="hb-doodle-small hb-hide-mobile"
            style={{ left: '6%', top: '50%' }}
          />
        </>
      )}
    </div>
  )
}
