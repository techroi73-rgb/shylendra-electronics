import { query } from "./db";
import crypto from "crypto";

export type StorageBucket = {
  id: string;
  name: string;
  public: boolean;
  created_at: string;
};

export type StorageFile = {
  id: string;
  bucket_id: string;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  data?: Buffer;
  created_at: string;
  updated_at: string;
};

// Ensure default buckets exist
export async function ensureBucketsExist() {
  await query(`
    INSERT INTO storage_buckets (id, name, public) 
    VALUES ('media', 'Media Uploads Bucket', true)
    ON CONFLICT (id) DO NOTHING;
  `);
  await query(`
    INSERT INTO storage_buckets (id, name, public) 
    VALUES ('resumes', 'Job Resumes Bucket', false)
    ON CONFLICT (id) DO NOTHING;
  `);
}

// Upload file binary buffer into PostgreSQL storage_files table
export async function saveStorageFile(
  bucketId: string,
  originalName: string,
  mimeType: string,
  fileBuffer: Buffer
): Promise<{ id: string; filename: string; url: string; size: number }> {
  await ensureBucketsExist();
  
  const ext = originalName.includes(".") ? originalName.split(".").pop() : "";
  const randomHash = crypto.randomBytes(8).toString("hex");
  const sanitizeName = originalName
    .replace(/[^a-zA-Z0-9.\-_]/g, "_")
    .toLowerCase();
  const filename = `${Date.now()}_${randomHash}_${sanitizeName}`;
  const fileId = `${bucketId}/${filename}`;

  await query(
    `
    INSERT INTO storage_files (id, bucket_id, filename, original_name, mime_type, size, data)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
  `,
    [fileId, bucketId, filename, originalName, mimeType, fileBuffer.length, fileBuffer]
  );

  const url = `/api/storage/files/${bucketId}/${filename}`;
  return { id: fileId, filename, url, size: fileBuffer.length };
}

// Get file content by bucket and filename or fileId
export async function getStorageFile(bucketId: string, filename: string): Promise<StorageFile | null> {
  const fileId = `${bucketId}/${filename}`;
  const res = await query<StorageFile>(
    `SELECT id, bucket_id, filename, original_name, mime_type, size, data, created_at, updated_at FROM storage_files WHERE id = $1 OR (bucket_id = $2 AND filename = $3)`,
    [fileId, bucketId, filename]
  );
  if (res.rows.length === 0) return null;
  return res.rows[0];
}

// Get storage file by ID
export async function getStorageFileById(fileId: string): Promise<StorageFile | null> {
  const res = await query<StorageFile>(
    `SELECT id, bucket_id, filename, original_name, mime_type, size, data, created_at, updated_at FROM storage_files WHERE id = $1`,
    [fileId]
  );
  if (res.rows.length === 0) return null;
  return res.rows[0];
}

// List all files in a bucket
export async function listStorageFiles(bucketId: string = "media"): Promise<Omit<StorageFile, "data">[]> {
  const res = await query<Omit<StorageFile, "data">>(
    `SELECT id, bucket_id, filename, original_name, mime_type, size, created_at, updated_at FROM storage_files WHERE bucket_id = $1 ORDER BY created_at DESC`,
    [bucketId]
  );
  return res.rows;
}

// Delete file from bucket
export async function deleteStorageFile(fileId: string): Promise<boolean> {
  const res = await query(`DELETE FROM storage_files WHERE id = $1`, [fileId]);
  return (res.rowCount ?? 0) > 0;
}
