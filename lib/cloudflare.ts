export const CF_ACCOUNT = process.env.CF_ACCOUNT || "";
export const CF_IMAGE_PREFIX = (handle: string) => `https://imagedelivery.net/${CF_ACCOUNT}/${handle}/public`;

export function cloudflareImage(handle: string, opts?: { width?: number; quality?: number }) {
  let url = CF_IMAGE_PREFIX(handle);
  const params: string[] = [];
  if (opts?.width) params.push(`width=${opts.width}`);
  if (opts?.quality) params.push(`quality=${opts.quality}`);
  if (params.length) url += `?${params.join("&")}`;
  return url;
}
