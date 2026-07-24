import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import { useSceneStore } from '../store/useSceneStore'
import { zones, defaultCamera } from './zoneConfig'

const AUTO_ROTATE_SPEED = 0.06 // radians/sec

export default function CameraRig() {
  const controlsRef = useRef<CameraControls | null>(null)
  const isDragging = useRef(false)
  const isTransitioning = useRef(false)
  const activeZone = useSceneStore((s) => s.activeZone)

  useEffect(() => {
    const controls = controlsRef.current
    if (!controls) return

    const zone = activeZone ? zones.find((z) => z.id === activeZone) : null
    const [px, py, pz] = zone ? zone.cameraPosition : defaultCamera.position
    const [tx, ty, tz] = zone ? zone.cameraTarget : defaultCamera.target

    isTransitioning.current = true
    controls.setLookAt(px, py, pz, tx, ty, tz, true).finally(() => {
      isTransitioning.current = false
    })
  }, [activeZone])

  useEffect(() => {
    const controls = controlsRef.current
    if (!controls) return

    const handleStart = () => {
      isDragging.current = true
    }
    const handleEnd = () => {
      isDragging.current = false
    }

    controls.addEventListener('controlstart', handleStart)
    controls.addEventListener('controlend', handleEnd)
    return () => {
      controls.removeEventListener('controlstart', handleStart)
      controls.removeEventListener('controlend', handleEnd)
    }
  }, [])

  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls || activeZone || isDragging.current || isTransitioning.current) return
    controls.rotate(AUTO_ROTATE_SPEED * delta, 0, false)
  })

  return (
    <CameraControls
      ref={controlsRef}
      minDistance={1}
      maxDistance={14}
      minPolarAngle={0.3}
      maxPolarAngle={Math.PI / 2 - 0.05}
    />
  )
}
