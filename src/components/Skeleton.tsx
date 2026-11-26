import { useState, useEffect, useRef } from 'react'

/**
 * Primitive Skeleton shimmer placeholder component.
 * Adapts automatically to light & dark themes with brand-coherent pastel shimmer.
 */
export function Skeleton({
  className = '',
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`relative overflow-hidden bg-slate-200/80 dark:bg-slate-800/80 rounded-xl ${className}`}
      style={style}
      aria-hidden="true"
      {...props}
    >
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 dark:via-white/10 to-transparent animate-shimmer" />
    </div>
  )
}

/**
 * Drop-in Image with integrated Skeleton Loader.
 * Displays a smooth shimmer until the image loads, then cleanly crossfades the image in.
 */
export interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  skeletonClassName?: string
  containerClassName?: string
  aspectRatio?: string
}

export function SkeletonImage({
  src,
  alt = '',
  className = '',
  skeletonClassName = '',
  containerClassName = '',
  aspectRatio,
  onLoad,
  onError,
  style,
  ...props
}: SkeletonImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  // Check if image is already cached in browser memory on mount
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true)
    }
  }, [src])

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`}
      style={aspectRatio ? { aspectRatio, ...style } : style}
    >
      {/* Shimmer Skeleton Placeholder while loading */}
      {!isLoaded && !hasError && (
        <Skeleton className={`absolute inset-0 w-full h-full ${skeletonClassName}`} />
      )}

      {/* Actual Image */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={(e) => {
          setIsLoaded(true)
          onLoad?.(e)
        }}
        onError={(e) => {
          setHasError(true)
          setIsLoaded(true)
          onError?.(e)
        }}
        {...props}
      />
    </div>
  )
}

/**
 * Drop-in Video with integrated Skeleton Loader.
 * Shows skeleton shimmer until metadata and first frame are ready.
 */
export interface SkeletonVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  skeletonClassName?: string
  containerClassName?: string
}

export function SkeletonVideo({
  className = '',
  skeletonClassName = '',
  containerClassName = '',
  onLoadedData,
  ...props
}: SkeletonVideoProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {!isLoaded && (
        <Skeleton className={`absolute inset-0 w-full h-full ${skeletonClassName}`} />
      )}
      <video
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoadedData={(e) => {
          setIsLoaded(true)
          onLoadedData?.(e)
        }}
        {...props}
      />
    </div>
  )
}

/**
 * Composite Product Card Skeleton placeholder.
 */
export function ProductCardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 p-4 shadow-sm flex flex-col justify-between ${className}`}
    >
      {/* Product Image placeholder */}
      <Skeleton className="w-full aspect-square rounded-2xl mb-3.5" />

      {/* Category Pill */}
      <Skeleton className="w-20 h-4 rounded-full mb-2" />

      {/* Title & Price */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <Skeleton className="w-3/4 h-5 rounded-md" />
        <Skeleton className="w-14 h-5 rounded-full" />
      </div>

      {/* Description lines */}
      <Skeleton className="w-full h-3 rounded-md mb-1.5" />
      <Skeleton className="w-4/5 h-3 rounded-md mb-4" />

      {/* Bottom Action Button */}
      <Skeleton className="w-full h-10 rounded-full" />
    </div>
  )
}

/**
 * Composite Review Card Skeleton placeholder.
 */
export function ReviewCardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-[22px] bg-white dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 p-4 shadow-sm flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <Skeleton className="w-11 h-11 rounded-full shrink-0" />
        <div className="flex-1">
          <Skeleton className="w-28 h-4 rounded-md mb-1.5" />
          <Skeleton className="w-20 h-3 rounded-md" />
        </div>
      </div>
      <Skeleton className="w-full h-20 rounded-xl mb-3" />
      <Skeleton className="w-32 h-4 rounded-full" />
    </div>
  )
}

/**
 * Composite Instagram Feed Item Skeleton placeholder.
 */
export function InstagramCardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-square rounded-2xl overflow-hidden ${className}`}>
      <Skeleton className="w-full h-full" />
    </div>
  )
}
