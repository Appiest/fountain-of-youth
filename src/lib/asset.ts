const MEDIA_FILE = /\.\w+$/;

/**
 * The address of a page or file of the deck. Files carry the build stamp, so that a browser which kept an earlier version of a picture
 * under the same name fetches the new one after each publish.
 */
export function asset(path: string) {
  const address = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
  const stamp = process.env.NEXT_PUBLIC_BUILD_STAMP;
  return stamp && MEDIA_FILE.test(path) ? `${address}?v=${stamp}` : address;
}
