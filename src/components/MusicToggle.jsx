import { useState } from 'react'
import { motion } from 'framer-motion'

export default function MusicToggle({ audioRef }) {
  const [isPlaying, setIsPlaying] = useState(false)

  const toggle = () => {
    if (!audioRef?.current) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <motion.button
      className="music-toggle"
      onClick={toggle}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title={isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
    >
      {isPlaying ? '🔊' : '🔇'}
    </motion.button>
  )
}
