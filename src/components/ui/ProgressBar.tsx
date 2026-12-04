/**
 * ProgressBar — thin indeterminate loader shown during API data fetches.
 * Props: loading: boolean
 * - loading=true  → animated blue bar on a gray track
 * - loading=false → renders nothing
 */

interface ProgressBarProps {
  loading: boolean
}

export function ProgressBar({ loading }: ProgressBarProps) {
  if (!loading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div
        role="progressbar"
        aria-label="Loading"
        aria-busy
        className="w-64 h-1 rounded-full bg-gray-200 overflow-hidden"
      >
        <style>{`
          @keyframes cmd-progress-slide {
            0%   { transform: translateX(-100%); }
            100% { transform: translateX(400%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .cmd-progress-indicator {
              animation: none !important;
              transform: translateX(0) !important;
              width: 100% !important;
            }
          }
        `}</style>
        <div
          className="cmd-progress-indicator h-full w-1/4 rounded-full bg-blue-500"
          style={{
            animation: 'cmd-progress-slide 1.4s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  )
}
