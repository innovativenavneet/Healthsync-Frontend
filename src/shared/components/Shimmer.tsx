interface ShimmerProps {
  className?: string
}

export function Shimmer({ className = '' }: ShimmerProps) {
  return <span aria-hidden="true" className={`shimmer-block ${className}`} />
}

export function CardShimmer({ lines = 3 }: { lines?: number }) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      {Array.from({ length: lines }).map((_, index) => (
        <Shimmer
          key={index}
          className={index === lines - 1 ? 'h-3 w-2/5' : 'h-3 w-full'}
        />
      ))}
    </div>
  )
}
