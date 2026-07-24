import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { InstancedMesh, Object3D } from 'three'
import useIsMobile from '../../hooks/useIsMobile'

const BOUNDS = { x: 14, y: 4.5, z: 14 }

export default function Particles() {
  const isMobile = useIsMobile()
  const count = isMobile ? 25 : 60
  const meshRef = useRef<InstancedMesh>(null)
  const dummy = useMemo(() => new Object3D(), [])

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * BOUNDS.x * 2,
        y: Math.random() * BOUNDS.y,
        z: (Math.random() - 0.5) * BOUNDS.z * 2,
        speed: 0.15 + Math.random() * 0.25,
        offset: Math.random() * Math.PI * 2,
      })),
    [count],
  )

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = state.clock.elapsedTime

    seeds.forEach((seed, i) => {
      const y = ((seed.y + t * seed.speed) % BOUNDS.y + BOUNDS.y) % BOUNDS.y
      const sway = Math.sin(t * 0.3 + seed.offset) * 0.4
      dummy.position.set(seed.x + sway, y, seed.z)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh key={count} ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.025, 6, 6]} />
      <meshStandardMaterial color="#8fb4ff" emissive="#8fb4ff" emissiveIntensity={1.2} toneMapped={false} />
    </instancedMesh>
  )
}
