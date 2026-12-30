export function DevPathLogo({
  size = 36,
  animated = false,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="DEVPATH logo mark"
    >
      <defs>
        <linearGradient id="devpathDGrad" x1="8" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#20C8F5" />
          <stop offset="48%" stopColor="#3478FF" />
          <stop offset="100%" stopColor="#A66BFF" />
        </linearGradient>
        <linearGradient id="devpathDInner" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A66BFF" />
          <stop offset="100%" stopColor="#20C8F5" />
        </linearGradient>
      </defs>

      {/* Bold geometric rounded D ribbon matching uploaded DEVPATH mark */}
      <path
        d="M14 14C14 10.6863 16.6863 8 20 8H30C44.3594 8 56 19.6406 56 34C56 48.3594 44.3594 60 30 60H20C16.6863 60 14 57.3137 14 54V42.5C14 40.0147 16.0147 38 18.5 38H23C25.4853 38 27.5 40.0147 27.5 42.5V46.5H30C36.9036 46.5 42.5 40.9036 42.5 34C42.5 27.0964 36.9036 21.5 30 21.5H18.5C16.0147 21.5 14 19.4853 14 17V14Z"
        fill={animated ? "none" : "url(#devpathDGrad)"}
        stroke="url(#devpathDGrad)"
        strokeWidth={animated ? "3.5" : "0"}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "intro-logo-draw" : ""}
      />
      {animated && (
        <path
          d="M14 14C14 10.6863 16.6863 8 20 8H30C44.3594 8 56 19.6406 56 34C56 48.3594 44.3594 60 30 60H20C16.6863 60 14 57.3137 14 54V42.5C14 40.0147 16.0147 38 18.5 38H23C25.4853 38 27.5 40.0147 27.5 42.5V46.5H30C36.9036 46.5 42.5 40.9036 42.5 34C42.5 27.0964 36.9036 21.5 30 21.5H18.5C16.0147 21.5 14 19.4853 14 17V14Z"
          fill="url(#devpathDGrad)"
          className="intro-logo-fill"
        />
      )}
      {/* Floating inner cyan accent node matching the futuristic D cutout */}
      <circle
        cx="21"
        cy="30"
        r="5.2"
        fill="url(#devpathDInner)"
        className={animated ? "intro-logo-dot" : ""}
      />
    </svg>
  );
}
