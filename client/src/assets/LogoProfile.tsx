interface LogoProfileProps {
  className?: string;
}

export function LogoProfile({ className = "h-8 w-auto" }: LogoProfileProps) {
  return (
    <svg
      viewBox="0 0 115 35"
      fill="none"
      xmlns="http://w3.org"
      aria-label="ProfileCV logo"
      className={className}
    >
      <text
        x="0"
        y="25"
        fill="#0F172A"
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        fontSize="22"
        fontWeight="500"
        letterSpacing="-0.03em"
      >
        ProfileCV
      </text>
      <circle cx="101" cy="22.5" r="3" fill="#16A34A" />
    </svg>
  );
}
