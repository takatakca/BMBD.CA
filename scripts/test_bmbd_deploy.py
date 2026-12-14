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
    def test_public_proof_covers_po_poulet_domains_and_location_page(self):
        self.assertIn('"popoulet.ca", "www.popoulet.ca"', WORKFLOW)
        self.assertIn('get(f"https://{host}/locations", "text/html")', WORKFLOW)
        self.assertIn('get(f"https://{host}/locations/ndg", "text/html")', WORKFLOW)
        self.assertIn('get(f"https://{host}/locations/saint-leonard", "text/html")', WORKFLOW)
        self.assertIn("r\"<title[^>]*>\\s*po poulet locations\\b\"", WORKFLOW)
        self.assertIn("r\"<title[^>]*>\\s*po poulet\\s*[—-]\\s*saint-léonard\"", WORKFLOW)
        self.assertIn("po poulet ndg", WORKFLOW.lower())
        self.assertIn("5839 rue jean-talon e", WORKFLOW.lower())

    def test_public_proof_runs_even_when_deploy_is_blocked(self):
        marker = "      - name: Prove exact LIVE SHA, BMBD + Po Poulet pages, assets and Clover inventory"
        section = WORKFLOW.split(marker, 1)[1].split("\n      - name: ", 1)[0]
        self.assertIn("if: ${{ always() && steps.source_scope.outputs.deploy_required == 'true' }}", section)
        self.assertIn("DEPLOYMENT_UUID: ${{ steps.queue.outputs.deployment_uuid }}", section)
        proof = step("Prove exact LIVE SHA")
        self.assertIn('attempts = 60 if os.environ.get("DEPLOYMENT_UUID") else 1', proof)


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
            section = WORKFLOW.split("      - name: " + name, 1)[1].split("\n      - name: ", 1)[0]
            self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", section)
        proof = WORKFLOW.split(
            "      - name: Prove exact LIVE SHA, BMBD + Po Poulet pages, assets and Clover inventory", 1
        )[1].split("\n      - name: ", 1)[0]
        self.assertIn("always()", proof)
        self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", proof)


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
