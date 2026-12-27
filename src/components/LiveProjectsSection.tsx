import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { projectMedia } from '../data/projectMedia';
import { liveProjects } from '../data/projects';
import { useStackedProjectDeck } from '../hooks/useStackedProjectDeck';
import type { Language, TranslationDictionary } from '../i18n/translations';
import SectionTitle from './SectionTitle';

type ProjectStackStyle = CSSProperties & {
  '--stack-index': number;
};

export default function LiveProjectsSection({ language, t }: { language: Language; t: TranslationDictionary }) {
  const deckRef = useStackedProjectDeck();

  return (
    <section className="section live-projects-section" id="live-work">
      <SectionTitle {...t.sections.liveProjects} />

      <div className="live-projects-shell">
        <div className="live-projects-status">
          <span>{t.liveShowcase.status}</span>
        </div>

        <div className="live-projects-grid" data-project-deck ref={deckRef}>
          {liveProjects.map((project, index) => {
            const copy = t.liveProjects[project.id];
            const media = projectMedia[project.id]!;

            return (
              <div
                className="live-project-sticky"
                data-project-sticky
                key={project.id}
                style={{ '--stack-index': index + 1 } as ProjectStackStyle}
              >
                <a
                  className={`live-project-card live-project-card--${project.kind}`}
                  data-liquid-hover="card"
                  data-project-page
                  href={project.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <div className="live-project-visual">
                    <div className="mini-window">
                      <div className="window-bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <span>{media.domain}</span>
                      </div>
                      <img {...media.desktop} alt={media.alt[language]} loading="lazy" decoding="async" />
                    </div>
                  </div>

                  <div className="live-project-content">
                    <span className="live-project-meta">{copy.category}</span>
                    <h3>{project.name}</h3>
                    <span className="project-status">{copy.status}</span>
                    <p>{copy.description}</p>
                    <p className="project-limitation">{copy.limitation}</p>
                    <div className="live-project-stack">
                      <span className="live-project-stack-label">{t.liveShowcase.technologyLabel}</span>
                      <ul aria-label={`${t.liveShowcase.technologyLabel}: ${project.stack.join(', ')}`}>
                        {project.stack.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    </div>
                    <span className="live-project-footer">
                      <span className="live-project-domain">{new URL(project.url).hostname}</span>
                      <span className="live-project-link">
                        {t.liveShowcase.openProject}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
