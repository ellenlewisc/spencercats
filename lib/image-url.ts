// Must match widths in Next's default images.deviceSizes, which the optimizer accepts.
const OPTIMIZER_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048];
const FALLBACK_WIDTH = 1920;

export function viewerImageUrl(src: string): string {
  const width = typeof window === "undefined" ? FALLBACK_WIDTH : pickWidth(window.innerWidth * window.devicePixelRatio);
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

function pickWidth(screenPixels: number): number {
  return OPTIMIZER_WIDTHS.find((width) => width >= screenPixels) ?? OPTIMIZER_WIDTHS.at(-1)!;
}
