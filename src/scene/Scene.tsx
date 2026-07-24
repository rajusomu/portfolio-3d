import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Lighting from './environment/Lighting'
import Ground from './environment/Ground'
import Particles from './environment/Particles'
import CameraRig from './CameraRig'
import AboutZone from './zones/AboutZone'
import ProjectsZone from './zones/ProjectsZone'
import ContactZone from './zones/ContactZone'

export default function Scene() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <Canvas shadows camera={{ position: [0, 11, 20], fov: 45 }}>
        <color attach="background" args={['#0d1117']} />
        <fog attach="fog" args={['#0d1117', 12, 30]} />
        <Suspense fallback={null}>
          <Lighting />
          <Ground />
          <Particles />
          <AboutZone />
          <ProjectsZone />
          <ContactZone />
          <CameraRig />
        </Suspense>
      </Canvas>
    </div>
  )
}
