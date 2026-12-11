import { profile } from '../data/profile';
import type { TranslationDictionary } from '../i18n/translations';
import SectionTitle from './SectionTitle';

export default function AboutSection({ t }: { t: TranslationDictionary }) {
  return (
    <section className="section about-section" id="about">
      <SectionTitle {...t.sections.about} />
      <div className="about-layout">
        <img className="portrait" src={profile.avatar} alt={profile.name} width={460} height={460} loading="lazy" />
        <dl className="spec-list spec-list--large">
          {t.aboutHighlights.map((item) => (
            <div className="spec-row" key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
