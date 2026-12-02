import fs from 'node:fs';
import path from 'node:path';
import type { Payload } from 'payload';

export type MediaCategory =
  | 'desktop'
  | 'about'
  | 'clothes'
  | 'finder'
  | 'projects'
  | 'resume'
  | 'seo'
  | 'icons'
  | 'other';

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
};

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_BY_EXT[ext] || 'application/octet-stream';
}

export interface SeedMediaInput {
  seedKey: string;
  publicPath: string;
  alt: string;
  category: MediaCategory;
  caption?: string;
}

export async function ensureMediaAsset(
  payload: Payload,
  input: SeedMediaInput,
): Promise<number | null> {
  const existing = await payload.find({
    collection: 'media',
    where: {
      seedKey: {
        equals: input.seedKey,
      },
    },
    limit: 1,
    overrideAccess: true,
  });

  if (existing.docs[0]) {
    console.log(`  [skip] Media already exists: ${input.seedKey}`);
    return existing.docs[0].id;
  }

  const normalizedRelPath = input.publicPath.replace(/^\/+/, '');
  const absolutePath = path.resolve(process.cwd(), 'public', normalizedRelPath);

  if (!fs.existsSync(absolutePath)) {
    console.warn(
      `  [warn] File not found on disk (upload later in /admin): public/${normalizedRelPath}`,
    );
    return null;
  }

  const data = fs.readFileSync(absolutePath);
  const name = path.basename(absolutePath);
  const mimetype = getMimeType(absolutePath);

  const created = await payload.create({
    collection: 'media',
    data: {
      alt: input.alt,
      caption: input.caption,
      category: input.category,
      seedKey: input.seedKey,
    },
    file: {
      data,
      mimetype,
      name,
      size: data.length,
    },
    overrideAccess: true,
  });

  console.log(
    `  [upload] ${input.seedKey} (${(data.length / 1024).toFixed(1)} KB) -> id=${created.id}`,
  );
  return created.id;
}
