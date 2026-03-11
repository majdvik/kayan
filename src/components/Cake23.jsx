import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { playSound } from '../utils/sounds'

const CAKE_WISH = 'أمنيتك وصلت لعندي بالزرقا.. وانشالله السنة الجاي بنطفيها سواا ببيتنا حرفياً حرفياً☹️❤️'

export default function Cake23({ onNext }) {
  const [blown, setBlown] = useState(new Set())
  const [showModal, setShowModal] = useState(false)
  const total = 23
  const allDone = blown.size >= total

  const handleCandleClick = (i) => {
    if (blown.has(i)) return
    playSound('blow')
    setBlown((prev) => {
      const next = new Set([...prev, i])
      if (next.size === total) {
        setTimeout(() => {
          playSound('tada')
          confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#8b2942', '#d4a5a5', '#f8d7da', '#e8b4b8'],
          })
          confetti({
            particleCount: 80,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
          })
          confetti({
            particleCount: 80,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
          })
          setShowModal(true)
        }, 300)
      }
      return next
    })
  }

  return (
    <motion.section
      className="cake-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        اطفي الشمعات يا قلبي 🎂
      </motion.h2>
      <motion.p
        className="cake-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        اضغطي على كل شمعة لإطفائها
      </motion.p>

      <motion.div
        className="cake-container"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <div className="candles-row">
          {Array.from({ length: total }, (_, i) => (
            <motion.button
              key={i}
              className={`candle ${blown.has(i) ? 'blown' : ''}`}
              onClick={() => handleCandleClick(i)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.05 * i, type: 'spring', stiffness: 200 }}
              whileHover={!blown.has(i) ? { scale: 1.15 } : {}}
              whileTap={{ scale: 0.95 }}
            >
              {!blown.has(i) && <span className="flame" />}
              <span className="wick" />
            </motion.button>
          ))}
        </div>
        <div className="cake-body" />
      </motion.div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="cake-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowModal(false)
              onNext()
            }}
          >
            <motion.div
              className="cake-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="cake-wish">{CAKE_WISH}</p>
              <motion.button
                className="cake-modal-btn"
                onClick={() => {
                  setShowModal(false)
                  onNext()
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                يلا لفي الدولاب
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
