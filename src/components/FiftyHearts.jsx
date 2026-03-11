import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FIFTY_HEARTS_MESSAGES } from '../data/fiftyHeartsMessages'

export default function FiftyHearts({ onNext }) {
  const [selectedHeart, setSelectedHeart] = useState(null)
  const [openedHearts, setOpenedHearts] = useState(new Set())

  const handleHeartClick = (index) => {
    setSelectedHeart(index)
    setOpenedHearts((prev) => new Set([...prev, index]))
  }

  const closeModal = () => setSelectedHeart(null)

  return (
    <motion.section
      className="fifty-hearts-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="section-title fifty-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        ٥٠ يوم حب 🫂
      </motion.h2>
      <motion.p
        className="fifty-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        اضغطي كل قلب واقرأي رسالته
      </motion.p>
      <motion.div
        className="hearts-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {FIFTY_HEARTS_MESSAGES.map((_, index) => (
          <motion.button
            key={index}
            className={`heart-btn ${openedHearts.has(index) ? 'opened' : ''}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              y: [0, -4, 0],
            }}
            transition={{
              scale: { delay: 0.05 * index, type: 'spring', stiffness: 200 },
              opacity: { delay: 0.03 * index },
              y: {
                duration: 2 + (index % 3) * 0.5,
                repeat: Infinity,
                repeatDelay: 0.5,
              },
            }}
            onClick={() => handleHeartClick(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            ❤️
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedHeart !== null && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="glassmorphism-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeModal}>
                ✕
              </button>
              <p className="modal-message">
                {FIFTY_HEARTS_MESSAGES[selectedHeart]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="next-button"
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        كملت
      </motion.button>
    </motion.section>
  )
}
