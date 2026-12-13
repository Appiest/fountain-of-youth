import { asset } from "@/lib/asset";

const decodedImages: HTMLImageElement[] = [];
const videoBlobUrls = new Map<string, string>();

export function preloadImage(path: string) {
  const image = new Image();
  image.src = asset(path);
  void image.decode().catch(() => undefined);
  decodedImages.push(image);
}

export async function preloadVideo(path: string) {
  if (videoBlobUrls.has(path)) return;
  try {
    const response = await fetch(asset(path));
    videoBlobUrls.set(path, URL.createObjectURL(await response.blob()));
  } catch {
    return;
  }
}

export function videoSource(path: string) {
  return videoBlobUrls.get(path) ?? asset(path);
}
