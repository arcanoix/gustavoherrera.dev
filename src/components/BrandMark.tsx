interface BrandMarkProps {
  className?: string
}

export function BrandMark({ className = "h-8 w-8 shrink-0" }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="#12101F"
        stroke="#8B5CF6"
        strokeWidth="2.5"
      />
      <path
        d="M30 18H20A8 8 0 0 0 12 26V38A8 8 0 0 0 20 46H30V34.75H24.5V40.5H20.5A3 3 0 0 1 17.5 37.5V26.5A3 3 0 0 1 20.5 23.5H30Z"
        fill="#F8FAFC"
      />
      <rect x="34.5" y="18" width="5.5" height="28" fill="#F8FAFC" />
      <rect x="46.5" y="18" width="5.5" height="28" fill="#F8FAFC" />
      <rect x="20.5" y="29.25" width="26" height="5.5" fill="#8B5CF6" />
    </svg>
  )
}

export default BrandMark
