import InteractiveObject from '../objects/InteractiveObject'
import Model from '../objects/Model'
import { zones } from '../zoneConfig'

const config = zones.find((z) => z.id === 'projects')!

export default function ProjectsZone() {
  return (
    <InteractiveObject zoneId="projects" position={config.position}>
      {/*
        Table + Macintosh 128K + keyboard/mouse/books/posters/pen-holder,
        all by kreems (sketchfab.com/kreems), CC-BY-4.0 — credited in the
        Contact panel. Modeled at real-world scale (meters) with no extra
        multiplier, so it sits correctly against the office chair in
        AboutZone, which is also unscaled.
        The source model's "front" (keyboard) edge faces its own local +x;
        rotating -90° around Y turns that edge to face +z (toward camera).
      */}
      <group rotation={[0, -Math.PI / 2, 0]}>
        <Model url="/models/mac-desk.glb" />
      </group>
    </InteractiveObject>
  )
}
