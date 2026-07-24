import { useState, type ReactNode } from 'react'
import { a, useSpring } from '@react-spring/three'
import type { ThreeEvent } from '@react-three/fiber'
import { useSceneStore } from '../../store/useSceneStore'
import type { ZoneId } from '../zoneConfig'

interface InteractiveObjectProps {
  zoneId: ZoneId
  position: [number, number, number]
  children: ReactNode
}

export default function InteractiveObject({ zoneId, position, children }: InteractiveObjectProps) {
  const [hovered, setHovered] = useState(false)
  const setActiveZone = useSceneStore((s) => s.setActiveZone)
  const setHoveredZone = useSceneStore((s) => s.setHoveredZone)

  const { scale } = useSpring({
    scale: hovered ? 1.12 : 1,
    config: { tension: 300, friction: 18 },
  })

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(true)
    setHoveredZone(zoneId)
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(false)
    setHoveredZone(null)
    document.body.style.cursor = 'auto'
  }

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    setActiveZone(zoneId)
  }

  return (
    <a.group
      position={position}
      scale={scale}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children}
    </a.group>
  )
}
