import type { ThreeEvent } from '@react-three/fiber'
import { useSceneStore } from '../../store/useSceneStore'

export default function Ground() {
  const setActiveZone = useSceneStore((s) => s.setActiveZone)

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    setActiveZone(null)
  }

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={handleClick}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#1c2430" roughness={0.9} />
    </mesh>
  )
}
