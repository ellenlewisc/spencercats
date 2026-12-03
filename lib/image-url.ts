// Must match widths in Next's default images.deviceSizes, which the optimizer accepts.
const OPTIMIZER_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048];
const FALLBACK_WIDTH = 1920;
// Beyond 2x, phone screens show no visible difference in photos but files grow by roughly half.
const MAX_PIXEL_RATIO = 2;

const gridCopies = new Map<string, string>();
const prefetched = new Set<string>();

export function viewerImageUrl(src: string): string {
  const width =
    typeof window === "undefined"
      ? FALLBACK_WIDTH
      : pickWidth(window.innerWidth * Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

export function rememberGridCopy(src: string, loadedUrl: string): void {
  gridCopies.set(src, loadedUrl);
}

export function gridCopyFor(src: string): string | undefined {
  return gridCopies.get(src);
}

export function prefetchViewerImage(src: string): void {
  const url = viewerImageUrl(src);
  if (prefetched.has(url)) return;
  prefetched.add(url);
  const image = new Image();
  image.decoding = "async";
  image.src = url;
}

function pickWidth(screenPixels: number): number {
  return OPTIMIZER_WIDTHS.find((width) => width >= screenPixels) ?? OPTIMIZER_WIDTHS.at(-1)!;
}
