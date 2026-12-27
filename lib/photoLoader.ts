/** Points next/image at the ready-made sizes written by scripts/build-photos.mjs. */
export default function photoLoader({ src, width }: { src: string; width: number }) {
  return src.startsWith('/photos/') ? `${src}-${width}.webp` : src
}
