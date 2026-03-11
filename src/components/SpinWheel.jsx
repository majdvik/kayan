import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { playSound } from '../utils/sounds'

const SLICES = [
  'عزومة منسف عالمي',
  'مشوار بنص الليل بالويبدة',
  'أول حضنن بالكون',
  'سهرة على مطل فخم',
  'شاورما دبل لوز اللوز',
  'لفة بالسيارة راندوم سوا',
  'قعدة روقان وكيككيي',
  'سفرة لأحلا مكان بتختاريه',
]

const WIN_MSG = 'مبروك يا بزونتتي! هاد وعد مني إلك بس نلتقي☹️❤️'

export default function SpinWheel({ onNext }) {
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState(null)
  const [rotation, setRotation] = useState(0)
  const tickRef = useRef(null)

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    setResult(null)

    const tickInterval = setInterval(() => playSound('tick'), 80)
    tickRef.current = tickInterval

    const segments = 8
    const degPerSeg = 360 / segments
    const winIndex = Math.floor(Math.random() * segments)
    const extraSpins = 4 + Math.random() * 3
    const targetDeg = 360 * extraSpins + (360 - winIndex * degPerSeg - degPerSeg / 2)

    setRotation((r) => r + targetDeg)

    setTimeout(() => {
      clearInterval(tickInterval)
      tickRef.current = null
      playSound('win')
      setResult(SLICES[winIndex])
      setSpinning(false)
    }, 4000)
  }

  return (
    <motion.section
      className="spin-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        دولاب المواعيد 💕
      </motion.h2>
      <motion.p
        className="spin-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        يلا لفي الدولاب وشوفي وعدك
      </motion.p>

      <motion.div
        className="wheel-wrap"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <div className="wheel-pointer">▼</div>
        <motion.div
          className="wheel"
          style={{
            background: `conic-gradient(${SLICES.map((_, i) => {
              const colors = ['#8b2942', '#d4a5a5', '#6b1f33', '#e8b4b8', '#8b2942', '#f8d7da', '#6b1f33', '#d4a5a5']
              return `${colors[i]} ${i * 45}deg ${(i + 1) * 45}deg`
            }).join(', ')})`,
          }}
          animate={{ rotate: rotation }}
          transition={{ duration: 4, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {SLICES.map((text, i) => (
            <div
              key={i}
              className="wheel-slice"
              style={{
                transform: `rotate(${i * 45}deg)`,
              }}
            >
              <span>{text}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {!spinning && !result && (
        <motion.button
          className="spin-btn"
          onClick={spin}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          لفي الدولاب
        </motion.button>
      )}

      {result && (
        <motion.div
          className="spin-result"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p className="spin-win-text">{result}</p>
          <p className="spin-win-msg">{WIN_MSG}</p>
          <motion.button
            className="next-button"
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            التالي
          </motion.button>
        </motion.div>
      )}
    </motion.section>
  )
}
