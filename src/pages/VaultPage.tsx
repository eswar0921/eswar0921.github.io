import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  Download,
  Lock,
  Paperclip,
  Plus,
  Shield,
  Trash2,
  Unlock
} from 'lucide-react';
import EcosystemPageShell from '../components/ui/EcosystemPageShell';
import {
  decryptVaultPayload,
  encryptVaultPayload,
  getRawEncryptedEnvelope,
  hasEncryptedVault,
  isWebCryptoAvailable,
  validateVaultAttachment,
  wipeEncryptedVault,
  type VaultAttachmentMeta,
  type VaultAuditEntry,
  type VaultCategory,
  type VaultData,
  type VaultRecord
} from '../lib/cryptoVault';

const VAULT_CATEGORIES: VaultCategory[] = [
  'Career',
  'Project',
  'Trading',
  'Business',
  'Personal Knowledge'
];

export default function VaultPage() {
  const [vaultExists, setVaultExists] = useState<boolean>(() => hasEncryptedVault());
  const [unlocked, setUnlocked] = useState(false);
  const [sessionPassphrase, setSessionPassphrase] = useState('');
  const [passInput, setPassInput] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [statusError, setStatusError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [vaultData, setVaultData] = useState<VaultData>({ version: 1, records: [], auditLog: [] });
  const [activeCategory, setActiveCategory] = useState<'All' | VaultCategory>('All');
  const [confirmWipe, setConfirmWipe] = useState(false);

  // Draft record fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VaultCategory>('Career');
  const [body, setBody] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [attachment, setAttachment] = useState<VaultAttachmentMeta | undefined>(undefined);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Personal Data Vault (Private) — ESWAR';

    // Ensure private route is marked noindex dynamically while open
    let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const prevContent = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (meta) {
        if (prevContent) meta.setAttribute('content', prevContent);
        else meta.remove();
      }
    };
  }, []);

  const appendAudit = (
    data: VaultData,
    action: VaultAuditEntry['action'],
    detail: string
  ): VaultData => ({
    ...data,
    auditLog: [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        action,
        detail,
        timestamp: new Date().toISOString()
      },
      ...data.auditLog.slice(0, 49)
    ]
  });

  const handleCreateVault = async (e: FormEvent) => {
    e.preventDefault();
    setStatusError('');
    setStatusMessage('');
    if (passInput.length < 8) {
      setStatusError('Choose a passphrase of at least 8 characters.');
      return;
    }
    if (passInput !== confirmPass) {
      setStatusError('Passphrases do not match.');
      return;
    }
    setBusy(true);
    try {
      const initial = appendAudit(
        { version: 1, records: [], auditLog: [] },
        'vault_created',
        'Initialized local AES-GCM-256 vault'
      );
      await encryptVaultPayload(passInput, initial);
      setVaultData(initial);
      setSessionPassphrase(passInput);
      setPassInput('');
      setConfirmPass('');
      setVaultExists(true);
      setUnlocked(true);
      setStatusMessage('Encrypted vault created and unlocked for this browser session.');
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Unable to create encrypted vault.');
    } finally {
      setBusy(false);
    }
  };

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setStatusError('');
    setStatusMessage('');
    setBusy(true);
    try {
      const decrypted = await decryptVaultPayload(passInput);
      const updated = appendAudit(decrypted, 'vault_unlocked', 'Vault decrypted in memory');
      await encryptVaultPayload(passInput, updated);
      setVaultData(updated);
      setSessionPassphrase(passInput);
      setPassInput('');
      setUnlocked(true);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Could not unlock vault.');
    } finally {
      setBusy(false);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setSessionPassphrase('');
    setVaultData({ version: 1, records: [], auditLog: [] });
    setStatusMessage('Vault locked and plaintext cleared from session memory.');
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    setStatusError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const validation = validateVaultAttachment(file);
    if (!validation.ok) {
      setStatusError(validation.error || 'Attachment rejected.');
      e.target.value = '';
      return;
    }
    setAttachment(validation.meta);
  };

  const handleAddRecord = async (e: FormEvent) => {
    e.preventDefault();
    if (!sessionPassphrase) return;
    setStatusError('');
    setStatusMessage('');
    if (!title.trim() || !body.trim()) {
      setStatusError('Both title and note content are required.');
      return;
    }
    setBusy(true);
    try {
      const now = new Date().toISOString();
      const record: VaultRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        category,
        title: title.trim(),
        body: body.trim(),
        tags: tagsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 8),
        createdAt: now,
        updatedAt: now,
        attachment
      };
      const next = appendAudit(
        { ...vaultData, records: [record, ...vaultData.records] },
        'record_added',
        `Added ${category} record: ${record.title}`
      );
      await encryptVaultPayload(sessionPassphrase, next);
      setVaultData(next);
      setTitle('');
      setBody('');
      setTagsText('');
      setAttachment(undefined);
      setStatusMessage('Record encrypted and saved locally.');
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Unable to save encrypted record.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (!sessionPassphrase) return;
    setBusy(true);
    try {
      const target = vaultData.records.find((r) => r.id === id);
      const next = appendAudit(
        { ...vaultData, records: vaultData.records.filter((r) => r.id !== id) },
        'record_deleted',
        `Deleted record: ${target?.title || id}`
      );
      await encryptVaultPayload(sessionPassphrase, next);
      setVaultData(next);
    } finally {
      setBusy(false);
    }
  };

  const handleExportEncrypted = async () => {
    const envelope = getRawEncryptedEnvelope();
    if (!envelope) return;
    const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `eswar-encrypted-vault-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (sessionPassphrase) {
      const next = appendAudit(vaultData, 'backup_exported', 'Exported encrypted JSON envelope');
      await encryptVaultPayload(sessionPassphrase, next);
      setVaultData(next);
    }
  };

  const handleWipe = () => {
    wipeEncryptedVault();
    setVaultExists(false);
    setUnlocked(false);
    setSessionPassphrase('');
    setVaultData({ version: 1, records: [], auditLog: [] });
    setConfirmWipe(false);
    setStatusMessage('Local encrypted vault permanently wiped from this browser.');
  };

  const filteredRecords =
    activeCategory === 'All'
      ? vaultData.records
      : vaultData.records.filter((r) => r.category === activeCategory);

  const cryptoReady = isWebCryptoAvailable();

  return (
    <EcosystemPageShell
      kicker="Private Workspace · Single Browser Encrypted"
      title="Personal Data Vault."
      description="Client-side AES-GCM-256 encrypted storage derived via PBKDF2-SHA256 (250,000 iterations). Vault contents are strictly excluded from public routes, sitemap.xml, analytics, and ASK ESWAR."
      aside={
        unlocked ? (
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F3F1] hover:bg-[#F3F3F1] hover:text-[#08090A] transition-colors cursor-pointer"
          >
            <Lock size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Lock Vault</span>
          </button>
        ) : undefined
      }
    >
      {/* Safety notice */}
      <div className="mt-8 border border-white/15 bg-[#101113] p-5 flex items-start gap-3 text-xs text-[#A4A6AA] leading-relaxed">
        <AlertTriangle size={16} strokeWidth={1.5} className="text-[#F3F3F1] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-[#F3F3F1] font-medium">
            Local-only encrypted storage — do not store passwords, banking keys, or exchange API
            secrets.
          </p>
          <p>
            Cloud database setup was previously declined, so encrypted envelopes remain solely in
            this browser&rsquo;s storage. Always export encrypted backups regularly. Forgetting
            your passphrase makes encrypted data permanently unrecoverable.
          </p>
        </div>
      </div>

      {!cryptoReady && (
        <p className="mt-6 text-sm text-[#F3F3F1] border border-white/20 p-4">
          Your browser does not expose the Web Crypto API (`window.crypto.subtle`), so encryption
          is unavailable in this environment.
        </p>
      )}

      {statusError && (
        <p role="alert" className="mt-6 border border-white/30 bg-[#151618] px-4 py-3 text-xs text-[#F3F3F1]">
          {statusError}
        </p>
      )}

      {statusMessage && (
        <p role="status" className="mt-6 border border-white/15 bg-[#101113] px-4 py-3 text-xs text-[#A4A6AA]">
          {statusMessage}
        </p>
      )}

      {!unlocked ? (
        <section className="mt-10 max-w-lg border border-white/12 bg-[#101113] p-8 space-y-6">
          <div className="flex items-center gap-2.5 text-[#F3F3F1]">
            <Shield size={18} strokeWidth={1.5} aria-hidden="true" />
            <h2 className="text-lg font-medium">
              {vaultExists ? 'Unlock Encrypted Vault' : 'Initialize Encrypted Vault'}
            </h2>
          </div>

          <form
            onSubmit={vaultExists ? handleUnlock : handleCreateVault}
            className="space-y-4"
            autoComplete="off"
          >
            <div>
              <label htmlFor="vault-pass" className="block text-xs font-mono text-[#74777C] mb-2">
                Passphrase {vaultExists ? '' : '(minimum 8 characters)'}
              </label>
              <input
                id="vault-pass"
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                required
                minLength={8}
                className="w-full bg-[#151618] border border-white/15 px-4 py-2.5 text-sm text-[#F3F3F1] focus:border-white/45 focus:outline-none"
              />
            </div>

            {!vaultExists && (
              <div>
                <label
                  htmlFor="vault-pass-confirm"
                  className="block text-xs font-mono text-[#74777C] mb-2"
                >
                  Confirm Passphrase
                </label>
                <input
                  id="vault-pass-confirm"
                  type="password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                  minLength={8}
                  className="w-full bg-[#151618] border border-white/15 px-4 py-2.5 text-sm text-[#F3F3F1] focus:border-white/45 focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={busy || !cryptoReady}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F3F3F1] text-[#08090A] font-mono text-xs uppercase tracking-[0.16em] hover:bg-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Unlock size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>
                {busy ? 'Deriving key...' : vaultExists ? 'Decrypt & Unlock' : 'Create Vault'}
              </span>
            </button>
          </form>

          {vaultExists && (
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={handleExportEncrypted}
                className="inline-flex items-center gap-1.5 text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer"
              >
                <Download size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Export encrypted backup</span>
              </button>

              {!confirmWipe ? (
                <button
                  type="button"
                  onClick={() => setConfirmWipe(true)}
                  className="text-[#74777C] hover:text-[#F3F3F1] cursor-pointer"
                >
                  Wipe vault
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleWipe}
                    className="px-2.5 py-1 bg-[#F3F3F1] text-[#08090A] font-mono text-[11px] cursor-pointer"
                  >
                    Confirm Wipe
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmWipe(false)}
                    className="text-[#74777C] hover:text-[#F3F3F1] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Add record */}
          <form
            onSubmit={handleAddRecord}
            className="lg:col-span-5 border border-white/12 bg-[#101113] p-6 space-y-4 h-fit"
          >
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A4A6AA] flex items-center gap-2">
              <Plus size={14} strokeWidth={1.5} aria-hidden="true" />
              New Encrypted Record
            </h2>

            <div>
              <label htmlFor="vault-category" className="block text-xs text-[#74777C] mb-1.5">
                Category
              </label>
              <select
                id="vault-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as VaultCategory)}
                className="w-full bg-[#151618] border border-white/15 px-3 py-2 text-sm text-[#F3F3F1]"
              >
                {VAULT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#151618]">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="vault-title" className="block text-xs text-[#74777C] mb-1.5">
                Title
              </label>
              <input
                id="vault-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Private document or note title"
                className="w-full bg-[#151618] border border-white/15 px-3 py-2 text-sm text-[#F3F3F1] focus:border-white/40 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="vault-body" className="block text-xs text-[#74777C] mb-1.5">
                Encrypted Content
              </label>
              <textarea
                id="vault-body"
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Keep private career drafts, notes, checklists, or reflections..."
                className="w-full bg-[#151618] border border-white/15 px-3 py-2 text-sm text-[#F3F3F1] focus:border-white/40 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="vault-tags" className="block text-xs text-[#74777C] mb-1.5">
                Tags (comma-separated)
              </label>
              <input
                id="vault-tags"
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="interview, research, Q1"
                className="w-full bg-[#151618] border border-white/15 px-3 py-2 text-sm text-[#F3F3F1] focus:border-white/40 focus:outline-none"
              />
            </div>

            <div className="pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer">
                <Paperclip size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Attach file metadata (max 2 MB)</span>
                <input
                  type="file"
                  accept=".pdf,.txt,.md,.json,.png,.jpg,.jpeg,.webp"
                  onChange={handleFileSelect}
                  className="sr-only"
                />
              </label>
              {attachment && (
                <p className="mt-1.5 font-mono text-[11px] text-[#74777C]">
                  {attachment.name} · {Math.round(attachment.sizeBytes / 1024)} KB ({attachment.type})
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full px-4 py-2.5 bg-[#F3F3F1] text-[#08090A] font-mono text-xs uppercase tracking-[0.14em] hover:bg-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              {busy ? 'Encrypting...' : 'Save Encrypted Record'}
            </button>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handleExportEncrypted}
                className="inline-flex items-center gap-1.5 text-[#A4A6AA] hover:text-[#F3F3F1] cursor-pointer"
              >
                <Download size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Export Backup</span>
              </button>
              {!confirmWipe ? (
                <button
                  type="button"
                  onClick={() => setConfirmWipe(true)}
                  className="text-[#74777C] hover:text-[#F3F3F1] cursor-pointer"
                >
                  Wipe Local Vault
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleWipe}
                    className="px-2.5 py-1 bg-[#F3F3F1] text-[#08090A] font-mono text-[11px] cursor-pointer"
                  >
                    Confirm Wipe
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmWipe(false)}
                    className="text-[#74777C] hover:text-[#F3F3F1] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </form>

          {/* Records & Audit Log */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
              {(['All', ...VAULT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] border cursor-pointer transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#F3F3F1] text-[#08090A] border-[#F3F3F1]'
                      : 'border-white/12 text-[#A4A6AA] hover:border-white/35'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredRecords.length === 0 ? (
              <p className="text-sm text-[#74777C] py-8 border border-white/10 bg-[#0C0D0F] px-6">
                No encrypted records in this category yet.
              </p>
            ) : (
              <div className="space-y-4">
                {filteredRecords.map((rec) => (
                  <article key={rec.id} className="border border-white/10 bg-[#101113] p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#74777C]">
                          {rec.category} · {new Date(rec.updatedAt).toLocaleDateString()}
                        </p>
                        <h3 className="text-base font-medium text-[#F3F3F1] mt-1">{rec.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteRecord(rec.id)}
                        aria-label={`Delete ${rec.title}`}
                        className="text-[#74777C] hover:text-[#F3F3F1] p-1 cursor-pointer"
                      >
                        <Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-sm text-[#A4A6AA] whitespace-pre-wrap leading-relaxed">
                      {rec.body}
                    </p>
                    {rec.attachment && (
                      <p className="font-mono text-[11px] text-[#74777C] flex items-center gap-1.5">
                        <Paperclip size={11} strokeWidth={1.5} aria-hidden="true" />
                        {rec.attachment.name} ({Math.round(rec.attachment.sizeBytes / 1024)} KB)
                      </p>
                    )}
                    {rec.tags.length > 0 && (
                      <p className="font-mono text-[11px] text-[#74777C]">
                        #{rec.tags.join('  #')}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Local Audit Log */}
            <div className="border-t border-white/10 pt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#74777C] mb-4">
                Local Security Audit Log
              </h3>
              <ul className="divide-y divide-white/[0.06] text-xs font-mono text-[#A4A6AA]">
                {vaultData.auditLog.slice(0, 12).map((entry) => (
                  <li key={entry.id} className="py-2 flex items-baseline justify-between gap-4">
                    <span className="truncate">{entry.detail}</span>
                    <span className="text-[#74777C] shrink-0">
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </EcosystemPageShell>
  );
}
