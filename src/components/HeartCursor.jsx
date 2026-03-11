import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function HeartCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [isVisible, setIsVisible] = useState(false)
  const [hasPointer, setHasPointer] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    setHasPointer(fine)
    if (fine) document.body.classList.add('has-heart-cursor')
    return () => document.body.classList.remove('has-heart-cursor')
  }, [])

  useEffect(() => {
    if (!hasPointer) return
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }
    const handleLeave = () => setIsVisible(false)
    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [hasPointer, isVisible])

  if (!hasPointer || !isVisible) return null

  return (
    <motion.span
      className="heart-cursor"
      style={{
        left: position.x,
        top: position.y,
      }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.8, 1, 0.8],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
    >
      ❤️
    </motion.span>
  )
}
