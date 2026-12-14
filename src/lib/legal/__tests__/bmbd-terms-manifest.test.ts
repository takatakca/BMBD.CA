import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  BMBD_TERMS_MANIFEST,
  isBmbdTermsManifestStructurallyApproved,
  verifyBmbdTermsManifest,
  type BmbdTermsApprovalRole,
  type BmbdTermsManifest,
} from "../bmbd-terms-manifest";

const roles: BmbdTermsApprovalRole[] = [
  "corporateAuthority",
  "merchant",
  "privacyOfficer",
  "legalCounsel",
  "dataInventory",
  "privacyImpactAssessment",
];

function hash(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

// Synthetic fixture strings only; these are not proposed contract clauses.
function approvedFixture(): BmbdTermsManifest {
  const frText = "SYNTHETIC TEST FIXTURE — NOT LEGAL TERMS — fr-CA";
  const enText = "SYNTHETIC TEST FIXTURE — NOT LEGAL TERMS — en-CA";
  const evidence = {
    approved: true,
    approvedAt: "2026-12-14T12:00:00.000Z",
    evidenceReference: "TEST_FIXTURE_ONLY",
  };
  return {
    status: "approved",
    version: "v1.0.0-test",
    effectiveAt: "2026-12-15T00:00:00.000Z",
    content: {
      frCA: { locale: "fr-CA", text: frText, sha256: hash(frText) },
      enCA: { locale: "en-CA", text: enText, sha256: hash(enText) },
    },
    approvals: {
      corporateAuthority: { ...evidence },
      merchant: { ...evidence },
      privacyOfficer: { ...evidence },
      legalCounsel: { ...evidence },
      dataInventory: { ...evidence },
      privacyImpactAssessment: { ...evidence },
    },
  };
}

describe("BMBD versioned FR/EN terms approval gate", () => {
  it("keeps the current project manifest non-publishable", async () => {
    expect(BMBD_TERMS_MANIFEST.status).toBe("pending_approval");
    expect(BMBD_TERMS_MANIFEST.version).toBeNull();
    expect(BMBD_TERMS_MANIFEST.content.frCA).toBeNull();
    expect(BMBD_TERMS_MANIFEST.content.enCA).toBeNull();
    expect(isBmbdTermsManifestStructurallyApproved(BMBD_TERMS_MANIFEST)).toBe(false);
    expect(await verifyBmbdTermsManifest(BMBD_TERMS_MANIFEST)).toBe(false);
  });

  it("accepts only an exact FR/EN hash match with version, effective date and all approval evidence", async () => {
    const manifest = approvedFixture();
    expect(isBmbdTermsManifestStructurallyApproved(manifest)).toBe(true);
    expect(await verifyBmbdTermsManifest(manifest)).toBe(true);
  });

  it("rejects any FR or EN text change after its recorded hash", async () => {
    const manifest = approvedFixture();
    manifest.content.frCA!.text += " changed";
    expect(await verifyBmbdTermsManifest(manifest)).toBe(false);
  });

  it("rejects missing approval evidence even when both content hashes match", async () => {
    const manifest = approvedFixture();
    manifest.approvals.privacyOfficer.approved = false;
    expect(await verifyBmbdTermsManifest(manifest)).toBe(false);
  });

  it("rejects missing version, invalid effective date, or a missing locale", async () => {
    const missingVersion = approvedFixture();
    missingVersion.version = null;
    expect(await verifyBmbdTermsManifest(missingVersion)).toBe(false);

    const invalidDate = approvedFixture();
    invalidDate.effectiveAt = "not-a-date";
    expect(await verifyBmbdTermsManifest(invalidDate)).toBe(false);

    const missingEnglish = approvedFixture();
    missingEnglish.content.enCA = null;
    expect(await verifyBmbdTermsManifest(missingEnglish)).toBe(false);
  });
});
