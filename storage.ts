// طبقة التخزين معزولة هنا: للتبديل إلى Cloudflare R2 عدّل هذين الدالتين فقط.
import { getStore } from '@netlify/blobs';

const store = () => getStore('car-images');

export async function uploadCarImage(data: ArrayBuffer, contentType: string, suffix = ''): Promise<{ key: string; url: string }> {
  const ext = contentType.includes('webp') ? 'webp' : contentType.includes('png') ? 'png' : 'jpg';
  const key = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${suffix}.${ext}`;
  await store().set(key, data, { metadata: { contentType } });
  return { key, url: `/api/images/${key}` };
}
export async function deleteCarImage(key: string) { if (key) await store().delete(key); }
export async function readCarImage(key: string) {
  const r = await store().getWithMetadata(key, { type: 'arrayBuffer' });
  return r ? { data: r.data as ArrayBuffer, contentType: String((r.metadata as any)?.contentType || 'image/webp') } : null;
}
