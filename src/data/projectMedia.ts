/** Real screenshots of the public demos, captured on 11 December 2026. */
export type Media = { src: string; width: number; height: number; alt: { en: string; vi: string } };

const certchain: Media = {
  src: '/projects/certchain.webp', width: 436, height: 310,
  alt: { en: 'CertChain verification console', vi: 'Bảng xác thực chứng chỉ của CertChain' },
};
const nlp: Media = {
  src: '/projects/nlp-search.webp', width: 800, height: 436,
  alt: { en: 'NLP Academic Search interface', vi: 'Giao diện NLP Academic Search' },
};
const farta: Media = {
  src: '/projects/farta-market.webp', width: 534, height: 358,
  alt: { en: 'Farta Market storefront', vi: 'Trang cửa hàng Farta Market' },
};
const phuongNam: Media = {
  src: '/projects/phuong-nam.webp', width: 800, height: 500,
  alt: { en: 'Phương Nam Restaurant home page', vi: 'Trang chủ Nhà hàng Phương Nam' },
};

export const projectMedia: Record<string, Media> = {
  certchain,
  'nlp-academic-search-rag-engine': nlp,
  'farta-market': farta,
  'certchain-live': certchain,
  'nlp-academic-search-live': nlp,
  'farta-market-live': farta,
  'phuong-nam-restaurant-live': phuongNam,
};
