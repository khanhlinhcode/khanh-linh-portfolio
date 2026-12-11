import { projectMedia } from '../data/projectMedia';
import { projects, type ProjectId } from '../data/projects';
import type { Language, TranslationDictionary } from '../i18n/translations';
import ProjectCard from './ProjectCard';
import SectionTitle from './SectionTitle';

/** Full chapters with a real screenshot. CertChain is the flagship and stays first. */
const CHAPTERS: ProjectId[] = ['certchain', 'nlp-academic-search-rag-engine', 'farta-market'];

export default function ProjectsSection({ language, t }: { language: Language; t: TranslationDictionary }) {
  return (
    <section className="projects" id="projects">
      <div className="section">
        <SectionTitle {...t.sections.projects} />
      </div>
      {CHAPTERS.map((id) => {
        const project = projects.find((item) => item.id === id)!;
        const media = projectMedia[id]!;

        return (
          <div className="chapter" data-chapter={id} key={id}>
            <ProjectCard project={project} t={t} />
            <figure className="shot">
              <img src={media.src} width={media.width} height={media.height} alt={media.alt[language]} loading="lazy" />
            </figure>
          </div>
        );
      })}
      <div className="section more-work">
        <h3 className="more-work-title">{t.moreWorkTitle}</h3>
        {(['ai', 'engineering'] as const).map((group) => (
          <div className="project-group" key={group} role="group" aria-labelledby={`projects-${group}`}>
            <h4 className="project-group-title" id={`projects-${group}`}>{t.projectGroups[group]}</h4>
            <div className="projects-grid">
              {projects
                .filter((project) => project.group === group && !CHAPTERS.includes(project.id))
                .map((project) => (
                  <ProjectCard project={project} key={project.id} t={t} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
