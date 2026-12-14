export type BmbdTermsApprovalRole =
  | "corporateAuthority"
  | "merchant"
  | "privacyOfficer"
  | "legalCounsel"
  | "dataInventory"
  | "privacyImpactAssessment";

export interface BmbdTermsApprovalEvidence {
  approved: boolean;
  approvedAt: string | null;
  evidenceReference: string | null;
}

export interface BmbdTermsLocaleDocument {
  locale: "fr-CA" | "en-CA";
  text: string;
  sha256: string;
}

export interface BmbdTermsManifest {
  status: "pending_approval" | "approved";
  version: string | null;
  effectiveAt: string | null;
  content: {
    frCA: BmbdTermsLocaleDocument | null;
    enCA: BmbdTermsLocaleDocument | null;
  };
  approvals: Record<BmbdTermsApprovalRole, BmbdTermsApprovalEvidence>;
}

const approvalRoles: BmbdTermsApprovalRole[] = [
  "corporateAuthority",
  "merchant",
  "privacyOfficer",
  "legalCounsel",
  "dataInventory",
  "privacyImpactAssessment",
];

const pendingEvidence: BmbdTermsApprovalEvidence = {
  approved: false,
  approvedAt: null,
  evidenceReference: null,
};

/**
 * No approved BMBD terms were present in the project records at this checkpoint.
 * Keep this manifest inert until the exact FR/EN text and every approval record
 * are supplied and independently verified. This is not legal copy.
 */
export const BMBD_TERMS_MANIFEST: BmbdTermsManifest = {
  status: "pending_approval",
  version: null,
  effectiveAt: null,
  content: {
    frCA: null,
    enCA: null,
  },
  approvals: {
    corporateAuthority: { ...pendingEvidence },
    merchant: { ...pendingEvidence },
    privacyOfficer: { ...pendingEvidence },
    legalCounsel: { ...pendingEvidence },
    dataInventory: { ...pendingEvidence },
    privacyImpactAssessment: { ...pendingEvidence },
  },
};

function isCanonicalUtcTimestamp(value: string | null): value is string {
  if (!value) return false;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) && new Date(parsed).toISOString() === value;
}

export interface ApprovedBmbdTermsManifest extends BmbdTermsManifest {
  status: "approved";
  version: string;
  effectiveAt: string;
  content: {
    frCA: BmbdTermsLocaleDocument;
    enCA: BmbdTermsLocaleDocument;
  };
}

function isValidApproval(evidence: BmbdTermsApprovalEvidence): boolean {
  return (
    evidence.approved === true &&
    isCanonicalUtcTimestamp(evidence.approvedAt) &&
    typeof evidence.evidenceReference === "string" &&
    evidence.evidenceReference.trim().length > 0
  );
}

function isValidLocaleDocument(
  document: BmbdTermsLocaleDocument | null,
  expectedLocale: "fr-CA" | "en-CA",
): document is BmbdTermsLocaleDocument {
  return Boolean(
    document &&
      document.locale === expectedLocale &&
      typeof document.text === "string" &&
      document.text.trim().length > 0 &&
      /^[a-f0-9]{64}$/.test(document.sha256),
  );
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/**
 * Verifies exact FR/EN bytes, immutable version metadata, and evidence for all
 * required approvals. A true result is necessary but not sufficient for release:
 * legal publication and the order-consent flow still require a separately
 * authorized implementation and production verification.
 */
export function isBmbdTermsManifestStructurallyApproved(
  manifest: BmbdTermsManifest,
): manifest is ApprovedBmbdTermsManifest {
  return (
    manifest.status === "approved" &&
    typeof manifest.version === "string" &&
    /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(manifest.version) &&
    isCanonicalUtcTimestamp(manifest.effectiveAt) &&
    isValidLocaleDocument(manifest.content.frCA, "fr-CA") &&
    isValidLocaleDocument(manifest.content.enCA, "en-CA") &&
    approvalRoles.every((role) => isValidApproval(manifest.approvals[role]))
  );
}

export async function verifyBmbdTermsManifest(
  manifest: BmbdTermsManifest,
): Promise<boolean> {
  if (!isBmbdTermsManifestStructurallyApproved(manifest)) return false;

  try {
    const [frHash, enHash] = await Promise.all([
      sha256Hex(manifest.content.frCA.text),
      sha256Hex(manifest.content.enCA.text),
    ]);
    return (
      frHash === manifest.content.frCA.sha256 &&
      enHash === manifest.content.enCA.sha256
    );
  } catch {
    return false;
  }
}
