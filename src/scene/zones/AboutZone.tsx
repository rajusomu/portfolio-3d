import InteractiveObject from '../objects/InteractiveObject'
import Model from '../objects/Model'
import { zones } from '../zoneConfig'

const config = zones.find((z) => z.id === 'about')!

export default function AboutZone() {
  return (
    <InteractiveObject zoneId="about" position={config.position}>
      {/*
        Office chair by AK STUDIO (sketchfab.com/inven2000), CC-BY-4.0 —
        credited in the Contact panel. Real-world scale (meters), no extra
        multiplier — matches the desk in ProjectsZone, which shares this
        zone's world position. Pulled in so its center sits at the desk's
        front edge (z≈0.6) and angled to face the computer.
      */}
      <Model
        url="/models/office-chair.glb"
        position={[0.15, 0, 0.62]}
        rotation={[0, Math.PI - 0.15, 0]}
      />
    </InteractiveObject>
  )
}
