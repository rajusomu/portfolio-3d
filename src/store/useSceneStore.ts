import { create } from 'zustand'
import type { ZoneId } from '../scene/zoneConfig'

interface SceneState {
  activeZone: ZoneId | null
  hoveredZone: ZoneId | null
  setActiveZone: (zone: ZoneId | null) => void
  setHoveredZone: (zone: ZoneId | null) => void
}

export const useSceneStore = create<SceneState>((set) => ({
  activeZone: null,
  hoveredZone: null,
  setActiveZone: (zone) =>
    set((state) => ({ activeZone: state.activeZone === zone ? null : zone })),
  setHoveredZone: (zone) => set({ hoveredZone: zone }),
}))
