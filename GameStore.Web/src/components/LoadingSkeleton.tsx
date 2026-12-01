// SUMMARY: Loading skeleton for the games table.
// Renders animated placeholder rows that mirror the table layout
// while data is being fetched from the API.
export function LoadingSkeleton() {
  return (
    <div
      className="rounded-lg border overflow-hidden"
      role="status"
      aria-label="Loading games…"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Fake header */}
      <div
        className="px-4 py-2.5 flex gap-4"
        style={{ borderBottom: '1px solid var(--border)', background: 'var(--code-bg)' }}
      >
        {[140, 80, 60, 90].map((w, i) => (
          <SkeletonBar key={i} width={w} height={12} />
        ))}
      </div>
      {/* Fake rows */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="px-4 py-3 flex items-center gap-4"
          style={{ borderTop: i > 0 ? '1px solid var(--border)' : undefined }}
        >
          <SkeletonBar width={180} height={14} />
          <SkeletonBar width={64} height={20} rounded />
          <SkeletonBar width={72} height={14} className="ml-auto" />
          <SkeletonBar width={96} height={14} />
          <SkeletonBar width={48} height={28} rounded />
        </div>
      ))}
    </div>
  );
}

interface SkeletonBarProps {
  width: number;
  height: number;
  rounded?: boolean;
  className?: string;
}

function SkeletonBar({ width, height, rounded, className = '' }: SkeletonBarProps) {
  return (
    <div
      className={`animate-pulse shrink-0 ${rounded ? 'rounded-full' : 'rounded'} ${className}`}
      style={{ width, height, background: 'var(--border)' }}
    />
  );
}
