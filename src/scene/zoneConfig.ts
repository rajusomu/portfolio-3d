export type ZoneId = 'about' | 'projects' | 'contact'

export interface ZoneConfig {
  id: ZoneId
  label: string
  color: string
  position: [number, number, number]
  cameraPosition: [number, number, number]
  cameraTarget: [number, number, number]
}

export const zones: ZoneConfig[] = [
  {
    id: 'about',
    label: 'About',
    color: '#5b8def',
    position: [0, 0, -4],
    cameraPosition: [1.4, 1.15, -1.9],
    cameraTarget: [0.15, 0.65, -3.4],
  },
  {
    id: 'projects',
    label: 'Projects',
    color: '#e2725b',
    position: [0, 0, -4],
    cameraPosition: [0, 1.3, -2.3],
    cameraTarget: [0, 0.95, -4.06],
  },
  {
    id: 'contact',
    label: 'Contact',
    color: '#6fcf97',
    position: [1.4, 0, -3.7],
    cameraPosition: [1.8, 0.9, -1.9],
    cameraTarget: [1.8, 0.4, -3.7],
  },
]

export const defaultCamera = {
  // Elevated 3/4 angle showing the desk's front + side together, with the
  // chair and plant in frame — matches the reference composition. The
  // target sits at the furniture cluster's center (not the world origin,
  // which is empty space 4 units away), so manual orbit pivots around the
  // actual scene, not off in the void.
  position: [-2.0, 1.6, -1.4] as [number, number, number],
  target: [0.3, 0.55, -3.9] as [number, number, number],
}
