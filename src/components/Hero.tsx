import { FileDown, Mail, Rocket } from 'lucide-react';
import { Fragment, useLayoutEffect, useRef } from 'react';
import { profile } from '../data/profile';
import type { Language, TranslationDictionary } from '../i18n/translations';
import { startLens } from '../lib/lens';
import { AppButton } from './AppButton';

export default function Hero({ language, t }: { language: Language; t: TranslationDictionary }) {
  const heroRef = useRef<HTMLElement>(null);

  // Layout effect: the hero reaches its final height before ScrollTrigger measures the page.
  useLayoutEffect(() => startLens(heroRef.current!), [language]);

  return (
    <section className="hero" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero-stage">
        <canvas className="hero-canvas" aria-hidden="true" />
        <div className="hero-intro">
          <h1 id="hero-title" aria-label={t.hero.headline} key={t.hero.headline}>
            {t.hero.headline.split(' ').map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="hero-word" aria-hidden="true">{word}</span>{' '}
              </Fragment>
            ))}
          </h1>
          <div className="hero-under">
            <div className="hero-who">
              <strong>{t.hero.title}</strong>
              <p>{t.hero.description}</p>
              <p className="hero-status">
                <span className="status-dot" aria-hidden="true" />
                {t.hero.status}
              </p>
            </div>
            <div className="hero-actions">
              <AppButton href="#projects">
                <Rocket size={18} aria-hidden="true" /> {t.actions.viewProjects}
              </AppButton>
              <AppButton href={`mailto:${profile.email}`} variant="secondary">
                <Mail size={18} aria-hidden="true" /> {t.actions.contactMe}
              </AppButton>
              <AppButton
                disabled={!profile.cvUrl}
                href={profile.cvUrl || undefined}
                download={Boolean(profile.cvUrl)}
                title={profile.cvUrl ? undefined : t.actions.cvComingSoon}
                variant="ghost"
              >
                <FileDown size={18} aria-hidden="true" /> {profile.cvUrl ? t.actions.downloadCv : t.actions.cvComingSoon}
              </AppButton>
            </div>
          </div>
        </div>
        {t.summary.map((item) => (
          <div className="hero-beat" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
        <span className="hero-hint" aria-hidden="true">{t.scrollHint}</span>
      </div>
    </section>
  );
}
