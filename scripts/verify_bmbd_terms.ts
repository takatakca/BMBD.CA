import {
  BMBD_TERMS_MANIFEST,
  verifyBmbdTermsManifest,
} from "../src/lib/legal/bmbd-terms-manifest";

const verified = await verifyBmbdTermsManifest(BMBD_TERMS_MANIFEST);

if (!verified) {
  console.error(
    "BMBD FR/EN terms are not release-ready: approval evidence, version/effective date, or exact SHA-256 content verification is missing or invalid.",
  );
  process.exitCode = 1;
} else {
  console.log(
    JSON.stringify({
      status: "verified",
      version: BMBD_TERMS_MANIFEST.version,
      effectiveAt: BMBD_TERMS_MANIFEST.effectiveAt,
      frSha256: BMBD_TERMS_MANIFEST.content.frCA.sha256,
      enSha256: BMBD_TERMS_MANIFEST.content.enCA.sha256,
      approvalRoles: Object.keys(BMBD_TERMS_MANIFEST.approvals).length,
    }),
  );
}
