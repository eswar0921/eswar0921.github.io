interface EswarLogoProps {
  size?: number;
  className?: string;
}

export default function EswarLogo({ size = 20, className = '' }: EswarLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="5"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.25"
      />
      <path
        d="M10 9.5H22M10 16H18.5M10 22.5H22M10 9.5V22.5"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
      />
      <circle cx="22" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}
