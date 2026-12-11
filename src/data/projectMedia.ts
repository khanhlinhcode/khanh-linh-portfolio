/** Real screenshots of the public demos, captured on 11 December 2026. */
type Shot = { src: string; width: number; height: number };
export type Media = { domain: string; desktop: Shot; mobile: Shot; alt: { en: string; vi: string } };

const phone = (src: string): Shot => ({ src, width: 600, height: 1299 });

const certchain: Media = {
  domain: 'n-xi-pink.vercel.app',
  desktop: { src: '/projects/certchain.webp', width: 1600, height: 1000 },
  mobile: phone('/projects/certchain-mobile.webp'),
  alt: { en: 'CertChain certificate verification', vi: 'Xác thực chứng chỉ trên CertChain' },
};
const nlp: Media = {
  domain: 'nlp-academic-search.streamlit.app',
  desktop: { src: '/projects/nlp-search.webp', width: 1600, height: 930 },
  mobile: phone('/projects/nlp-search-mobile.webp'),
  alt: { en: 'NLP Academic Search interface', vi: 'Giao diện NLP Academic Search' },
};
const farta: Media = {
  domain: 'fartamarket.company',
  desktop: { src: '/projects/farta-market.webp', width: 1600, height: 1000 },
  mobile: phone('/projects/farta-market-mobile.webp'),
  alt: { en: 'Farta Market storefront', vi: 'Trang cửa hàng Farta Market' },
};
const phuongNam: Media = {
  domain: 'phuongnamrestaurant.vercel.app',
  desktop: { src: '/projects/phuong-nam.webp', width: 1600, height: 1000 },
  mobile: phone('/projects/phuong-nam-mobile.webp'),
  alt: { en: 'Phương Nam Restaurant home page', vi: 'Trang chủ Nhà hàng Phương Nam' },
};

const banknote: Media = {
  domain: 'currency-ai-free-dashboard.onrender.com',
  desktop: { src: '/projects/banknote-ai.webp', width: 1600, height: 1000 },
  mobile: phone('/projects/banknote-ai-mobile.webp'),
  alt: { en: 'Banknote AI recognition screen', vi: 'Màn hình nhận diện tiền giấy của Banknote AI' },
};

export const projectMedia: Record<string, Media> = {
  certchain,
  'nlp-academic-search-rag-engine': nlp,
  'farta-market': farta,
  'ai-currency-recognition': banknote,
  'banknote-ai-live': banknote,
  'certchain-live': certchain,
  'nlp-academic-search-live': nlp,
  'farta-market-live': farta,
  'phuong-nam-restaurant-live': phuongNam,
};
