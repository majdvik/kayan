import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NICKNAMES = [
  'بزونتتي الزاكية',
  'كيككيي',
  'قصب السكر',
  'فششتتيي',
]

export default function Nicknames({ onNext }) {
  const [exploded, setExploded] = useState(new Set())
  const [hearts, setHearts] = useState([])
  const allExploded = exploded.size === NICKNAMES.length

  const handleBubbleClick = (index, event) => {
    if (exploded.has(index)) return
    setExploded((prev) => new Set([...prev, index]))
    const rect = event.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const newHearts = Array.from({ length: 12 }, (_, i) => ({
      id: `${index}-${i}-${Date.now()}`,
      startX: centerX,
      startY: centerY,
      angle: (i / 12) * Math.PI * 2,
      delay: i * 0.02,
    }))
    setHearts((prev) => [...prev, ...newHearts])
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !h.id.startsWith(`${index}-`)))
    }, 1500)
  }

  return (
    <motion.div
      className="nicknames-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence>
        {hearts.map((heart) => {
          const dist = 80
          const x = Math.cos(heart.angle) * dist
          const y = Math.sin(heart.angle) * dist
          return (
            <motion.span
              key={heart.id}
              className="floating-heart"
              style={{
                left: heart.startX,
                top: heart.startY,
              }}
              initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              animate={{
                opacity: 0,
                scale: 0.3,
                x,
                y,
              }}
              transition={{ delay: heart.delay, duration: 0.8 }}
            >
              ❤️
            </motion.span>
          )
        })}
      </AnimatePresence>

      <div className="bubbles-grid">
        {NICKNAMES.map((name, index) => (
          <motion.button
            key={name}
            className={`nickname-bubble ${exploded.has(index) ? 'exploded' : ''}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              rotate: exploded.has(index) ? 360 : 0,
            }}
            transition={{
              delay: index * 0.15,
              type: 'spring',
              stiffness: 150,
            }}
            onClick={(e) => handleBubbleClick(index, e)}
          >
            {exploded.has(index) ? '❤️' : name}
          </motion.button>
        ))}
      </div>

      {allExploded && (
        <motion.button
          className="next-button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          كملت
        </motion.button>
      )}
    </motion.div>
  )
}
