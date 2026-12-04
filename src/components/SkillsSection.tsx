import { skillTiers, type SkillGroup } from '../data/skills';
import type { TranslationDictionary } from '../i18n/translations';
import SectionTitle from './SectionTitle';

function SkillRow({ group, t }: { group: SkillGroup; t: TranslationDictionary }) {
  const title = t.skillTitles[group.title] ?? group.title;

  return (
    <div className="spec-row">
      <dt>{title}</dt>
      <dd>
        <ul className="skill-inline" aria-label={title}>
          {group.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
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
              <dl className="spec-list">
                {tier.groups.map((group) => (
                  <SkillRow group={group} key={group.title} t={t} />
                ))}
              </dl>
            </section>
          );
        })}
      </div>
    </section>
  );
}
