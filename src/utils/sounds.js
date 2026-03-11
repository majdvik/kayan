// تشغيل المؤثرات الصوتية - ضعي الملفات في public/sounds/
const SOUNDS = {
  blow: '/sounds/blow.mp3',
  tada: '/sounds/tada.mp3',
  tick: '/sounds/tick.mp3',
  win: '/sounds/win.mp3',
  scratch: '/sounds/scratch.mp3',
}

const cache = {}

export function playSound(name) {
  const src = SOUNDS[name]
  if (!src) return
  try {
    if (!cache[name]) cache[name] = new Audio(src)
    const a = cache[name]
    a.currentTime = 0
    a.volume = 0.7
    a.play().catch(() => {})
  } catch (_) {}
}
