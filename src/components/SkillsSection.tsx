import { Blocks, Code2, Cpu, Database, Rocket, Search, ShieldCheck, Sparkles, Wrench, type LucideIcon } from 'lucide-react';
import { skillTiers, type SkillGroup } from '../data/skills';
import type { TranslationDictionary } from '../i18n/translations';
import SectionTitle from './SectionTitle';

const ICONS: Record<SkillGroup['icon'], LucideIcon> = {
  blocks: Blocks, code: Code2, cpu: Cpu, database: Database, rocket: Rocket,
  search: Search, shield: ShieldCheck, sparkles: Sparkles, wrench: Wrench,
};

function SkillCard({ group, t }: { group: SkillGroup; t: TranslationDictionary }) {
  const title = t.skillTitles[group.title] ?? group.title;
  const Icon = ICONS[group.icon];

  return (
    <article className="skill-card">
      <span className="skill-icon" aria-hidden="true">
        <Icon size={21} />
      </span>
      <h4>{title}</h4>
      <ul className="skill-chips" aria-label={title}>
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

export default function SkillsSection({ t }: { t: TranslationDictionary }) {
  return (
    <section className="section skills-section" id="skills">
      <SectionTitle {...t.sections.skills} />
      <div className="skill-tier-list">
        {skillTiers.map((tier) => {
          const tierCopy = t.skillTiers[tier.id];
          const headingId = `skill-tier-${tier.id}`;

          return (
            <section
              aria-labelledby={headingId}
              className="skill-tier"
              data-tier={tier.id}
              key={tier.id}
            >
              <div className="skill-tier-heading">
                <h3 id={headingId}>{tierCopy.title}</h3>
                <p>{tierCopy.description}</p>
              </div>
              <div className="skill-grid">
                {tier.groups.map((group) => (
                  <SkillCard group={group} key={group.title} t={t} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
