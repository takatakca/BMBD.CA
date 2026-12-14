"""Offline regression tests for the actual BMBD workflow. Run python3 scripts/test_bmbd_deploy.py."""
import base64
import json
import os
from pathlib import Path
import subprocess
import tempfile
import textwrap
import unittest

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
            ("README.md\n.github/workflows/deploy-bmbd-coolify.yml\nscripts/test_bmbd_deploy.py", "false"),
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
            section = WORKFLOW.split("      - name: " + name, 1)[1].split("\\n      - name: ", 1)[0]
            self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", section)
        proof = WORKFLOW.split(
            "      - name: Prove exact LIVE SHA, BMBD pages, assets and Clover inventory", 1
        )[1].split("\\n      - name: ", 1)[0]
        self.assertIn("always()", proof)
        self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", proof)


class MenuProof(unittest.TestCase):
    @staticmethod
    def menu_proof_program():
        proof = step("Prove exact LIVE SHA")
        # Execute the actual source-derived menu predicate without issuing network requests.
        predicate = proof[proof.index("brand_source = "):proof.index("for path in (")]
        return compile(
            "import json\\nimport re\\nfrom pathlib import Path\\n" + predicate,
            "BMBD source-derived menu verifier",
            "exec",
        )

    def assert_menu_valid(self, menu, valid=True, status=200):
        namespace = {"status": status, "menu": menu}
        if valid:
            exec(self.menu_proof_program(), namespace)
        else:
            with self.assertRaises(SystemExit):
                exec(self.menu_proof_program(), namespace)
        return namespace

    def test_expected_menu_is_derived_from_the_checked_out_source(self):
        menu = (
            "<p>17 catégories · 196 produits</p>"
            "<h1>Le menu Bin Molle & Bin Dure complet</h1>"
        )
        namespace = self.assert_menu_valid(menu)
        self.assertEqual(namespace["brand_name"], "Bin Molle & Bin Dure")
        self.assertEqual(namespace["expected_categories"], 17)
        self.assertEqual(namespace["expected_products"], 196)
        self.assertEqual(len(namespace["excluded_ids"]), 3)
        self.assertEqual(len(namespace["phone_offer_ids"]), 3)
        self.assertEqual(
            namespace["expected_products"],
            len(namespace["v3_items"]) - len(namespace["excluded_ids"]),
        )

    def test_french_english_and_spanish_headings_match_the_same_source_count(self):
        cases = [
            (
                "<p>17 catégories · 196 produits</p>"
                "<h1>Le menu Bin Molle & Bin Dure complet</h1>",
                True,
            ),
            (
                "<p>17 categories · 196 products</p>"
                "<h1>The full Bin Molle & Bin Dure menu</h1>",
                True,
            ),
            (
                "<p>17 categorías · 196 productos</p>"
                "<h1>El menú completo de Bin Molle & Bin Dure</h1>",
                True,
            ),
            (
                "<p>17 catégories · 195 produits</p>"
                "<h1>Le menu Bin Molle & Bin Dure complet</h1>",
                False,
            ),
            (
                "<p>17 categories · 196 products</p>"
                "<h1>Le menu Bin Molle & Bin Dure complet</h1>",
                False,
            ),
            (
                "<p>16 catégories · 196 produits</p>"
                "<h1>Le menu Bin Molle & Bin Dure complet</h1>",
                False,
            ),
            (
                "<p>17 catégories · 1196 produits</p>"
                "<h1>Le menu Bin Molle & Bin Dure complet</h1>",
                False,
            ),
            (
                "<p>17 catégories · 196 produits</p>"
                "<h1>Le menu BMBD complet</h1>",
                False,
            ),
            (
                "<p>17 catégories · 196 produits</p>"
                "<h1>Le menu PPP complet</h1>",
                False,
            ),
        ]
        for menu, valid in cases:
            with self.subTest(menu=menu):
                self.assert_menu_valid(menu, valid=valid)

    def test_non_200_menu_is_rejected(self):
        menu = (
            "<p>17 catégories · 196 produits</p>"
            "<h1>Le menu Bin Molle & Bin Dure complet</h1>"
        )
        self.assert_menu_valid(menu, valid=False, status=404)

    def test_clover_inventory_count_remains_independent(self):
        # 196 is the visible online-menu count; 195 remains the separate LIVE Clover feed count.
        self.assertIn("if len(live_items) != 195:", WORKFLOW)
        self.assertIn("195 live Clover items match the snapshot", WORKFLOW)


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
