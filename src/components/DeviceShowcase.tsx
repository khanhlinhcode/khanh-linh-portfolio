import type { Media } from '../data/projectMedia';
import type { Language } from '../i18n/translations';

/** A browser window and a phone showing the same real demo, layered in depth. */
export default function DeviceShowcase({ media, language }: { media: Media; language: Language }) {
  return (
    <figure className="showcase">
      <div className="showcase-tilt">
        <div className="window">
          <div className="window-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{media.domain}</span>
          </div>
          <img {...media.desktop} alt={media.alt[language]} loading="lazy" decoding="async" />
        </div>
        <div className="phone" aria-hidden="true">
          <img {...media.mobile} alt="" loading="lazy" decoding="async" />
        </div>
      </div>
    </figure>
  );
}
