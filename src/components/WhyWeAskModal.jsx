import { motion, AnimatePresence } from 'framer-motion'

const PARAGRAPHS = [
  "People impacted by the justice system face different barriers based on their sex and gender identity. Employment discrimination, housing restrictions, and support program eligibility can all vary significantly.",
  "By understanding how you identify, Felons Melon can surface the resources, legal aid organizations, and reentry pathways most relevant to your specific situation — helping you move forward faster.",
  "This information is stored only on your device and is never shared with law enforcement, parole officers, employers, courts, or any third party.",
  "If you prefer not to answer right now, select \"To Be Determined\" — you will still receive full access to all program features.",
]

export default function WhyWeAskModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/70 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Bottom sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl p-6 pb-10 max-w-lg mx-auto"
            style={{ background: '#1a1a22', borderTop: '1px solid #2a2a35' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            {/* Handle */}
            <div className="w-10 h-1 rounded-full mx-auto mb-6" style={{ background: '#2a2a35' }} />

            <h3 className="text-xl font-bold text-fm-text mb-5">Why we ask about sex</h3>

            {PARAGRAPHS.map((para, i) => (
              <p key={i} className="text-fm-muted text-sm leading-relaxed mb-3 last:mb-0">
                {para}
              </p>
            ))}

            <button className="fm-btn-primary mt-6 w-full text-sm" onClick={onClose}>
              Got it
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
