import { useState, useMemo, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GAME_LEVELS } from '../data/gameData'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function KnowUsGame({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [answered, setAnswered] = useState(false)
  const snoreRef = useRef(null)

  const level = GAME_LEVELS[currentIndex]

  useEffect(() => {
    if (level?.playSnoring && !feedback) {
      snoreRef.current = new Audio('/snore.mp3')
      snoreRef.current.loop = true
      snoreRef.current.play().catch(() => {})
    }
    return () => {
      if (snoreRef.current) {
        snoreRef.current.pause()
        snoreRef.current = null
      }
    }
  }, [level?.id, feedback])

  useEffect(() => {
    if (feedback) {
      if (snoreRef.current) {
        snoreRef.current.pause()
        snoreRef.current = null
      }
    }
  }, [feedback])
  const total = GAME_LEVELS.length
  const completed = feedback === 'success' ? currentIndex + 1 : currentIndex
  const progress = (completed / total) * 100
  const remaining = total - completed

  const shuffledAnswers = useMemo(
    () => shuffleArray(level.answers),
    [level.id]
  )

  const handleAnswer = (answer) => {
    if (answered) return
    const isCorrect = answer === level.correctAnswer
    setAnswered(true)
    setFeedback(isCorrect ? 'success' : 'fail')
  }

  const handleNext = () => {
    setFeedback(null)
    setAnswered(false)
    if (feedback === 'fail') {
      return
    }
    if (currentIndex + 1 >= total) {
      onComplete()
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  return (
    <motion.section
      className="know-us-game"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="game-progress-bar"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5 }}
      />
      <p className="game-progress-text">
        باقي {remaining} ذكريات ونوصل للحفلة 🎉
      </p>

      <AnimatePresence mode="wait">
        {feedback ? (
          <motion.div
            key="feedback"
            className="game-feedback"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            {feedback === 'success' ? (
              <>
                <motion.p
                  className="feedback-success"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  صح يا قلبوشي ☹️❤️
                </motion.p>
                <motion.div
                  className="feedback-hearts"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: 2 }}
                >
                  ❤️ ☹️ ❤️
                </motion.div>
                {currentIndex + 1 >= total && (
                  <motion.p
                    className="feedback-unlock"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    فتحتي الفيديو ورسائل الحب! 🎂💕
                  </motion.p>
                )}
              </>
            ) : (
              <>
                <motion.p
                  className="feedback-fail"
                  initial={{ x: -10 }}
                  animate={{ x: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  لا يا بزونتي ركزي شوي 😂❤️
                </motion.p>
                <p className="feedback-retry">جربي تاني</p>
              </>
            )}
            <motion.button
              className="game-next-btn"
              onClick={handleNext}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {feedback === 'fail'
                ? 'حاولي تاني'
                : currentIndex + 1 >= total
                ? 'يلا للحفلة! 🎂'
                : 'التالي'}
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key={level.id}
            className="game-question-card"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <h2 className="game-title">شو تعرفينا؟ 💕</h2>

            <motion.div
              className={`game-image-wrap ${level.questionType === 'chat' ? 'chat-style' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {level.questionType === 'chat' && (
                <div className="chat-frame-header">
                  <span className="chat-contact">Kayan ⭐</span>
                  <span className="chat-time">chat</span>
                </div>
              )}
              <img src={level.image} alt="ذكرى" className="game-image" />
            </motion.div>

            <motion.p
              className="game-question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {level.question}
            </motion.p>

            <motion.div
              className="game-answers"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {shuffledAnswers.map((answer) => (
                <motion.button
                  key={answer}
                  className="answer-btn"
                  onClick={() => handleAnswer(answer)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {answer}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
