import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { playSound } from '../utils/sounds'

const SCRATCH_TEXT = 'وعد رجال أضل معك للموت يا أغلى شريكة وحب عمري الأول والأخيرررر☹️❤️'

export default function ScratchCard({ onNext }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const lastPoint = useRef({ x: null, y: null })
  const isScratching = useRef(false)
  const playedScratch = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const redraw = () => {
      const rect = container.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = rect.width + 'px'
      canvas.style.height = rect.height + 'px'
      const ctx = canvas.getContext('2d', { willReadFrequently: false })
      if (!ctx) return
      ctx.scale(dpr, dpr)

      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height)
      gradient.addColorStop(0, '#c4a484')
      gradient.addColorStop(0.5, '#8b7355')
      gradient.addColorStop(1, '#6b5344')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, rect.width, rect.height)
      ctx.fillStyle = 'rgba(200, 180, 160, 0.5)'
      ctx.font = 'bold 22px Cairo, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('❓ اكشطي هون ❓', rect.width / 2, rect.height / 2 - 30)
      ctx.fillText('يا قلبي', rect.width / 2, rect.height / 2)
    }

    redraw()
    const ro = new ResizeObserver(redraw)
    ro.observe(container)

    const getPoint = (e) => {
      const r = container.getBoundingClientRect()
      const clientX = e.touches ? e.touches[0].clientX : e.clientX
      const clientY = e.touches ? e.touches[0].clientY : e.clientY
      return { x: clientX - r.left, y: clientY - r.top }
    }

    const radius = 28

    const scratch = (x, y) => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      if (!playedScratch.current) {
        playSound('scratch')
        playedScratch.current = true
        setTimeout(() => { playedScratch.current = false }, 150)
      }
      ctx.globalCompositeOperation = 'destination-out'
      ctx.beginPath()
      if (lastPoint.current.x != null) {
        ctx.moveTo(lastPoint.current.x, lastPoint.current.y)
        ctx.lineTo(x, y)
      } else {
        ctx.arc(x, y, radius, 0, Math.PI * 2)
      }
      ctx.strokeStyle = 'rgba(0,0,0,1)'
      ctx.lineWidth = radius * 2
      ctx.lineCap = 'round'
      ctx.stroke()
      lastPoint.current = { x, y }

      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let transparent = 0
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] < 128) transparent++
      }
      if (transparent / (pixels.length / 4) > 0.45) {
        setRevealed(true)
      }
    }

    const down = (e) => {
      e.preventDefault()
      isScratching.current = true
      const { x, y } = getPoint(e)
      lastPoint.current = { x, y }
      scratch(x, y)
    }

    const move = (e) => {
      if (!isScratching.current) return
      e.preventDefault()
      const { x, y } = getPoint(e)
      scratch(x, y)
    }

    const up = () => {
      isScratching.current = false
      lastPoint.current = { x: null, y: null }
    }

    container.addEventListener('touchstart', down, { passive: false })
    container.addEventListener('touchmove', move, { passive: false })
    container.addEventListener('touchend', up)
    container.addEventListener('mousedown', down)
    container.addEventListener('mousemove', move)
    container.addEventListener('mouseup', up)
    container.addEventListener('mouseleave', up)

    return () => {
      ro.disconnect()
      container.removeEventListener('touchstart', down)
      container.removeEventListener('touchmove', move)
      container.removeEventListener('touchend', up)
      container.removeEventListener('mousedown', down)
      container.removeEventListener('mousemove', move)
      container.removeEventListener('mouseup', up)
      container.removeEventListener('mouseleave', up)
    }
  }, [])

  return (
    <motion.section
      className="scratch-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        اكشطي الهدية 👆
      </motion.h2>

      <motion.div
        ref={containerRef}
        className="scratch-container"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <div className="scratch-reveal">
          <img
            src="/images/scratch-reveal.jpg"
            alt="وعد"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div className="scratch-placeholder">
            <span>❤️</span>
          </div>
          <p className="scratch-text">{SCRATCH_TEXT}</p>
        </div>
        <canvas ref={canvasRef} className="scratch-canvas" />
      </motion.div>

      {revealed && (
        <motion.button
          className="next-button"
          onClick={onNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          يلا لفي الدولاب
        </motion.button>
      )}
    </motion.section>
  )
}
