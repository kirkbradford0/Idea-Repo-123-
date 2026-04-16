import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '../context/OnboardingContext.jsx'
import GenderCard from '../components/GenderCard.jsx'
import WhyWeAskModal from '../components/WhyWeAskModal.jsx'
import FMLogo from '../components/FMLogo.jsx'

const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0,   transition: { duration: 0.5 } },
  exit:    { opacity: 0, y: -30, transition: { duration: 0.35 } },
}

const CONTAINER_VARIANTS = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.25 },
  },
}

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 44, scale: 0.92 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
}

/* ── Inline SVG avatar illustrations ── */

function MaleIcon() {
  return (
    <svg width="82" height="120" viewBox="0 0 82 120" fill="none" aria-hidden="true">
      <circle cx="41" cy="21" r="16" stroke="#39FF14" strokeWidth="2.5" />
      <path
        d="M19 56 Q22 40 41 38 Q60 40 63 56 L67 96 L55 96 L51 73 L31 73 L27 96 L15 96 Z"
        stroke="#39FF14" strokeWidth="2.5" fill="none"
      />
      <path d="M15 96 L11 118 M67 96 L71 118" stroke="#39FF14" strokeWidth="2.5" />
      <path d="M19 56 L7 79 M63 56 L75 79" stroke="#39FF14" strokeWidth="2" />
    </svg>
  )
}

function FemaleIcon() {
  return (
    <svg width="82" height="120" viewBox="0 0 82 120" fill="none" aria-hidden="true">
      <circle cx="41" cy="20" r="15" stroke="#39FF14" strokeWidth="2.5" />
      <path
        d="M27 38 Q29 35 41 34 Q53 35 55 38 L61 62 Q51 57 41 57 Q31 57 21 62 Z"
        stroke="#39FF14" strokeWidth="2.5" fill="#39FF1411"
      />
      <path d="M21 62 L15 112 M61 62 L67 112" stroke="#39FF14" strokeWidth="2" />
      <path
        d="M15 112 Q41 106 67 112 L67 118 Q41 113 15 118 Z"
        stroke="#39FF14" strokeWidth="2" fill="#39FF1411"
      />
      <path d="M27 38 L15 62 M55 38 L67 62" stroke="#39FF14" strokeWidth="2" />
    </svg>
  )
}

function TBDIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="34" stroke="#39FF14" strokeWidth="2" strokeDasharray="6 3" />
      <text
        x="40" y="53"
        textAnchor="middle"
        fontSize="38"
        fontWeight="700"
        fill="#39FF14"
        fontFamily="Inter, sans-serif"
      >
        ?
      </text>
    </svg>
  )
}

const GENDER_OPTIONS = [
  { id: 'male',   label: 'Male',             icon: <MaleIcon /> },
  { id: 'female', label: 'Female',           icon: <FemaleIcon /> },
  { id: 'tbd',    label: 'To Be Determined', icon: <TBDIcon /> },
]

export default function GenderSelection() {
  const navigate = useNavigate()
  const { updateSelection } = useOnboarding()
  const [selected, setSelected]   = useState(null)
  const [locked, setLocked]       = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const handleSelect = (id) => {
    if (locked) return
    setSelected(id)
    setLocked(true)
    updateSelection('gender', id)
    setTimeout(() => navigate('/age'), 520)
  }

  return (
    <motion.div
      className="relative w-full h-full flex flex-col items-center justify-center bg-fm-bg px-4"
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <FMLogo className="absolute top-5 left-5 z-50" />

      {/* Heading */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <h1 className="text-2xl md:text-3xl font-semibold text-fm-text mb-4 leading-snug">
          Select the sex you identify as
        </h1>
        <button
          className="fm-why-link"
          onClick={() => setModalOpen(true)}
        >
          Why we ask ⓘ
        </button>
      </motion.div>

      {/* Cards */}
      <motion.div
        className="flex flex-row items-end justify-center gap-4 flex-wrap"
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        animate="show"
      >
        {GENDER_OPTIONS.map(opt => (
          <motion.div key={opt.id} variants={CARD_VARIANTS}>
            <GenderCard
              label={opt.label}
              icon={opt.icon}
              selected={selected === opt.id}
              disabled={locked}
              onClick={() => handleSelect(opt.id)}
            />
          </motion.div>
        ))}
      </motion.div>

      <WhyWeAskModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </motion.div>
  )
}
