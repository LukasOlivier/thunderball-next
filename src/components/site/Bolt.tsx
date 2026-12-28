/** The lightning bolt from the logo, used as a quiet accent. Sized and coloured by the caller. */
export default function Bolt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M14 1 4 14h6.5L9 23l11-14h-7z" />
    </svg>
  )
}
