import { motion } from 'framer-motion'
import FMLogo from '../components/FMLogo.jsx'

export default function StepPlaceholder({ step = 'Next Step' }) {
  return (
    <motion.div
      className="relative w-full h-full flex flex-col items-center justify-center bg-fm-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <FMLogo className="absolute top-5 left-5 z-50" />
      <p className="text-fm-muted text-xs uppercase tracking-[0.25em] mb-3">Coming next</p>
      <h2 className="text-3xl font-bold" style={{ color: '#39FF14' }}>
        {step}
      </h2>
      <p className="text-fm-muted text-sm mt-3">This screen is under construction.</p>
    </motion.div>
  )
}
