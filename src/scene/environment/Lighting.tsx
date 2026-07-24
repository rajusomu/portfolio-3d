import useIsMobile from '../../hooks/useIsMobile'

export default function Lighting() {
  const isMobile = useIsMobile()
  const shadowMapSize = isMobile ? 1024 : 2048

  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#88b3ff', '#1c2430', 0.4]} />
      <directionalLight
        position={[6, 9, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
    </>
  )
}
