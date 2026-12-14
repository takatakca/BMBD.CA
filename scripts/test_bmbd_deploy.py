"""Offline regression tests for the actual BMBD workflow. Run python3 scripts/test_bmbd_deploy.py."""
import base64
import json
import re
import os
from pathlib import Path
import subprocess
import tempfile
from html import escape
import textwrap
import unittest

from bmbd_menu_verifier import menu_matches

ROOT = Path(__file__).resolve().parents[1]
WORKFLOW = (ROOT / ".github/workflows/deploy-bmbd-coolify.yml").read_text(encoding="utf-8")


def step(name):
    section = WORKFLOW.split("      - name: " + name, 1)[1].split("\n      - name: ", 1)[0]
    return textwrap.dedent(section.split("        run: |\n", 1)[1])


class CoolifySync(unittest.TestCase):
    def test_exact_source_and_safe_create(self):
        # Keep all shell responses local. Only the explicit missing-key response permits a POST.
        mock = r"""
curl() {
  local method output
  while (( $# > 1 )); do
    case "$1" in
      --request) method="$2"; shift 2;;
      --output) output="$2"; shift 2;;
      *) shift;;
    esac
  done
  printf '%s\n' "$method" >> "$RUNNER_TEMP/methods"
  if [[ "$1" != */envs ]]; then printf '200'; return; fi
  if [[ "$method" == POST ]]; then printf '201'; return; fi
  printf '%s' "$REPLY_BODY" > "$output"
  printf '%s' "$REPLY_CODE"
}
"""
        script = mock + step("Synchronize BMBD inline Dockerfile")
        missing = '{"message":"Environment variable not found."}'
        cases = [
            (201, "{}", True, False),
            (404, missing, True, True),
            (404, '{"message":"Application not found."}', False, False),
            (404, "malformed", False, False),
            (403, missing, False, False),
            (500, missing, False, False),
        ]
        sha = "1" * 40
        for code, body, success, create in cases:
            with self.subTest(code=code, body=body), tempfile.TemporaryDirectory() as tmp:
                result = subprocess.run(
                    ["bash", "-c", script], cwd=ROOT, capture_output=True, text=True,
                    env={"PATH": os.environ["PATH"], "RUNNER_TEMP": tmp, "BMBD_TOKEN": "offline",
                         "VERIFIED_SHA": sha, "REPLY_CODE": str(code), "REPLY_BODY": body},
                )
                self.assertEqual(result.returncode == 0, success, result.stderr)
                requests = (Path(tmp) / "methods").read_text().splitlines()
                self.assertEqual(requests, ["PATCH", "PATCH"] + (["POST"] if create else []))
                app = json.loads((Path(tmp) / "bmbd-app-patch.json").read_bytes())
                self.assertEqual(app["git_commit_sha"], sha)
                self.assertEqual(base64.b64decode(app["dockerfile"], validate=True),
                                 (ROOT / "Dockerfile").read_bytes())
                env = json.loads((Path(tmp) / "bmbd-source-env.json").read_bytes())
                self.assertEqual((env["key"], env["value"]), ("SOURCE_COMMIT", sha))


class PublicProofFallback(unittest.TestCase):
    def test_public_proof_runs_even_when_deploy_is_blocked(self):
        marker = "      - name: Prove exact LIVE SHA, BMBD pages, assets and Clover inventory"
        section = WORKFLOW.split(marker, 1)[1].split("\n      - name: ", 1)[0]
        self.assertIn("if: ${{ always() && steps.source_scope.outputs.deploy_required == 'true' }}", section)
        self.assertIn("DEPLOYMENT_UUID: ${{ steps.queue.outputs.deployment_uuid }}", section)
        proof = step("Prove exact LIVE SHA")
        self.assertIn('attempts = 60 if os.environ.get("DEPLOYMENT_UUID") else 1', proof)
        self.assertIn("/api/mobile/v1/catalog", proof)
        self.assertIn("/terms", proof)
        self.assertIn("Apex and www LIVE Clover inventories are not identical.", proof)
        self.assertIn('checkout.get("onlineOrdering") is not True', proof)
        self.assertIn('checkout.get("card") is not True', proof)


class DeploymentScope(unittest.TestCase):
    def test_docs_only_commit_skips_production_actions(self):
        script = step("Decide whether source changes require a production deployment")
        mock_git = r"""
git() {
  if [[ "$1" == "rev-parse" ]]; then
    printf '%s\n' "parent-sha"
  elif [[ "$1" == "diff" ]]; then
    printf '%s\n' "$MOCK_CHANGED_FILES"
  else
    return 1
  fi
}
"""
        cases = [
            ("BLOCKERS.md\nNOTES.md\nSTATUS.md", "false"),
            ("README.md\n.github/workflows/deploy-bmbd-coolify.yml\nscripts/test_bmbd_deploy.py\nscripts/bmbd-menu-proof.ts\nscripts/bmbd_menu_verifier.py", "false"),
            ("README.md\nsrc/routes/index.tsx", "true"),
            ("src/content/terms.md", "true"),
            ("docs/guide.md", "true"),
            ("Dockerfile", "true"),
            ("public/brand/bmbd-logo.png", "true"),
        ]
        for changed, expected in cases:
            with self.subTest(changed=changed), tempfile.TemporaryDirectory() as tmp:
                output = Path(tmp) / "github-output"
                result = subprocess.run(
                    ["bash", "-c", mock_git + script],
                    capture_output=True,
                    text=True,
                    env={
                        "PATH": os.environ["PATH"],
                        "VERIFIED_SHA": "2" * 40,
                        "EVENT_NAME": "workflow_run",
                        "GITHUB_OUTPUT": str(output),
                        "MOCK_CHANGED_FILES": changed,
                    },
                )
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertIn(f"deploy_required={expected}", output.read_text())

    def test_all_production_steps_require_application_changes(self):
        for name in (
            "Check Coolify deployment credential",
            "Synchronize BMBD inline Dockerfile and exact source revision",
            "Queue forced BMBD deployment",
            "Observe Coolify deployment when token has read permission",
        ):
            section = WORKFLOW.split("      - name: " + name, 1)[1].split("\\n      - name: ", 1)[0]
            self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", section)
        proof = WORKFLOW.split(
            "      - name: Prove exact LIVE SHA, BMBD pages, assets and Clover inventory", 1
        )[1].split("\\n      - name: ", 1)[0]
        self.assertIn("always()", proof)
        self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", proof)


class ManualRecoveryRelease(unittest.TestCase):

    def test_production_deployment_is_manual_only_and_has_no_automatic_workflow_run(self):
        self.assertIn("workflow_dispatch:", WORKFLOW)
        self.assertNotIn("workflow_run:", WORKFLOW)
        self.assertIn("github.event_name == 'workflow_dispatch'", WORKFLOW)
        self.assertIn("inputs.coolify_preflight == 'COOLIFY APP, DATABASE, BACKUP, RESTORE AND ROLLBACK VERIFIED'", WORKFLOW)
        self.assertIn("inputs.legal_preflight == 'LEGAL TERMS FR/EN, LOI 25 DELEGATION AND EFVP APPROVED'", WORKFLOW)
        self.assertIn("inputs.release_confirmation == 'DEPLOY BMBD TO PRODUCTION'", WORKFLOW)

    def test_exact_main_sha_is_rechecked_before_coolify_mutation_and_queue(self):
        mutation = step("Reconfirm exact main SHA before Coolify mutation")
        queue = step("Reconfirm exact main SHA before queueing Coolify deployment")
        for section in (mutation, queue):
            self.assertIn("/branches/main", section)
            self.assertIn("VERIFIED_SHA", section)
            self.assertIn("refusing", section)
        self.assertLess(
            WORKFLOW.index("Reconfirm exact main SHA before Coolify mutation"),
            WORKFLOW.index("Synchronize BMBD inline Dockerfile and exact source revision"),
        )
        self.assertLess(
            WORKFLOW.index("Reconfirm exact main SHA before queueing Coolify deployment"),
            WORKFLOW.index("Queue forced BMBD deployment"),
        )

    def test_rechecks_fail_closed_on_sha_drift_and_github_errors(self):
        # Execute the actual two workflow guard scripts with a local curl mock.
        # Neither GitHub nor Coolify is contacted by this regression test.
        mock = r"""
curl() {
  case "$*" in
    *"/branches/main"*) ;;
    *) return 97 ;;
  esac
  case "$MOCK_MODE" in
    match) printf '{"commit":{"sha":"%s"}}' "$VERIFIED_SHA" ;;
    drift) printf '{"commit":{"sha":"%s"}}' "$OTHER_SHA" ;;
    bad_json) printf 'not-json' ;;
    missing_sha) printf '{"commit":{}}' ;;
    network_failure) return 22 ;;
    *) return 99 ;;
  esac
}
"""
        stages = (
            ("Reconfirm exact main SHA before Coolify mutation", "refusing the first Coolify mutation"),
            ("Reconfirm exact main SHA before queueing Coolify deployment", "refusing to queue a stale deployment"),
        )
        modes = ("match", "drift", "bad_json", "missing_sha", "network_failure")
        for name, drift_message in stages:
            for mode in modes:
                with self.subTest(stage=name, response=mode):
                    result = subprocess.run(
                        ["bash", "-c", mock + step(name)],
                        capture_output=True,
                        text=True,
                        timeout=10,
                        env={
                            "PATH": os.environ["PATH"],
                            "GH_TOKEN": "offline-read-only",
                            "REPO": "takatakca/BMBD.CA",
                            "VERIFIED_SHA": "a" * 40,
                            "OTHER_SHA": "b" * 40,
                            "MOCK_MODE": mode,
                        },
                    )
                    self.assertEqual(result.returncode == 0, mode == "match", result.stderr)
                    if mode == "drift":
                        self.assertIn(drift_message, result.stdout + result.stderr)

    def test_manual_dispatch_requires_exact_sha_preflight_and_typed_release_confirmation(self):
        self.assertIn("workflow_dispatch:", WORKFLOW)
        self.assertIn("release_sha:", WORKFLOW)
        self.assertIn("coolify_preflight:", WORKFLOW)
        self.assertIn("legal_preflight:", WORKFLOW)
        self.assertIn("release_confirmation:", WORKFLOW)
        self.assertIn("github.ref == 'refs/heads/main'", WORKFLOW)
        verify = step("Confirm CI verified the current main commit")
        self.assertIn("COOLIFY APP, DATABASE, BACKUP, RESTORE AND ROLLBACK VERIFIED", verify)
        self.assertIn("LEGAL TERMS FR/EN, LOI 25 DELEGATION AND EFVP APPROVED", verify)
        self.assertIn("DEPLOY BMBD TO PRODUCTION", verify)
        self.assertIn("actions/runs?head_sha=", verify)
        self.assertIn('run.get("conclusion") == "success"', verify)
        self.assertIn('echo "verified_sha=${VERIFIED_SHA}"', verify)

    def test_manual_recovery_release_verifies_main_sha_and_successful_push_ci(self):
        script = step("Confirm CI verified the current main commit")
        mock_curl = r"""
curl() {
  local url='' output='' body=''
  while (( $# )); do
    case "$1" in
      --output) output="$2"; shift 2;;
      http*) url="$1"; shift;;
      *) shift;;
    esac
  done
  case "${url}" in
    */branches/main)
      body="$(printf '{"commit":{"sha":"%s"}}' "${MAIN_SHA}")"
      ;;
    */actions/runs?head_sha=*)
      if [[ "${CI_SUCCESS}" == "true" ]]; then
        body="$(printf '{"workflow_runs":[{"name":"PPPMTL CI","head_sha":"%s","head_branch":"main","event":"push","status":"completed","conclusion":"success"}]}' "${CI_SHA}")"
      else
        body='{"workflow_runs":[]}'
      fi
      ;;
    *) return 1;;
  esac
  if [[ -n "${output}" ]]; then printf '%s' "${body}" > "${output}"; else printf '%s' "${body}"; fi
}
"""
        sha = "a" * 40

        def run_case(main_sha, input_sha, ci_success, confirmation="DEPLOY BMBD TO PRODUCTION", requested_ref="refs/heads/main"):
            with tempfile.TemporaryDirectory() as tmp:
                output = Path(tmp) / "github-output"
                result = subprocess.run(
                    ["bash", "-c", mock_curl + script],
                    capture_output=True,
                    text=True,
                    env={
                        **os.environ,
                        "PATH": os.environ["PATH"],
                        "RUNNER_TEMP": tmp,
                        "GITHUB_OUTPUT": str(output),
                        "GH_TOKEN": "offline-read-only",
                        "EVENT_NAME": "workflow_dispatch",
                        "WORKFLOW_SHA": "",
                        "INPUT_SHA": input_sha,
                        "COOLIFY_PREFLIGHT": "COOLIFY APP, DATABASE, BACKUP, RESTORE AND ROLLBACK VERIFIED",
                        "LEGAL_PREFLIGHT": "LEGAL TERMS FR/EN, LOI 25 DELEGATION AND EFVP APPROVED",
                        "RELEASE_CONFIRMATION": confirmation,
                        "REQUESTED_REF": requested_ref,
                        "REPO": "takatakca/BMBD.CA",
                        "MAIN_SHA": main_sha,
                        "CI_SHA": main_sha,
                        "CI_SUCCESS": "true" if ci_success else "false",
                    },
                )
                return result, output.read_text() if output.exists() else ""

        result, output = run_case(sha, sha, True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn(f"verified_sha={sha}", output)

        result, _ = run_case("b" * 40, sha, True)
        self.assertNotEqual(result.returncode, 0)

        result, _ = run_case(sha, sha, False)
        self.assertNotEqual(result.returncode, 0)

        result, _ = run_case(sha, sha, True, confirmation="yes")
        self.assertNotEqual(result.returncode, 0)

        result, _ = run_case(sha, sha, True, requested_ref="refs/heads/feature")
        self.assertNotEqual(result.returncode, 0)

    def test_manual_recovery_requires_live_clover_mobile_checkout_and_candidate_terms_route_before_coolify(self):
        preflight = step("Require production readiness before manual recovery release")
        for required in (
            "/healthz",
            "/api/public/clover-menu",
            "/api/mobile/v1/catalog",
            'createFileRoute("/terms")',
            'checkout.get("onlineOrdering") is not True',
            'checkout.get("card") is not True',
            "owner-approved FR/EN legal content",
        ):
            self.assertIn(required, preflight)
        self.assertNotIn('get(host, "/terms"', preflight)
        proof = step("Prove exact LIVE SHA")
        self.assertIn('get(f"https://{host}/terms"', proof)
        self.assertLess(
            WORKFLOW.index("Require production readiness before manual recovery release"),
            WORKFLOW.index("Check Coolify deployment credential"),
        )

    def test_manual_dispatch_forces_recovery_deploy_even_when_main_head_is_docs_only(self):
        script = step("Decide whether source changes require a production deployment")
        mock_git = r"""
git() {
  if [[ "$1" == "rev-parse" ]]; then
    printf '%s
' "parent-sha"
  elif [[ "$1" == "diff" ]]; then
    printf '%s
' "$MOCK_CHANGED_FILES"
  else
    return 1
  fi
}
"""
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / "github-output"
            result = subprocess.run(
                ["bash", "-c", mock_git + script],
                capture_output=True,
                text=True,
                env={
                    "PATH": os.environ["PATH"],
                    "VERIFIED_SHA": "a" * 40,
                    "EVENT_NAME": "workflow_dispatch",
                    "GITHUB_OUTPUT": str(output),
                    "MOCK_CHANGED_FILES": "BLOCKERS.md\nNOTES.md\nSTATUS.md",
                },
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn("deploy_required=true", output.read_text())


class MenuProof(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        result = subprocess.run(
            ["bun", "scripts/bmbd-menu-proof.ts"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            env={**os.environ, "VERIFIED_SHA": "1" * 40},
        )
        if result.returncode != 0:
            raise RuntimeError(result.stderr or result.stdout)
        cls.expected = json.loads(result.stdout)

    @staticmethod
    def header(title, count):
        return (
            "<main><section>"
            f"<p>{count}</p><h1>{escape(title)}</h1>"
            "</section></main>"
        )

    def test_manifest_is_derived_from_the_exact_candidate_source(self):
        self.assertEqual(self.expected["sourceCommit"], "1" * 40)
        self.assertEqual(self.expected["brandId"], "bmbd")
        self.assertGreater(self.expected["categoryCount"], 0)
        self.assertEqual(
            self.expected["productCount"],
            self.expected["availableItemCount"] + self.expected["phoneOfferCount"],
        )

    def test_matched_visible_menu_labels_in_all_languages(self):
        for variant in self.expected["variants"]:
            html = self.header(variant["heading"], variant["count"])
            with self.subTest(language=variant["language"]):
                self.assertTrue(menu_matches(html, self.expected))

    def test_rejects_stale_title_and_product_count(self):
        french = next(v for v in self.expected["variants"] if v["language"] == "fr")
        english = next(v for v in self.expected["variants"] if v["language"] == "en")
        stale_count = re.sub(
            r"(\d+)\s+produits$",
            lambda match: f"{int(match.group(1)) - 1} produits",
            french["count"],
        )
        self.assertNotEqual(stale_count, french["count"])
        self.assertFalse(
            menu_matches(self.header("Le menu BMBD complet", french["count"]), self.expected)
        )
        self.assertFalse(
            menu_matches(self.header(french["heading"], stale_count), self.expected)
        )
        self.assertFalse(
            menu_matches(self.header(french["heading"], english["count"]), self.expected)
        )

    def test_rejects_mixed_language_duplicate_and_split_sections(self):
        french = next(v for v in self.expected["variants"] if v["language"] == "fr")
        english = next(v for v in self.expected["variants"] if v["language"] == "en")
        self.assertFalse(
            menu_matches(self.header(french["heading"], english["count"]), self.expected)
        )

        duplicate_count = (
            "<main><section>"
            f"<p>{french['count']}</p><p>{french['count']}</p>"
            f"<h1>{escape(french['heading'])}</h1>"
            "</section></main>"
        )
        duplicate_heading = (
            "<main><section>"
            f"<p>{french['count']}</p>"
            f"<h1>{escape(french['heading'])}</h1><h1>{escape(french['heading'])}</h1>"
            "</section></main>"
        )
        split_sections = (
            "<main>"
            f"<section><h1>{escape(french['heading'])}</h1></section>"
            f"<section><p>{french['count']}</p></section>"
            "</main>"
        )
        for html in (duplicate_count, duplicate_heading, split_sections):
            with self.subTest(html=html):
                self.assertFalse(menu_matches(html, self.expected))

    def test_rejects_hidden_script_comment_and_non_main_markup(self):
        french = next(v for v in self.expected["variants"] if v["language"] == "fr")
        valid = self.header(french["heading"], french["count"])
        hidden_variants = [
            valid.replace("<section>", '<section hidden>'),
            valid.replace("<section>", '<section class="hidden">'),
            valid.replace("<section>", '<section style="display:none">'),
            valid.replace("<section>", '<section style="visibility: hidden">'),
            valid.replace(f"<p>{french['count']}</p>", f'<p aria-hidden="true">{french["count"]}</p>'),
            valid.replace("<p>", '<p class="sr-only">'),
            valid.replace("<p>", '<p style="display: none !important">'),
            "<!--" + valid + "-->",
            "<script>" + valid + "</script>",
            valid.replace("<main>", "<div>").replace("</main>", "</div>"),
        ]
        for html in hidden_variants:
            with self.subTest(html=html):
                self.assertFalse(menu_matches(html, self.expected))

    def test_workflow_uses_source_derived_menu_check_and_preserves_clover_guard(self):
        self.assertIn("menu_matches(menu, menu_proof)", WORKFLOW)
        self.assertNotIn("menu_labels = (", WORKFLOW)
        self.assertNotIn("195 {products}", WORKFLOW)
        self.assertIn("expected_live_count = len(comparable_snapshot_items)", WORKFLOW)
        self.assertIn("if len(live_items) != expected_live_count:", WORKFLOW)
        self.assertNotIn("if len(live_items) != 195:", WORKFLOW)
        for name in (
            "Set up Bun for source-derived BMBD menu proof",
            "Install pinned dependencies for source-derived BMBD menu proof",
            "Derive BMBD menu proof from the verified source SHA",
        ):
            section = WORKFLOW.split("      - name: " + name, 1)[1].split("\n      - name: ", 1)[0]
            self.assertIn("if: ${{ steps.source_scope.outputs.deploy_required == 'true' }}", section)


DOCKERFILE = (ROOT / "Dockerfile").read_text(encoding="utf-8")


class DockerfileSourcePinning(unittest.TestCase):
    def test_requested_source_commit_is_fetched_and_verified(self):
        # The Coolify workflow supplies the full CI-verified main SHA as SOURCE_COMMIT.
        # Fail closed if the inline Dockerfile ever drifts back to an unpinned main clone.
        self.assertIn("ARG SOURCE_COMMIT", DOCKERFILE)
        self.assertIn('ref="${SOURCE_COMMIT:-main}"', DOCKERFILE)
        self.assertIn("grep -Eq", DOCKERFILE)
        self.assertIn("[0-9a-f]{40}", DOCKERFILE)
        self.assertIn('git fetch --depth=1 origin "$ref"', DOCKERFILE)
        self.assertIn("git checkout -q --detach FETCH_HEAD", DOCKERFILE)
        self.assertIn('actual="$(git rev-parse --verify HEAD)"', DOCKERFILE)
        self.assertIn('test "$actual" = "$SOURCE_COMMIT"', DOCKERFILE)
        self.assertIn('RUN SOURCE_COMMIT="$(git rev-parse --verify HEAD)" bun run build', DOCKERFILE)

    def test_coolify_workflow_passes_the_verified_sha_as_build_source(self):
        self.assertIn('"git_commit_sha": os.environ["VERIFIED_SHA"]', WORKFLOW)
        self.assertIn('"key": "SOURCE_COMMIT"', WORKFLOW)
        self.assertIn('"value": os.environ["VERIFIED_SHA"]', WORKFLOW)
        self.assertIn('"disable_build_cache": True', WORKFLOW)

if __name__ == "__main__":
    unittest.main()
