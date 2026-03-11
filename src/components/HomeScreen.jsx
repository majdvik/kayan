import { motion } from 'framer-motion'

export default function HomeScreen({ onStart, onMusicPlay }) {
  const handleStart = () => {
    onMusicPlay()
    onStart()
  }

  return (
    <motion.div
      className="home-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h1
        className="home-title"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
      >
        عيد ميلاد سعيد
      </motion.h1>
      <motion.p
        className="home-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        يا كيان 💕
      </motion.p>
      <motion.button
        className="start-button"
        onClick={handleStart}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        ابدئي الرحلة
      </motion.button>
    </motion.div>
  )
}
