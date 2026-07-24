import { useSceneStore } from '../store/useSceneStore'
import { zones } from '../scene/zoneConfig'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import './ContentPanel.css'

const assetCredits = [
  {
    title: 'Macintosh 128K',
    author: 'kreems',
    authorUrl: 'https://sketchfab.com/kreems',
    modelUrl: 'https://sketchfab.com/3d-models/macintosh-128k-896ea439b67b4606a23fb8b93be6af6d',
  },
  {
    title: 'Office chair',
    author: 'AK STUDIO',
    authorUrl: 'https://sketchfab.com/inven2000',
    modelUrl: 'https://sketchfab.com/3d-models/office-chair-af2f07d06f6349158c1d24d87f5ceb95',
  },
  {
    title: 'simple pot and plant',
    author: 'YouniqueĪdeaStudio',
    authorUrl: 'https://sketchfab.com/sinnervoncrawsz',
    modelUrl: 'https://sketchfab.com/3d-models/simple-pot-and-plant-d489a069b49c4451a0fa17130fba4c28',
  },
]

export default function ContentPanel() {
  const activeZone = useSceneStore((s) => s.activeZone)
  const setActiveZone = useSceneStore((s) => s.setActiveZone)

  const zone = zones.find((z) => z.id === activeZone) ?? null

  return (
    <aside className={`content-panel${zone ? ' open' : ''}`}>
      {zone && (
        <>
          <div className="content-panel-header">
            <h2>{zone.label}</h2>
            <button
              type="button"
              className="content-panel-close"
              aria-label="Close"
              onClick={() => setActiveZone(null)}
            >
              &times;
            </button>
          </div>

          <div className="content-panel-body">
            {zone.id === 'about' && (
              <div>
                <p className="content-panel-name">{profile.name}</p>
                <p className="content-panel-role">{profile.title}</p>
                <p>{profile.bio}</p>
                <a className="content-panel-link" href={profile.resumeUrl}>
                  Download résumé
                </a>
              </div>
            )}

            {zone.id === 'projects' && (
              <ul className="project-list">
                {projects.map((project) => (
                  <li key={project.id} className="project-card">
                    <h3>{project.title}</h3>
                    <p className="project-role">{project.role}</p>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        View project &rarr;
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {zone.id === 'contact' && (
              <div>
                <p>
                  Email:{' '}
                  <a className="content-panel-link" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </p>
                <p>
                  Phone:{' '}
                  <a className="content-panel-link" href={`tel:${profile.phone}`}>
                    {profile.phone}
                  </a>
                </p>
                <ul className="contact-links">
                  {profile.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="asset-credit-heading">3D assets used in this scene:</p>
                <ul className="asset-credit">
                  {assetCredits.map((credit) => (
                    <li key={credit.title}>
                      <a href={credit.modelUrl} target="_blank" rel="noreferrer">
                        &ldquo;{credit.title}&rdquo;
                      </a>{' '}
                      by{' '}
                      <a href={credit.authorUrl} target="_blank" rel="noreferrer">
                        {credit.author}
                      </a>
                      , licensed under{' '}
                      <a href="http://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
                        CC-BY-4.0
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </aside>
  )
}
