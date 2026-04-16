export default function FMLogo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="18" fill="#0a0a0f" />
        <path d="M6 22 A12 12 0 0 1 30 22 Z" fill="#39FF14" />
        <path d="M6 22 A12 12 0 0 1 30 22" stroke="#1a7a09" strokeWidth="2.5" fill="none" />
        <ellipse cx="13" cy="20" rx="1.2" ry="1.8" fill="#0a0a0f" transform="rotate(-15 13 20)" />
        <ellipse cx="18" cy="19" rx="1.2" ry="1.8" fill="#0a0a0f" />
        <ellipse cx="23" cy="20" rx="1.2" ry="1.8" fill="#0a0a0f" transform="rotate(15 23 20)" />
      </svg>
      <span
        className="font-bold text-base tracking-widest hidden sm:inline"
        style={{ color: '#39FF14', letterSpacing: '0.12em' }}
      >
        FELONS MELON
      </span>
    </div>
  )
}
