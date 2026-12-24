export type VaultCategory =
  | 'Career'
  | 'Project'
  | 'Trading'
  | 'Business'
  | 'Personal Knowledge';

export interface VaultAttachmentMeta {
  name: string;
  type: string;
  sizeBytes: number;
  addedAt: string;
}

export interface VaultRecord {
  id: string;
  category: VaultCategory;
  title: string;
  body: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  attachment?: VaultAttachmentMeta;
}

export interface VaultAuditEntry {
  id: string;
  action:
    | 'vault_created'
    | 'vault_unlocked'
    | 'vault_locked'
    | 'record_added'
    | 'record_deleted'
    | 'backup_exported';
  detail: string;
  timestamp: string;
}

export interface VaultData {
  version: 1;
  records: VaultRecord[];
  auditLog: VaultAuditEntry[];
}

export interface EncryptedVaultEnvelope {
  version: 1;
  algorithm: 'AES-GCM-256';
  kdf: 'PBKDF2-SHA256';
  iterations: number;
  salt: string;
  iv: string;
  ciphertext: string;
  updatedAt: string;
}

const VAULT_STORAGE_KEY = 'eswar_encrypted_vault_v1';
const PBKDF2_ITERATIONS = 250_000;
const MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_ATTACHMENT_TYPES = new Set([
  'application/pdf',
  'text/plain',
  'text/markdown',
  'application/json',
  'image/png',
  'image/jpeg',
  'image/webp'
]);

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    encoder.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export function isWebCryptoAvailable(): boolean {
  return typeof window !== 'undefined' && Boolean(window.crypto?.subtle);
}

export function hasEncryptedVault(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.localStorage.getItem(VAULT_STORAGE_KEY));
}

export function getRawEncryptedEnvelope(): EncryptedVaultEnvelope | null {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(VAULT_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as EncryptedVaultEnvelope;
    if (
      parsed &&
      parsed.version === 1 &&
      typeof parsed.salt === 'string' &&
      typeof parsed.iv === 'string' &&
      typeof parsed.ciphertext === 'string'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function encryptVaultPayload(
  passphrase: string,
  data: VaultData
): Promise<EncryptedVaultEnvelope> {
  if (!isWebCryptoAvailable()) {
    throw new Error('Web Crypto API is unavailable in this browser.');
  }
  if (passphrase.length < 8) {
    throw new Error('Use a passphrase with at least 8 characters.');
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const encoded = new TextEncoder().encode(JSON.stringify(data));
  const encryptedBuffer = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    encoded
  );

  const envelope: EncryptedVaultEnvelope = {
    version: 1,
    algorithm: 'AES-GCM-256',
    kdf: 'PBKDF2-SHA256',
    iterations: PBKDF2_ITERATIONS,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(encryptedBuffer)),
    updatedAt: new Date().toISOString()
  };

  window.localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(envelope));
  return envelope;
}

export async function decryptVaultPayload(passphrase: string): Promise<VaultData> {
  if (!isWebCryptoAvailable()) {
    throw new Error('Web Crypto API is unavailable in this browser.');
  }
  const envelope = getRawEncryptedEnvelope();
  if (!envelope) {
    throw new Error('No encrypted vault exists on this browser yet.');
  }

  const salt = base64ToBytes(envelope.salt);
  const iv = base64ToBytes(envelope.iv);
  const ciphertext = base64ToBytes(envelope.ciphertext);
  const key = await deriveAesKey(passphrase, salt);

  try {
    const decryptedBuffer = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv as BufferSource },
      key,
      ciphertext as BufferSource
    );
    const decoded = new TextDecoder().decode(decryptedBuffer);
    const parsed = JSON.parse(decoded) as VaultData;
    return {
      version: 1,
      records: Array.isArray(parsed.records) ? parsed.records : [],
      auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog : []
    };
  } catch {
    throw new Error('Incorrect passphrase or corrupted encrypted vault data.');
  }
}

export function wipeEncryptedVault(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(VAULT_STORAGE_KEY);
}

export function validateVaultAttachment(file: File): {
  ok: boolean;
  error?: string;
  meta?: VaultAttachmentMeta;
} {
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return { ok: false, error: 'Attachment exceeds the 2 MB local metadata limit.' };
  }
  const mime = file.type || 'text/plain';
  if (!ALLOWED_ATTACHMENT_TYPES.has(mime)) {
    return {
      ok: false,
      error: 'Unsupported file type. Allowed: PDF, TXT, MD, JSON, PNG, JPG, or WEBP.'
    };
  }
  return {
    ok: true,
    meta: {
      name: file.name.slice(0, 120),
      type: mime,
      sizeBytes: file.size,
      addedAt: new Date().toISOString()
    }
  };
}
