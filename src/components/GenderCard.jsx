import { motion } from 'framer-motion'

export default function GenderCard({ label, icon, selected, onClick, disabled }) {
  return (
    <motion.button
      className={[
        'fm-card-base',
        'relative flex flex-col items-center justify-end',
        'w-40 h-60 sm:w-44 sm:h-64 overflow-hidden select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-fm-green',
        selected ? 'fm-card-selected' : '',
        disabled ? 'pointer-events-none' : '',
      ].join(' ')}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.04 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
    >
      {/* Illustration area */}
      <div className="flex-1 flex items-center justify-center w-full p-4">
        {icon}
      </div>

      {/* Label banner */}
      <div
        className="w-full py-3 text-center font-semibold text-sm tracking-wide"
        style={{
          background: selected
            ? 'linear-gradient(135deg, #39FF1422 0%, #39FF1411 100%)'
            : 'rgba(42,42,53,0.9)',
          borderTop: `1px solid ${selected ? '#39FF14' : '#2a2a35'}`,
          color: selected ? '#39FF14' : '#f0f0f0',
          transition: 'all 0.2s ease',
        }}
      >
        {label}
      </div>

      {/* Selection ring */}
      {selected && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ border: '2px solid #39FF14' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
        />
      )}
    </motion.button>
  )
}
