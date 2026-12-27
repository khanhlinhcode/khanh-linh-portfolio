export type ProjectLinkKind = 'github' | 'demo' | 'backend' | 'frontend' | 'docs' | 'admin' | 'chatDocs' | 'architecture';

export type ProjectLink = {
  label: string;
  url: string;
  kind?: ProjectLinkKind;
};

export type Project = {
  id: ProjectId;
  name: string;
  category: string;
  description: string;
  stack: string[];
  features: string[];
  links: ProjectLink[];
  featured?: boolean;
  group: 'ai' | 'engineering';
  status: 'source' | 'local' | 'staging' | 'competition' | 'academic';
  limitation: string;
};

export type ProjectId = 'nlp-academic-search-rag-engine' | 'drowsiness-edge-iot'
  | 'auto-race-2024' | 'yolov8-face-mask' | 'ai-currency-recognition'
  | 'farta-market' | 'auto-video-pipeline' | 'certchain';

export type LiveProjectKind = 'blockchain' | 'vision' | 'product' | 'nlp' | 'commerce';

export type LiveProject = {
  id: string;
  name: string;
  url: string;
  kind: LiveProjectKind;
  stack: string[];
  monogram?: string;
};

export const liveProjects: LiveProject[] = [
  {
    id: 'certchain-live',
    name: 'CertChain',
    url: 'https://n-xi-pink.vercel.app/',
    kind: 'blockchain',
    stack: ['Solidity', 'Hardhat', 'IPFS', 'Next.js', 'MongoDB'],
  },
  {
    id: 'banknote-ai-live',
    name: 'Banknote AI',
    url: 'https://currency-ai-free-dashboard.onrender.com/',
    kind: 'vision',
    stack: ['EfficientNetB0', 'ONNX Runtime', 'FastAPI', 'React', 'Render'],
  },
  {
    id: 'phuong-nam-restaurant-live',
    name: 'Phương Nam Restaurant',
    url: 'https://phuongnamrestaurant.vercel.app/',
    kind: 'product',
    stack: ['React', 'Vite', 'Framer Motion', 'Cloudinary'],
    monogram: 'PN',
  },
  {
    id: 'farta-market-live',
    name: 'Farta Market',
    url: 'https://fartamarket.company/',
    kind: 'commerce',
    stack: ['React', 'Laravel 12', 'Sanctum', 'MySQL', 'Cloudflare Pages', 'Northflank'],
    monogram: 'FM',
  },
  {
    id: 'nlp-academic-search-live',
    name: 'NLP Academic Search',
    url: 'https://nlp-academic-search.streamlit.app/',
    kind: 'nlp',
    stack: ['Python', 'Streamlit', 'Sentence-Transformers', 'FAISS', 'BM25'],
  },
];

export const projects: Project[] = [
  {
    id: 'nlp-academic-search-rag-engine',
    group: 'ai',
    status: 'source',
    limitation: 'Covers indexed titles and abstracts only, with no full text or web search. A research demo: verification lowers the risk of a wrong answer but does not remove it.',
    name: 'NLP Academic Search & RAG Engine',
    category: 'NLP / Information Retrieval / RAG',
    description: 'Academic search and verified question answering over indexed paper titles and abstracts: BM25 and dense retrieval fused with RRF, with answers released only after their claims are checked against retrieved sentences.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Sentence-Transformers', 'FAISS', 'BM25', 'RRF', 'Qdrant', 'Ollama', 'Groq', 'Docker', 'GitHub Actions'],
    features: [
      'Retrieval: BM25 and dense embeddings, Reciprocal Rank Fusion, and optional cross-encoder reranking.',
      'Verification: a verifier model separate from the generator ties each claim to a source sentence by ID, and the server copies the quote word for word.',
      'Fail-closed answers: drafts stay hidden until validation ends, unsupported answers are refused, and the interface shows verification counts.',
      'Serving: FastAPI with SSE and queued Ask requests; the cloud demo runs on Streamlit, Render, Qdrant Cloud, and Groq, with a separate local profile.',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/khanhlinhcode/NLP-Academic-Search-RAG-Engine', kind: 'github' },
      { label: 'Live Demo', url: 'https://nlp-academic-search.streamlit.app/', kind: 'demo' },
      { label: 'API Docs', url: 'https://nlp-academic-search-api.onrender.com/docs', kind: 'docs' },
      { label: 'Architecture', url: 'https://github.com/khanhlinhcode/NLP-Academic-Search-RAG-Engine/blob/main/docs/architecture.md', kind: 'architecture' },
    ],
    featured: true,
  },
  {
    id: 'drowsiness-edge-iot',
    name: 'Drowsiness Detection — Edge AI & IoT',
    group: 'ai',
    status: 'source',
    category: 'Computer Vision / Edge AI / IoT',
    description: 'An edge monitoring system that turns camera-based drowsiness indicators into hardware alerts and a mobile monitoring view, with recovery handling across devices.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Raspberry Pi 4', 'ESP32', 'C++', 'PlatformIO', 'MQTT', 'Flutter', 'systemd'],
    features: [
      'Camera → OpenCV frames → MediaPipe Face Landmarker: eye closure, yawning, and head-pose signals on Raspberry Pi 4.',
      'Latest-frame processing limits stale input; MQTT heartbeat and reconnect handling keep device state observable.',
      'ESP32 firmware drives buzzer/LED alerts; Flutter polls an HTTP monitoring API, with Linux systemd services for deployment.',
    ],
    limitation: 'Implementation reviewed; no measured FPS, detection accuracy, or physical-device benchmark is claimed.',
    links: [],
  },
  {
    id: 'auto-race-2024',
    name: 'Auto Race 2024 — Tracklab',
    group: 'ai',
    status: 'competition',
    category: 'Computer Vision / Autonomous Vehicle',
    description: 'Third Prize with Team Tracklab in Auto Race 2024, applying camera-based learning to a physical racing vehicle.',
    stack: ['NVIDIA Jetson Nano', 'JetRacer Pro', 'ResNet-18', 'Python'],
    features: [
      'Collected camera frames with steering labels for a ResNet-18 training/fine-tuning workflow.',
      'Worked on lane and traffic-sign perception within the competition workflow and iterated through physical vehicle testing.',
    ],
    limitation: 'Author-provided competition account; training artifacts and track performance have not been independently reviewed.',
    links: [],
  },
  {
    id: 'yolov8-face-mask',
    name: 'YOLOv8 Face Mask Detection',
    group: 'ai',
    status: 'academic',
    category: 'Computer Vision / Object Detection',
    description: 'An academic detection project distinguishing correct mask usage, incorrect mask usage, and no mask.',
    stack: ['Python', 'YOLOv8', 'Computer Vision'],
    features: [
      'Prepared images, bounding-box annotations, and augmentation for a three-class detection workflow.',
      'Trained and evaluated YOLOv8 predictions across the three mask-use categories.',
    ],
    limitation: 'Author-provided project account; no dataset size, mAP, precision, or recall is published without training artifacts.',
    links: [],
  },
  {
    id: 'ai-currency-recognition',
    group: 'ai',
    status: 'staging',
    limitation: 'The model is a candidate, not approved for production, and no accuracy is claimed until a clean dataset is reviewed. It does not detect counterfeit notes.',
    name: 'Banknote AI — Currency Recognition',
    category: 'Computer Vision / Deep Learning / MLOps',
    description: 'Reads the denomination of Vietnamese, US, and Indian banknotes from a photo or camera frame, with a public demo and an MLOps dashboard that controls which model may be released.',
    stack: ['Python', 'TensorFlow/Keras', 'EfficientNetB0', 'ONNX Runtime', 'FastAPI', 'React', 'PostgreSQL', 'Supabase Storage', 'Render', 'GitHub Actions'],
    features: [
      'Inference: an EfficientNetB0 model exported to ONNX with 25 classes returns the top three results and asks for human review when confidence is low.',
      'MLOps: each run records code, dataset and model versions, per-class metrics, confusion matrix, calibration, and benchmark; release and rollback accept approved runs only.',
      'Data discipline: an audit found duplicate images across the old training and test splits, so the release gate blocks the current model.',
      'Operations: guest requests are rate limited and their images are not stored; errors, latency, and low-confidence results are monitored.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://currency-ai-free-dashboard.onrender.com/', kind: 'demo' },
      { label: 'Backend', url: 'https://github.com/khanhlinhcode/Currency_Backend', kind: 'backend' },
      { label: 'Frontend', url: 'https://github.com/khanhlinhcode/Currency_Frontend', kind: 'frontend' },
    ],
  },
  {
    id: 'farta-market',
    name: 'Farta Market — E-commerce & Grounded AI',
    group: 'engineering',
    status: 'staging',
    limitation: 'Public staging/demo, not a completed production release. COD and SePay code is implemented; payment configuration and end-to-end payment are not verified here.',
    category: 'Full-Stack Engineering / Grounded AI',
    description: 'A multi-application commerce system: React storefront, separate React administration portal, and Laravel API, with a shopping assistant that answers from the database and an approved knowledge base.',
    stack: ['React 19', 'Vite', 'Redux Toolkit', 'Laravel 12', 'Sanctum', 'MySQL', 'Groq', 'Qdrant', 'Cloudinary', 'Cloudflare Pages', 'Northflank'],
    features: [
      'Storefront: catalog, cart, checkout, profiles, reviews, and order history; a separate Admin manages products, orders, content, and analytics.',
      'Laravel owns sessions, authorization, inventory, and payments: idempotent checkout, SePay transfer reconciliation, and an admin review queue with manual refund records.',
      'AI chat: rules route each request first; prices, stock, and orders are read from the database, and cart changes need the customer to click.',
      'Knowledge answers: approved FAQ documents, keyword retrieval with optional Qdrant vectors fused by RRF, citations, and a scope gate that declines off-topic questions.',
      'Fallback: when the model provider is rate limited or down, the assistant returns the approved source text instead of inventing an answer.',
      'Documented deployment: Storefront and Admin on Cloudflare Pages, API on Northflank; separate from the farta-commerce architecture.',
    ],
    links: [
      { label: 'Backend', url: 'https://github.com/khanhlinhcode/BE_Farta-Market-', kind: 'backend' },
      { label: 'Frontend', url: 'https://github.com/khanhlinhcode/Farta_Market', kind: 'frontend' },
      { label: 'Admin source', url: 'https://github.com/khanhlinhcode/websivi-admin', kind: 'admin' },
      { label: 'Public demo', url: 'https://fartamarket.company/', kind: 'demo' },
      { label: 'AI chat docs', url: 'https://github.com/khanhlinhcode/BE_Farta-Market-/blob/main/docs/chat-architecture.md', kind: 'chatDocs' },
    ],
  },
  {
    id: 'auto-video-pipeline',
    group: 'engineering',
    status: 'local',
    limitation: 'Local/self-hosted workflow. TikTok publishing is optional and requires OAuth/configuration; unattended production operation is not claimed.',
    name: 'Auto Video Pipeline',
    category: 'AI Content Automation',
    description:
      'A self-hosted pipeline for Vietnamese short videos, coordinating scripting, image generation, voiceover, and rendering through n8n.',
    stack: ['Groq API', 'Pollinations.ai', 'Edge-TTS', 'FFmpeg', 'n8n', 'TikTok Content Posting API', 'Docker Compose'],
    features: [
      'Automated Vietnamese script, image, and voiceover generation',
      'FFmpeg video rendering coordinated through n8n',
      'Optional TikTok Content Posting API integration, gated by account authorization and configuration',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/khanhlinhcode/auto-video-pipeline', kind: 'github' },
    ],
  },
  {
    id: 'certchain',
    group: 'engineering',
    status: 'source',
    featured: true,
    limitation: 'Public frontend available; wallet signing, API/IPFS availability, and on-chain issue/revoke/verify flows require separate end-to-end validation.',
    name: 'CertChain',
    category: 'Blockchain Certificate Verification System',
    description:
      'Full-stack blockchain certificate verification system for issuing, managing, revoking, and verifying digital certificates by Certificate ID, PDF upload, and QR verification.',
    stack: ['Solidity', 'Hardhat', 'Node.js', 'Express.js', 'MongoDB', 'ethers.js', 'JWT', 'IPFS', 'Next.js', 'TypeScript', 'Docker Compose'],
    features: [
      'Certificate verification by Certificate ID, QR code, and PDF upload',
      'Smart contract verification with IPFS and MongoDB synchronization',
      'Administration workflows for issuing, managing, and revoking certificates',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/khanhlinhcode/BlockChain', kind: 'github' },
      { label: 'Live Demo', url: 'https://n-xi-pink.vercel.app/', kind: 'demo' },
    ],
  },
];
