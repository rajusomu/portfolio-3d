import InteractiveObject from '../objects/InteractiveObject'
import Model from '../objects/Model'
import { zones } from '../zoneConfig'

const config = zones.find((z) => z.id === 'contact')!

export default function ContactZone() {
  return (
    <InteractiveObject zoneId="contact" position={config.position}>
      {/*
        "simple pot and plant" by YouniqueĪdeaStudio (sketchfab.com/sinnervoncrawsz),
        CC-BY-4.0 — credited in the Contact panel.
      */}
      <Model url="/models/plant.glb" scale={4.9} />
    </InteractiveObject>
  )
}
