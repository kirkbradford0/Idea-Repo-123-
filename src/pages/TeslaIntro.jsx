import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FMLogo from '../components/FMLogo.jsx'

const PAGE_VARIANTS = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1,    transition: { duration: 0.6 } },
  exit:    { opacity: 0, scale: 1.03, transition: { duration: 0.4 } },
}

function TeslaSilhouette() {
  return (
    <svg
      className="tesla-figure"
      width="200"
      height="360"
      viewBox="0 0 200 360"
      fill="none"
      aria-label="Nikola Tesla silhouette"
    >
      <defs>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#glow)" fill="#39FF14" opacity="0.88">
        {/* Top hat — tall crown */}
        <rect x="74" y="8"  width="52" height="46" rx="4" />
        {/* Hat brim */}
        <rect x="58" y="50" width="84" height="9"  rx="4" />
        {/* Head */}
        <ellipse cx="100" cy="83" rx="21" ry="24" />
        {/* Collar / cravat */}
        <path d="M89 105 L100 120 L111 105 Q100 101 89 105Z" />
        {/* Jacket body */}
        <path d="M62 118 Q74 110 89 108 L100 132 L111 108 Q126 110 138 118 L146 238 L54 238 Z" />
        {/* Lapels — slightly lighter cutouts */}
        <path d="M89 108 L100 132 L111 108 Q100 115 89 108Z" fill="#0a0a0f" opacity="0.4" />
        {/* Left arm */}
        <path d="M62 122 L40 198 L46 200 L66 130 Z" />
        {/* Cane shaft */}
        <rect x="30" y="196" width="5" height="84" rx="2.5" />
        {/* Cane handle */}
        <path d="M22 196 Q32 185 42 196" stroke="#39FF14" strokeWidth="4" fill="none" />
        {/* Right arm */}
        <path d="M138 122 L160 188 L154 190 L134 128 Z" />
        {/* Trousers */}
        <path d="M76 236 L69 342 L90 342 L100 278 L110 342 L131 342 L124 236 Z" />
        {/* Left shoe */}
        <ellipse cx="79"  cy="344" rx="14" ry="5" />
        {/* Right shoe */}
        <ellipse cx="121" cy="344" rx="14" ry="5" />
        {/* Pocket square detail */}
        <rect x="116" y="148" width="10" height="8" rx="2" fill="#39FF14" opacity="0.5" />
      </g>
    </svg>
  )
}

function SparkParticle({ x, y, dx, dy, id }) {
  return (
    <div
      className="spark-particle"
      style={{
        left: x,
        top: y,
        '--dx': `${dx}px`,
        '--dy': `${dy}px`,
      }}
    />
  )
}

export default function TeslaIntro() {
  const navigate = useNavigate()
  const [sparks, setSparks] = useState([])

  useEffect(() => {
    const spawnSparks = () => {
      const cx = 148   // horizontal center of Tesla in the container
      const cy = 155   // vertical center of Tesla figure
      const batch = Array.from({ length: 7 }, (_, i) => ({
        id: `${Date.now()}-${i}`,
        x:  cx + (Math.random() - 0.5) * 130,
        y:  cy + (Math.random() - 0.5) * 220,
        dx: (Math.random() - 0.5) * 90,
        dy: -(Math.random() * 70 + 15),
      }))
      setSparks(prev => [...prev.slice(-30), ...batch])
    }

    spawnSparks()
    const spawn   = setInterval(spawnSparks, 680)
    const cleanup = setInterval(() => {
      const cutoff = Date.now() - 1500
      setSparks(prev => prev.filter(s => parseInt(s.id.split('-')[0]) > cutoff))
    }, 1500)

    return () => { clearInterval(spawn); clearInterval(cleanup) }
  }, [])

  return (
    <motion.div
      className="relative w-full h-full flex flex-col items-center justify-center bg-fm-bg overflow-hidden"
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <FMLogo className="absolute top-5 left-5 z-50" />

      {/* Spark layer */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {sparks.map(s => (
          <SparkParticle key={s.id} {...s} />
        ))}
      </div>

      {/* Subtle radial glow behind Tesla */}
      <div
        className="absolute z-0 rounded-full pointer-events-none"
        style={{
          width: 340,
          height: 340,
          background: 'radial-gradient(circle, #39FF1412 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -60%)',
        }}
      />

      {/* Tesla figure */}
      <motion.div
        className="relative z-20 mb-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0,  opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.85, ease: 'easeOut' }}
      >
        <TeslaSilhouette />
      </motion.div>

      {/* CTA block */}
      <motion.div
        className="relative z-30 flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95, duration: 0.5 }}
      >
        <p className="text-fm-muted text-xs tracking-[0.25em] uppercase">
          Reentry starts here
        </p>
        <button
          className="fm-btn-primary text-base px-10 py-4"
          onClick={() => navigate('/gender')}
        >
          Start with Nikola
        </button>
      </motion.div>
    </motion.div>
  )
}
