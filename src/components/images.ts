import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export type ImageInput =
  | string
  | ImageMetadata
  | { default: ImageMetadata }
  | Promise<{ default: ImageMetadata }>;

export interface ResolvedImage {
  src: string;
  fullSrc: string;
  width?: number;
  height?: number;
  fallbackAlt: string;
}

const deriveAltFromPath = (path: string): string => {
  const filename = path.split('/').pop() ?? '';
  const withoutQuery = filename.split('?')[0] ?? filename;
  // Strip Vite content hash (e.g., name.Ab12Cd34.png) and file extension
  const base = withoutQuery
    .replace(/\.[a-z0-9]{2,5}$/i, '')
    .replace(/\.[a-z0-9_-]{8}$/i, '');
  const cleaned = base
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 'Screenshot';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
};

const resolveMetadata = async (input: ImageInput): Promise<string | ImageMetadata | null> => {
  if (typeof input === 'string') {
    return input;
  }

  let value: unknown = input;
  if (value && typeof value === 'object' && 'then' in value) {
    value = await (value as Promise<unknown>);
  }
  if (value && typeof value === 'object' && 'default' in value) {
    value = (value as { default: unknown }).default;
  }
  if (value && typeof value === 'object' && 'src' in value) {
    const meta = value as ImageMetadata;
    if (meta.src && typeof meta.src === 'object' && 'then' in (meta.src as object)) {
      const inner = await (meta.src as unknown as Promise<{ default: ImageMetadata }>);
      return inner.default;
    }
    return meta;
  }

  return null;
};

export const resolveOptimizedImage = async (
  imgInput: ImageInput,
  maxDisplayWidth = 1200
): Promise<ResolvedImage | null> => {
  const resolved = await resolveMetadata(imgInput);
  if (!resolved) {
    return null;
  }

  if (typeof resolved === 'string') {
    return {
      src: resolved,
      fullSrc: resolved,
      fallbackAlt: deriveAltFromPath(resolved),
    };
  }

  const fallbackAlt = deriveAltFromPath(resolved.src);

  // Skip raster optimization for SVG / GIF
  if (resolved.format === 'svg' || resolved.format === 'gif') {
    return {
      src: resolved.src,
      fullSrc: resolved.src,
      width: resolved.width,
      height: resolved.height,
      fallbackAlt,
    };
  }

  const displayWidth = Math.min(resolved.width, maxDisplayWidth);
  const fullWidth = Math.min(resolved.width, 1920);

  const displayImg = await getImage({
    src: resolved,
    width: displayWidth,
    format: 'webp',
    quality: 82,
  });

  const fullImg =
    fullWidth > displayWidth
      ? await getImage({
          src: resolved,
          width: fullWidth,
          format: 'webp',
          quality: 88,
        })
      : displayImg;

  const computedWidth =
    typeof displayImg.attributes.width === 'number' ? displayImg.attributes.width : displayWidth;
  const computedHeight =
    typeof displayImg.attributes.height === 'number'
      ? displayImg.attributes.height
      : Math.round((resolved.height / resolved.width) * computedWidth);

  return {
    src: displayImg.src,
    fullSrc: fullImg.src,
    width: computedWidth,
    height: computedHeight,
    fallbackAlt,
  };
};

export default resolveOptimizedImage;
