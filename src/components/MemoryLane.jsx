import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

// الصور: أول 4 من /photos/ (موجودة)، والباقي من /images/ (1.jpg, 2.jpg...)
const IMAGES = [
  '/photos/photo1.png',
  '/photos/photo2.png',
  '/photos/photo3.png',
  '/photos/photo4.png',
  '/images/5.jpg',
  '/images/6.jpg',
  '/images/7.jpg',
  '/images/8.jpg',
  '/images/9.jpg',
  '/images/10.jpg',
  '/images/11.jpg',
  '/images/12.jpg',
]

export default function MemoryLane({ onNext }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.section
      ref={ref}
      className="memory-lane"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        ذاكرة الطريق 🫂
      </motion.h2>
      <motion.p
        className="memory-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        كبرت البنوتة كبرت ست الكل صار بدها نتجوز وتوخذني ونفلل😂❤️
      </motion.p>

      <div className="memory-timeline">
        {IMAGES.map((src, i) => (
          <motion.div
            key={i}
            className="timeline-item"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }
                : {}
            }
            transition={{
              delay: 0.1 * i,
              type: 'spring',
              stiffness: 100,
              damping: 15,
            }}
          >
            <motion.div
              className="timeline-image-wrap"
              whileHover={{ scale: 1.03, y: -4 }}
            >
              <img
                src={src}
                alt={`ذكرى ${i + 1}`}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling?.classList.add('show')
                }}
              />
              <div className="image-placeholder">
                <span>❤️</span>
                <span>ذكرى {i + 1}</span>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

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
