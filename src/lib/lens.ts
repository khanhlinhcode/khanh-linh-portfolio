/**
 * Hero lens: one WebGL fragment shader that refracts a field of technology terms
 * and the headline. Outside the lens the terms are out of focus; inside they are sharp.
 * The DOM stays the source of truth: the headline is drawn where the real <h1> words sit.
 */

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FS = `
precision highp float;
uniform vec2 res, lens;
uniform float R, t, headA, scroll, narrow, quality, reveal;
uniform vec3 beat;
uniform sampler2D tSoft, tSharp, tHead, tKeys;

/* A thin gold orbit around the lens. Returns brightness; p is in lens-local, tilted space. */
vec2 orbitSpace(vec2 px){
  float a = -.30 + .05 * sin(t * .23);
  vec2 v = px - lens;
  return mat2(cos(a), -sin(a), sin(a), cos(a)) * v;
}
float orbit(vec2 p){
  vec2 radii = vec2(R * 1.44, R * .42);
  float k = length(p / radii);
  float d = (k - 1.) * length(p) / max(k, .001);
  float ang = atan(p.y / radii.y, p.x / radii.x + .0001);
  float glint = pow(.5 + .5 * cos(ang - t * .55), 6.);
  float w = max(res.x, res.y) / 1400.;
  return exp(-pow(d / (w * 1.6), 2.)) * (.20 + .66 * glint) + exp(-pow(d / (w * 7.), 2.)) * glint * .22;
}

vec3 scene(vec2 px, float focus){
  vec2 n = px / res;
  float m = min(res.x, res.y);
  vec3 col = mix(vec3(.026, .042, .100), vec3(.013, .020, .052), n.y);
  /* Warm key light behind the lens, wine fill from below left. */
  vec2 q = (px - mix(res * vec2(.76, .34), lens, .55)) / m;
  col += (vec3(.048, .118, .320) * exp(-dot(q, q) * 3.4) + vec3(.94, .76, .44) * exp(-dot(q, q) * 17.) * .30) * (1. - .66 * focus);
  vec2 q2 = (px - res * vec2(.10 + .05 * sin(t * .15), .96)) / m;
  col += vec3(.33, .022, .080) * exp(-dot(q2, q2) * 3.0);
  /* Two slow silk ribbons of light. */
  for (int i = 0; i < 2; i++) {
    float f = float(i);
    float y = .74 + .13 * f + .085 * sin(n.x * (2.9 + f) + t * (.17 - .05 * f) + f * 2.) + .035 * sin(n.x * 7.1 - t * .11 + f);
    float d = (n.y - y - scroll * .10) / (.050 - .018 * f);
    col += mix(vec3(.80, .58, .24), vec3(.52, .05, .15), f) * exp(-d * d) * .15 + vec3(1., .84, .56) * exp(-d * d * 55.) * .13 * smoothstep(.0, .6, n.x);
  }
  vec2 drift = vec2(sin(t * .11) * 9., cos(t * .13) * 7. - scroll * res.y * .12);
  vec2 uv = fract((px + drift) / res);
  float soft = texture2D(tSoft, uv).a, sharp = texture2D(tSharp, uv).a;
  col += vec3(.78, .74, .82) * soft * .28 * (1. - focus);
  float busy = clamp(beat.x + beat.y + beat.z, 0., 1.);
  col = mix(col, vec3(1., .92, .78), sharp * focus * mix(.62, .10, busy));
  float quiet = mix((1. - smoothstep(.14, .66, n.x)) * smoothstep(.40, .76, n.y), smoothstep(.40, .70, n.y), narrow);
  col = mix(col, vec3(.016, .024, .062), quiet * .60 * (1. - focus));
  vec2 o = orbitSpace(px);
  col += vec3(.98, .80, .48) * orbit(o) * (1. - smoothstep(-2., 2., o.y)) * .62;
  float key = clamp(dot(texture2D(tKeys, px / res).rgb, beat), 0., 1.);
  col = mix(col, vec3(1., .84, .55), key * mix(.06, 1., focus));
  float wipe = smoothstep(0., .22, reveal * 1.35 - n.x);
  col = mix(col, vec3(.962, .942, .902), texture2D(tHead, n).a * headA * wipe);
  return col;
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y * quality - gl_FragCoord.y) / quality;
  vec2 v = px - lens;
  vec2 dir = v / max(length(v), .001);
  /* The outline breathes a little, like a drop of liquid, and its edge is feathered. */
  float ang = atan(v.y, v.x + .0001);
  float len = length(v) / (1. + .017 * sin(3. * ang + t * .85) + .010 * sin(5. * ang - t * 1.20));
  float inside = 1. - smoothstep(R * .968, R * 1.014, len);
  vec3 col = vec3(0.);
  if (inside < 1.) {
    col = scene(px, 0.);
    /* Soft shadow, a warm halo and the light the glass focuses underneath. */
    float shade = exp(-pow(max(length(v - vec2(R * .08, R * .18)) - R * .88, 0.) / (R * .24), 2.));
    col *= 1. - .30 * shade;
    col += vec3(.82, .58, .30) * exp(-pow((len - R) / (R * .44), 2.)) * .12;
    vec2 pool = (v - vec2(R * .46, R * 1.24)) / vec2(R * .50, R * .13);
    col += vec3(1., .74, .40) * exp(-dot(pool, pool)) * .20;
  }
  if (inside > 0.) {
    float c = clamp(len / R, 0., 1.), edge = pow(c, 6.);
    vec2 base = lens + v * .72;
    vec3 g;
    g.r = scene(base + dir * R * .44 * edge, 1.).r;
    g.g = scene(base + dir * R * .465 * edge, 1.).g;
    g.b = scene(base + dir * R * .49 * edge, 1.).b;
    g *= mix(1.06, .82, pow(c, 3.)) * vec3(.96, .99, 1.10) * mix(.74, 1.14, smoothstep(-R, R, v.y));
    float L = dot(dir, normalize(vec2(-.60, -.80)));
    /* Light pooling opposite the key, the way a solid glass ball focuses it. */
    vec2 ca = mat2(.80, .60, -.60, .80) * (v - vec2(.30, .42) * R);
    ca /= vec2(R * .44, R * .23);
    g += vec3(.95, .62, .30) * exp(-dot(ca, ca)) * .44;
    g += pow(c, 6.) * .58 * (vec3(1., .80, .52) * (.20 + .72 * pow(max(L, 0.), 2.)) + vec3(.44, .62, 1.) * (1.05 * pow(max(-L, 0.), 2.)));
    g += vec3(1., .93, .82) * exp(-pow((len - R * .95) / (R * .055), 2.)) * (.04 + .13 * abs(L));
    float soft1 = smoothstep(.50, .80, c) * (1. - smoothstep(.80, 1.0, c));
    g += vec3(1., .95, .88) * soft1 * pow(max(L, 0.), 4.) * .40;
    vec2 h1 = (v - vec2(-.40, -.47) * R) / (R * .15);
    g += vec3(1., .98, .94) * exp(-dot(h1, h1)) * .22;
    col = mix(col, g, inside);
  }
  vec2 o = orbitSpace(px);
  col += vec3(1., .84, .55) * orbit(o) * smoothstep(-2., 2., o.y) * .85;
  col += (fract(sin(dot(px, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 140.;
  gl_FragColor = vec4(col, 1.);
}`;

const TERMS = [
  'BM25', 'dense retrieval', 'reciprocal rank fusion', 'FAISS', 'citations', 'evidence', 'rerank', 'embeddings',
  'MediaPipe', 'OpenCV', 'MQTT', 'ESP32', 'Raspberry Pi', 'FastAPI', 'NestJS', 'Laravel', 'React', 'Flutter',
  'Redis', 'Docker', 'CNN', 'YOLOv8', 'Solidity', 'IPFS',
];

/** One keyword set per focus area, in the same order as `t.summary`. */
const KEYS = [
  ['BM25', 'RRF', 'FAISS', 'evidence', 'citations'],
  ['OpenCV', 'MediaPipe', 'MQTT', 'ESP32', 'face landmarks'],
  ['FastAPI', 'NestJS', 'Docker', 'APIs', 'CI'],
];

const FONT = '"Hanken Grotesk", sans-serif';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Starts the lens inside `hero`. Returns a cleanup function.
 * Without WebGL nothing changes and the static layout stays.
 */
export function startLens(hero: HTMLElement): () => void {
  const canvas = hero.querySelector<HTMLCanvasElement>('.hero-canvas')!;
  const stage = hero.querySelector<HTMLElement>('.hero-stage')!;
  const intro = hero.querySelector<HTMLElement>('.hero-intro')!;
  const beats = Array.from(hero.querySelectorAll<HTMLElement>('.hero-beat'));
  const words = Array.from(hero.querySelectorAll<HTMLElement>('.hero-word'));
  const hint = hero.querySelector<HTMLElement>('.hero-hint');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  const program = gl && !gl.isContextLost() ? compile(gl) : null;
  if (!gl || !program) return () => {};

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) hero.classList.add('is-live');

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const U = (name: string) => gl.getUniformLocation(program, name);
  const uRes = U('res'), uLens = U('lens'), uR = U('R'), uT = U('t'), uHead = U('headA');
  const uScroll = U('scroll'), uNarrow = U('narrow'), uBeat = U('beat');
  const uQuality = U('quality'), uReveal = U('reveal');

  const textures = ['tSoft', 'tSharp', 'tHead', 'tKeys'].map((name, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(U(name), unit);
    return texture;
  });
  const upload = (unit: number, source: HTMLCanvasElement) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  };

  let W = 0, H = 0, S = 1, R0 = 0, restX = 0, restY = 0, mobile = false, size = '';
  const surface = (w = W, h = H) => {
    const c = document.createElement('canvas');
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    return c;
  };
  /** Resting position: stage 0 sits beside the headline, stage 1 holds the focus areas. */
  const home = (focus: boolean): [number, number] => {
    if (focus) return mobile ? [W * 0.5, H * 0.34] : [W * 0.68, H * 0.5];
    return [restX, restY];
  };

  /** Backing-store scale. Textures stay full size; only the drawn pixels shrink on slow GPUs. */
  let quality = 1, slow = 0, frames = 0, spent = 0;
  function resolution() {
    canvas.width = Math.round(W * quality);
    canvas.height = Math.round(H * quality);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform1f(uQuality, quality);
  }

  function build() {
    const cssW = canvas.clientWidth, cssH = canvas.clientHeight;
    if (!cssW || !cssH) return;
    mobile = cssW < 700;
    const max = gl!.getParameter(gl!.MAX_TEXTURE_SIZE) as number;
    S = Math.min(window.devicePixelRatio || 1, 1.5, max / cssW, max / cssH);
    W = Math.round(cssW * S);
    H = Math.round(cssH * S);
    // The resting lens never covers the headline: it sits beside it, or above it on narrow screens.
    const introBox = intro.getBoundingClientRect();
    const boxes = words.map((word) => word.getBoundingClientRect());
    const headRight = Math.max(0, ...boxes.map((box) => box.right - introBox.left));
    const headTop = boxes[0] ? boxes[0].top - introBox.top : cssH * 0.5;
    const free = cssW - headRight - 24;
    const beside = !mobile && free >= 250;
    const room = headTop - 20 - 80;
    const radius = beside ? Math.min(cssH * 0.26, (free * 0.5) / 1.12, 270) : Math.max(46, Math.min(cssW * 0.24, room / 2, 170));
    R0 = radius * S;
    restX = (beside ? headRight + 24 + free * 0.48 : cssW * (mobile ? 0.62 : 0.72)) * S;
    restY = (beside ? cssH * 0.43 : 80 + room / 2) * S;
    resolution();
    gl!.uniform2f(uRes, W, H);
    gl!.uniform1f(uNarrow, mobile ? 1 : 0);

    // Corpus: the same words twice, once sharp and once out of focus.
    const sharp = surface(), a = sharp.getContext('2d')!;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const row = 52 * S;
    for (let y = row; y < H - row / 2; y += row) {
      let x = -rnd() * 120 * S;
      while (x < W) {
        const word = TERMS[Math.floor(rnd() * TERMS.length)]!;
        a.font = `500 ${(12 + rnd() * rnd() * 13) * S}px ${FONT}`;
        a.fillStyle = `rgba(255,255,255,${0.25 + rnd() * 0.75})`;
        a.fillText(word, x, y + (rnd() - 0.5) * row * 0.5);
        x += a.measureText(word).width + (70 + rnd() * 150) * S;
      }
    }
    // Blur by downscaling: works in every browser, unlike ctx.filter.
    const small = surface(W >> 2, H >> 2), tiny = surface(W >> 3, H >> 3), soft = surface();
    small.getContext('2d')!.drawImage(sharp, 0, 0, small.width, small.height);
    tiny.getContext('2d')!.drawImage(small, 0, 0, tiny.width, tiny.height);
    const b = soft.getContext('2d')!;
    b.globalAlpha = 0.55;
    b.drawImage(small, 0, 0, W, H);
    b.drawImage(tiny, 0, 0, W, H);
    for (let i = 0; i < (mobile ? 22 : 46); i += 1) {
      const x = rnd() * W, y = rnd() * H, r = (3 + rnd() * rnd() * 30) * S;
      const glow = b.createRadialGradient(x, y, 0, x, y, r);
      const alpha = 0.10 + rnd() * 0.30;
      glow.addColorStop(0, `rgba(255,255,255,${alpha})`);
      glow.addColorStop(0.72, `rgba(255,255,255,${alpha * 0.8})`);
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      b.fillStyle = glow;
      b.fillRect(x - r, y - r, r * 2, r * 2);
    }
    upload(0, soft);
    upload(1, sharp);

    // Headline, word by word, where the real <h1> sits.
    const head = surface(), h = head.getContext('2d')!;
    const saved = intro.style.transform;
    intro.style.transform = 'none';
    const base = intro.getBoundingClientRect();
    for (const word of words) {
      const rect = word.getBoundingClientRect(), style = getComputedStyle(word);
      const px = parseFloat(style.fontSize) * S;
      const text = word.textContent ?? '';
      h.font = `${style.fontWeight} ${px}px ${FONT}`;
      if ('letterSpacing' in h) h.letterSpacing = `${(parseFloat(style.letterSpacing) || 0) * S}px`;
      const metrics = h.measureText(text);
      const ascent = metrics.fontBoundingBoxAscent || px * 0.8;
      const descent = metrics.fontBoundingBoxDescent || px * 0.22;
      h.save();
      h.translate((rect.left - base.left) * S, (rect.top - base.top) * S + (rect.height * S - ascent - descent) / 2 + ascent);
      h.scale((rect.width * S) / metrics.width, 1);
      h.fillStyle = '#fff';
      h.fillText(text, 0, 0);
      h.restore();
    }
    intro.style.transform = saved;
    upload(2, head);

    // Focus-area keywords packed into the R, G and B channels.
    const keys = surface(), k = keys.getContext('2d')!;
    k.fillStyle = '#000';
    k.fillRect(0, 0, W, H);
    k.globalCompositeOperation = 'lighter';
    k.textAlign = 'center';
    k.textBaseline = 'middle';
    const spots = [[-0.28, -0.52], [0.3, -0.24], [-0.12, 0.04], [0.26, 0.34], [-0.3, 0.52]];
    const [cx, cy] = home(true);
    KEYS.forEach((set, i) => {
      k.fillStyle = ['#f00', '#0f0', '#00f'][i]!;
      set.forEach((word, j) => {
        k.font = `620 ${R0 * (j === 2 ? 0.26 : 0.17)}px ${FONT}`;
        k.fillText(word, cx + spots[j]![0]! * R0 * 1.15, cy + spots[j]![1]! * R0 * 1.15);
      });
    });
    upload(3, keys);
  }

  let pointer: [number, number] | null = null;
  let pos: [number, number] | null = null;
  const velocity: [number, number] = [0, 0];
  let visible = true, ready = false, dead = false, frameId = 0, timer = 0, last = 0, time = 0;
  let progress = -1, born = still ? 1 : 0;

  function frame(now: number) {
    frameId = 0;
    if (dead || !ready) return;
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    if (!still) time += dt;
    born = Math.min(1, born + dt / 1.9);
    const intro01 = 1 - Math.pow(1 - born, 3);
    const span = hero.offsetHeight - window.innerHeight;
    const target = still || span <= 0 ? 0 : clamp(-hero.getBoundingClientRect().top / span);
    // Ease towards the scroll position so wheel and touch steps never show.
    progress = progress < 0 ? target : progress + (target - progress) * (1 - Math.exp(-dt * 10));
    const p = progress;

    // Drop the resolution once or twice if frames are consistently slow.
    if (born >= 1 && dt > 0 && quality > 0.66 && slow < 2) {
      spent += dt;
      if (++frames === 45) {
        if (spent / frames > 0.024) {
          quality *= 0.8;
          slow += 1;
          resolution();
        }
        frames = spent = 0;
      }
    }
    const away = smooth(0.07, 0.22, p);
    const weights = [
      smooth(0.14, 0.24, p) * (1 - smooth(0.43, 0.51, p)),
      smooth(0.46, 0.54, p) * (1 - smooth(0.7, 0.78, p)),
      smooth(0.73, 0.81, p),
    ];

    const from = home(false), to = home(true);
    const drift = mobile ? 0.3 : 0.55;
    let x = from[0] + (to[0] - from[0]) * away + Math.sin(time * 0.45) * 22 * S * drift;
    let y = from[1] + (to[1] - from[1]) * away + Math.sin(time * 0.62) * 16 * S * drift;
    if (pointer) {
      const follow = 0.16 + 0.12 * away;
      x += (pointer[0] - x) * follow;
      y += (pointer[1] - y) * follow;
    }
    // Entrance: the lens starts large in the middle and settles into place.
    pos ??= born < 1 ? [W * 0.52, H * 0.52] : [x, y];
    [x, y].forEach((target, i) => {
      velocity[i]! += ((target - pos![i]!) * 38 - velocity[i]! * 10) * dt;
      pos![i]! += velocity[i]! * dt;
    });

    gl!.uniform2f(uLens, pos[0], pos[1]);
    const radius = R0 * (1 + 0.55 * away * (mobile ? 0.4 : 1)) * (1 + (1 - intro01) * 0.9);
    gl!.uniform1f(uR, radius);
    gl!.uniform1f(uReveal, intro01);
    gl!.uniform1f(uT, time);
    gl!.uniform1f(uScroll, p);
    gl!.uniform1f(uHead, 1 - away);
    gl!.uniform3f(uBeat, weights[0]!, weights[1]!, weights[2]!);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    if (still) return;
    intro.style.opacity = String(1 - away);
    intro.style.transform = `translateY(${-away * 40}px)`;
    intro.style.visibility = away > 0.98 ? 'hidden' : '';
    beats.forEach((el, i) => {
      el.style.opacity = String(weights[i]);
      el.style.transform = `translateY(${(1 - weights[i]!) * 26}px)`;
    });
    if (hint) hint.style.opacity = String(1 - away);
    play();
  }

  const play = () => {
    if (!frameId && !dead && ready && visible && !document.hidden) frameId = requestAnimationFrame(frame);
  };
  const resume = () => {
    last = 0;
    play();
  };
  const layout = () => {
    if (dead) return;
    const key = `${canvas.clientWidth}x${canvas.clientHeight}`;
    if (key === size) return;
    size = key;
    quality = 1;
    slow = frames = spent = 0;
    build();
    pos = null;
    ready = true;
    hero.classList.add('has-lens');
    resume();
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    pointer = [(event.clientX - rect.left) * S, (event.clientY - rect.top) * S];
  };
  const onLeave = () => (pointer = null);
  const onResize = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(layout, 180);
  };
  const reset = () => {
    hero.classList.remove('has-lens', 'is-live');
    [intro, ...beats, ...(hint ? [hint] : [])].forEach((el) => el.removeAttribute('style'));
  };
  const onLost = (event: Event) => {
    event.preventDefault();
    dead = true;
    reset();
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry!.isIntersecting;
    if (visible) resume();
  });
  observer.observe(stage);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', resume);
  canvas.addEventListener('webglcontextlost', onLost);

  // Draw only once the web font is ready, or the texture would use a fallback face.
  const sample = hero.querySelector('h1')?.textContent ?? '';
  Promise.race([
    document.fonts.load('640 100px "Hanken Grotesk"', sample),
    new Promise((resolve) => window.setTimeout(resolve, 1500)),
  ])
    .then(() => document.fonts.ready)
    .then(layout);

  return () => {
    dead = true;
    cancelAnimationFrame(frameId);
    window.clearTimeout(timer);
    observer.disconnect();
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', resume);
    canvas.removeEventListener('webglcontextlost', onLost);
    textures.forEach((texture) => gl.deleteTexture(texture));
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    reset();
  };
}
