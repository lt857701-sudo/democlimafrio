interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-6 h-6' }: BrandMarkProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M8 46L22 24L31 36L42 16L56 46H8Z" fill="currentColor" />
      <path
        d="M22 24L26.5 30.5L22 33L17.5 30.5L22 24ZM42 16L47.5 26L42 29.5L36.5 26L42 16Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
    </svg>
  );
}
