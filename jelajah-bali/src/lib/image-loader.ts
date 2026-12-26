/** next/image loader: asks Unsplash's CDN for exactly the width the browser needs, in AVIF or WebP. */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality || 72}`;
}
