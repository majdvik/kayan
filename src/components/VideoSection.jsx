import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function VideoSection({ onNext }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const videoRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.5 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!videoRef.current) return
    if (isInView && isPlaying) {
      videoRef.current.play().catch(() => {})
    } else {
      videoRef.current.pause()
    }
  }, [isInView, isPlaying])

  const handlePlay = () => {
    setIsPlaying(true)
    videoRef.current?.play().catch(() => {})
  }

  return (
    <motion.section
      ref={sectionRef}
      className="video-section"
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
        لحظاتنا ✨
      </motion.h2>
      <motion.div
        className="video-frame"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
      >
        <div className="video-wrapper">
          <video
            ref={videoRef}
            src="/my-video.mov"
            loop
            muted
            playsInline
            onClick={handlePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="cinematic-video"
          />
          {!isPlaying && (
            <motion.button
              className="cinematic-play-btn"
              onClick={handlePlay}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="play-icon">▶</span>
            </motion.button>
          )}
        </div>
        <div className="video-frame-border" />
      </motion.div>
      <motion.button
        className="next-button"
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        كملت
      </motion.button>
    </motion.section>
  )
}
