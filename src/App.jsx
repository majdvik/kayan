import { useState, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import HomeScreen from './components/HomeScreen'
import KnowUsGame from './components/KnowUsGame'
import VideoSection from './components/VideoSection'
import MemoryLane from './components/MemoryLane'
import FiftyHearts from './components/FiftyHearts'
import Cake23 from './components/Cake23'
import SpinWheel from './components/SpinWheel'
import ScratchCard from './components/ScratchCard'
import ThePromise from './components/ThePromise'
import Finale from './components/Finale'
import MusicToggle from './components/MusicToggle'
import HeartCursor from './components/HeartCursor'
import './App.css'

const SCREENS = {
  LOADING: 'loading',
  HOME: 'home',
  GAME: 'game',
  VIDEO: 'video',
  MEMORY_LANE: 'memory_lane',
  FIFTY_HEARTS: 'fifty_hearts',
  CAKE: 'cake',
  SPIN_WHEEL: 'spin_wheel',
  SCRATCH: 'scratch',
  THE_PROMISE: 'the_promise',
  FINALE: 'finale',
}

function App() {
  const [screen, setScreen] = useState(SCREENS.LOADING)
  const audioRef = useRef(null)

  const playMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {})
    }
  }, [])

  const goNext = useCallback((nextScreen) => {
    setScreen(nextScreen)
  }, [])

  return (
    <div className="app">
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
        style={{ display: 'none' }}
      />
      <MusicToggle audioRef={audioRef} />
      <HeartCursor />
      <div className="app-screens">
        <AnimatePresence mode="wait">
        {screen === SCREENS.LOADING && (
          <LoadingScreen key="loading" onComplete={() => goNext(SCREENS.HOME)} />
        )}
        {screen === SCREENS.HOME && (
          <HomeScreen
            key="home"
            onStart={() => goNext(SCREENS.GAME)}
            onMusicPlay={playMusic}
          />
        )}
        {screen === SCREENS.GAME && (
          <KnowUsGame
            key="game"
            onComplete={() => goNext(SCREENS.VIDEO)}
          />
        )}
        {screen === SCREENS.VIDEO && (
          <VideoSection key="video" onNext={() => goNext(SCREENS.MEMORY_LANE)} />
        )}
        {screen === SCREENS.MEMORY_LANE && (
          <MemoryLane
            key="memory"
            onNext={() => goNext(SCREENS.FIFTY_HEARTS)}
          />
        )}
        {screen === SCREENS.FIFTY_HEARTS && (
          <FiftyHearts
            key="fifty"
            onNext={() => goNext(SCREENS.CAKE)}
          />
        )}
        {screen === SCREENS.CAKE && (
          <Cake23 key="cake" onNext={() => goNext(SCREENS.SPIN_WHEEL)} />
        )}
        {screen === SCREENS.SPIN_WHEEL && (
          <SpinWheel key="spin" onNext={() => goNext(SCREENS.SCRATCH)} />
        )}
        {screen === SCREENS.SCRATCH && (
          <ScratchCard key="scratch" onNext={() => goNext(SCREENS.THE_PROMISE)} />
        )}
        {screen === SCREENS.THE_PROMISE && (
          <ThePromise
            key="promise"
            onNext={() => goNext(SCREENS.FINALE)}
          />
        )}
        {screen === SCREENS.FINALE && <Finale key="finale" />}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
