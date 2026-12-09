import { useRef, useState, type PointerEvent } from 'react';
import { MapPin, RotateCcw, ScanEye } from 'lucide-react';

// Local contrast keeps the lettering, face and pencil contours visible on warm paper.
function pencilDrawing(canvas: HTMLCanvasElement, photo: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.drawImage(photo, 0, 0, w, h);
  const frame = ctx.getImageData(0, 0, w, h);
  const pixels = frame.data;
  const gray = new Uint8Array(w * h);
  const stride = w + 1;
  const sum = new Uint32Array(stride * (h + 1));
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const p = i * 4;
      gray[i] = .299 * pixels[p] + .587 * pixels[p + 1] + .114 * pixels[p + 2];
      row += gray[i];
      sum[(y + 1) * stride + x + 1] = sum[y * stride + x + 1] + row;
    }
  }
  for (let y = 0; y < h; y++) {
    const top = Math.max(0, y - 5);
    const bottom = Math.min(h, y + 6);
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const left = Math.max(0, x - 5);
      const right = Math.min(w, x + 6);
      const local = (sum[bottom * stride + right] - sum[top * stride + right]
        - sum[bottom * stride + left] + sum[top * stride + left]) / ((bottom - top) * (right - left));
      const shade = 1 - gray[i] / 255;
      const hatch = (x + 2 * y) % 9 < 2 ? 19 * shade : 0;
      const grain = ((x * 37 + y * 59 + x * y) % 13) / 2;
      const ink = Math.min(215, Math.max(0, local - gray[i]) * 3.2 + 91 * shade ** 2 + hatch + grain);
      const p = i * 4;
      pixels[p] = 249 - ink;
      pixels[p + 1] = 243 - ink;
      pixels[p + 2] = 226 - ink * .91;
    }
  }
  ctx.putImageData(frame, 0, 0);
  return frame;
}

export function JournalPortrait() {
  const layer = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<ImageData>();
  const lastPoint = useRef<{ x: number; y: number }>();
  const [ready, setReady] = useState(false);
  const [inColor, setInColor] = useState(false);

  function brush(event: PointerEvent<HTMLCanvasElement>) {
    if (inColor || !ready || !event.isPrimary || (event.pointerType !== 'mouse' && !event.buttons)) return;
    const canvas = event.currentTarget;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.left) * canvas.width / box.width;
    const y = (event.clientY - box.top) * canvas.height / box.height;
    const radius = canvas.width * .098;
    const prev = lastPoint.current ?? { x, y };
    const steps = Math.max(1, Math.ceil(Math.hypot(x - prev.x, y - prev.y) / (radius / 3)));
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    for (let n = 1; n <= steps; n++) {
      const cx = prev.x + (x - prev.x) * n / steps;
      const cy = prev.y + (y - prev.y) * n / steps;
      const wash = ctx.createRadialGradient(cx, cy, radius * .32, cx, cy, radius);
      wash.addColorStop(0, '#000');
      wash.addColorStop(1, 'transparent');
      ctx.fillStyle = wash;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    }
    ctx.restore();
    lastPoint.current = { x, y };
  }

  function togglePhoto() {
    if (inColor && drawing.current) layer.current?.getContext('2d')?.putImageData(drawing.current, 0, 0);
    lastPoint.current = undefined;
    setInColor(!inColor);
  }

  return (
    <figure className="journal-print">
      <div className="journal-photo">
        <img src={`${import.meta.env.BASE_URL}hero-portrait.png`} alt="我在伦敦玛丽女王大学 Graduate Centre 前的留影"
          width="1024" height="682" decoding="async"
          onLoad={event => {
            if (layer.current) drawing.current = pencilDrawing(layer.current, event.currentTarget);
            setReady(Boolean(drawing.current));
          }} />
        <canvas ref={layer} width={750} height={500} aria-hidden="true"
          className={ready && !inColor ? 'journal-sketch is-visible' : 'journal-sketch'}
          onPointerDown={brush} onPointerMove={brush}
          onPointerLeave={() => { lastPoint.current = undefined; }}
          onPointerUp={() => { lastPoint.current = undefined; }}
          onPointerCancel={() => { lastPoint.current = undefined; }} />
      </div>
      <figcaption>
        <span className="journal-place"><MapPin size={14} aria-hidden="true" />London <span>· Graduate Centre</span></span>
        {ready && <button type="button" aria-pressed={inColor} onClick={togglePhoto}
          aria-label={inColor ? '重画伦敦留影草图' : '显示整张彩色留影'}>
          {inColor ? <RotateCcw size={14} /> : <ScanEye size={15} />}
          {inColor ? '重画' : '显色'}
        </button>}
      </figcaption>
    </figure>
  );
}
