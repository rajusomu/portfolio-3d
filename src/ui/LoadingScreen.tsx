import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import './LoadingScreen.css'

export default function LoadingScreen() {
  const { progress, active } = useProgress()
  const [hidden, setHidden] = useState(false)
  const startedRef = useRef(false)

  useEffect(() => {
    if (active) startedRef.current = true
  }, [active])

  useEffect(() => {
    if (active) return
    // No assets ever started loading: dismiss almost immediately.
    // Assets did load: hold briefly so the fade-out reads intentionally.
    const timeout = setTimeout(() => setHidden(true), startedRef.current ? 300 : 150)
    return () => clearTimeout(timeout)
  }, [active])

  if (hidden) return null

  return (
    <div className="loading-screen" style={{ opacity: active ? 1 : 0 }}>
      <div className="loading-bar">
        <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
