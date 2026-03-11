import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Finale() {
  const [showGift, setShowGift] = useState(false)

  return (
    <motion.div
      className="finale-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {!showGift ? (
        <motion.button
          className="gift-button"
          onClick={() => setShowGift(true)}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          اضغطي للهدية
        </motion.button>
      ) : (
        <motion.div
          className="gift-reveal"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <motion.div
            className="heart-3d"
            animate={{
              scale: [1, 1.2, 1],
              rotateY: [0, 360],
            }}
            transition={{
              scale: { duration: 1, repeat: Infinity, repeatDelay: 0.5 },
              rotateY: { duration: 3, repeat: Infinity },
            }}
          >
            ❤️
          </motion.div>
          <motion.p
            className="gift-message"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            وعد ، رح يجي اليوم اللي نكون فيه سوا ونحتفل ببيتنا.. بحححببكككككككككككك☹️❤️
          </motion.p>
        </motion.div>
      )}
    </motion.div>
  )
}
