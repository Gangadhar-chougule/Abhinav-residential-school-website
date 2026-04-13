import { put } from '@vercel/blob';

interface UploadResult {
  url: string;
  pathname: string;
  contentType: string;
  contentDisposition: string;
}

/**
 * Upload a file to Vercel Blob storage
 * @param file - File object from form data
 * @param folder - Subfolder within blob storage (staff, announcements, activities)
 * @returns Upload result with public URL
 */
export async function uploadFile(
  file: File,
  folder: 'staff' | 'announcements' | 'activities'
): Promise<UploadResult> {
  // Generate unique filename
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 8);
  const filename = `${folder}/${timestamp}-${randomId}-${file.name}`;

  const blob = await put(filename, file, {
    access: 'public',
  });

  return {
    url: blob.url,
    pathname: blob.pathname,
    contentType: blob.contentType,
    contentDisposition: blob.contentDisposition,
  };
}

/**
 * Delete a file from Vercel Blob storage
 * @param url - Full URL of the blob to delete
 */
export async function deleteFile(url: string): Promise<void> {
  const { del } = await import('@vercel/blob');
  await del(url);
}

/**
 * Extract blob pathname from full URL
 */
export function getPathnameFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.substring(1); // Remove leading slash
  } catch {
    return url;
  }
}
