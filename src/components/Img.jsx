import manifest from '../image-manifest.json';

/**
 * <Img name="service-solar" alt="…" /> — looks the file up in the manifest that
 * `npm run images` generates, so every image carries its real width/height
 * (the browser reserves the space up front: no layout shift).
 * Lazy by default; pass priority for above-the-fold images (logo, hero).
 */
export default function Img({ name, alt, priority = false, className = '', ...rest }) {
  const img = manifest[name];
  if (!img) {
    if (import.meta.env.DEV) console.warn(`Img: "${name}" missing — run npm run images`);
    return null;
  }
  return (
    <img
      src={img.src}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      className={className}
      {...rest}
    />
  );
}
