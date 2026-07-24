import { useSceneStore } from '../store/useSceneStore'
import { zones } from '../scene/zoneConfig'
import ContentPanel from './ContentPanel'
import './OverlayUI.css'

export default function OverlayUI() {
  const activeZone = useSceneStore((s) => s.activeZone)
  const setActiveZone = useSceneStore((s) => s.setActiveZone)

  return (
    <div className="overlay">
      <div className="overlay-header">
        <span className="overlay-title">Raju Somu</span>
      </div>

      <nav className="overlay-nav">
        {zones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            className={`overlay-nav-item${activeZone === zone.id ? ' active' : ''}`}
            style={{ '--zone-color': zone.color } as React.CSSProperties}
            onClick={() => setActiveZone(zone.id)}
          >
            {zone.label}
          </button>
        ))}
      </nav>

      <ContentPanel />
    </div>
  )
}
