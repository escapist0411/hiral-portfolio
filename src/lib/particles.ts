// Rank an evenly spaced portrait sample once, then reuse the same points at every viewport size.
const SAMPLE_WIDTH = 272;
const COUNTS = { mobile: 3600, tablet: 4200, desktop: 6500 };

function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return (seed + 1) / 4294967297;
  };
}

function ellipse(x: number, y: number, cx: number, cy: number, rx: number, ry: number) {
  return Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function samplePortrait(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, image: HTMLImageElement) {
  const width = canvas.width = SAMPLE_WIDTH;
  const height = canvas.height = Math.round(width * image.naturalHeight / image.naturalWidth);
  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const luma = new Float32Array(width * height);
  for (let index = 0; index < luma.length; index++) {
    const offset = index * 4;
    luma[index] = (data[offset] * 0.2126 + data[offset + 1] * 0.7152 + data[offset + 2] * 0.0722) / 255;
  }

  const random = randomSource(1014);
  const candidates: { x: number; y: number; light: number; rank: number }[] = [];
  for (let row = 2; row < height - 2; row++) {
    for (let column = 2; column < width - 2; column++) {
      const index = row * width + column;
      const alpha = data[index * 4 + 3] / 255;
      if (alpha < 0.3) continue;

      const x = (column + random()) / width;
      const y = (row + random()) / height;
      const light = luma[index];
      const local = (luma[index - 2] + luma[index + 2] + luma[index - width * 2] + luma[index + width * 2]) / 4;
      const contrast = light - local;
      // These regions are measured on Hiral's cutout, including brow, eye, nose, and lip details.
      const face = ellipse(x, y, 0.51, 0.35, 0.19, 0.24);
      const eyes = ellipse(x, y, 0.418, 0.289, 0.063, 0.047) + ellipse(x, y, 0.6, 0.28, 0.064, 0.047);
      const features = eyes + ellipse(x, y, 0.506, 0.393, 0.060, 0.055) + ellipse(x, y, 0.515, 0.47, 0.096, 0.042);
      const head = ellipse(x, y, 0.51, 0.23, 0.29, 0.29);
      const edge = clamp(Math.abs(contrast) * 5);
      const torso = clamp((y - 0.66) / 0.32);
      const weight = alpha * (0.50 + 2.6 * face + head + features * (0.65 + edge) + edge) * (1 - torso * 0.7);
      const tone = clamp((light - 0.06 + contrast * 0.72) / 0.78);
      const brightness = alpha * (0.06 + 0.9 * tone ** 1.25) * (1 - torso * 0.45);
      candidates.push({ x, y, light: brightness, rank: -Math.log(random()) / weight });
    }
  }

  if (candidates.length < COUNTS.desktop) throw new Error("Portrait sample is incomplete");

  return candidates.sort((a, b) => a.rank - b.rank).slice(0, COUNTS.desktop);
}

export function createPortraitRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const drawingContext = canvas.getContext("2d");
  if (!drawingContext) throw new Error("Canvas 2D is unavailable");
  const context = drawingContext;

  const points = samplePortrait(canvas, context, image);
  const random = randomSource(2569);
  const stride = 8;
  const particles = new Float32Array(points.length * stride);
  points.forEach((point, index) => {
    const angle = random() * Math.PI * 2;
    const radius = 0.16 + random() * 0.52;
    particles.set([
      point.x, point.y, point.light,
      Math.cos(angle) * radius, Math.sin(angle) * radius,
      random() * 0.36, (0.42 + random() * 0.83) * (0.82 + point.light * 0.36), random() * Math.PI * 2,
    ], index * stride);
  });

  let width = 0;
  let height = 0;
  let count = 0;

  function resize(bounds: DOMRectReadOnly) {
    const mobile = window.innerWidth <= 620;
    count = COUNTS[mobile ? "mobile" : window.innerWidth <= 1024 ? "tablet" : "desktop"];
    width = bounds.width;
    height = bounds.height;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.4 : 1.75);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    context.setTransform(canvas.width / Math.max(1, width), 0, 0, canvas.height / Math.max(1, height), 0, 0);
  }

  function draw(progress: number) {
    const ctx = context;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#f7e9d1";
    const scale = Math.max(0.84, Math.min(1.18, width / 365));

    for (let index = 0; index < count; index++) {
      const offset = index * stride;
      const age = clamp((progress - particles[offset + 5]) / 0.64);
      if (!age) continue;
      const remaining = (1 - age) ** 3;
      const arc = Math.sin(particles[offset + 7] + age * 7) * remaining * 9;
      const x = (particles[offset] + particles[offset + 3] * remaining) * width + arc;
      const y = (particles[offset + 1] + particles[offset + 4] * remaining) * height;
      const radius = particles[offset + 6] * scale;
      ctx.globalAlpha = particles[offset + 2] * Math.min(1, age * 5);
      if (index % 41 === 0) ctx.fillStyle = "#c9a86a";
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      if (index % 41 === 0) ctx.fillStyle = "#f7e9d1";
    }

    ctx.globalAlpha = 1;
  }

  return { resize, draw };
}
