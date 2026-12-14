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
            ("scripts/bmbd-menu-contract.json", "false"),
            ("scripts/bmbd-menu-contract.json\nsrc/routes/menu.tsx", "true"),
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
    def test_contract_matches_candidate_source(self):
        # Derive from the same pure data functions as /menu, using CI's Bun.
        source = r"""
import { getBrand } from "./src/config/brands";
import { locations } from "./src/data/menu";
import { getPhonePickupOffers } from "./src/data/phone-pickup-offers";
import { menuRepository } from "./src/lib/menu-repository";
import { orderCategories } from "./src/lib/order-discovery";
const locationId = locations[0]?.id ?? null;
const items = menuRepository.getItems(locationId);
const phone = getPhonePickupOffers(locationId);
const categories = orderCategories(locationId);
const ids = [...items, ...phone].map((i) => i.id);
if (new Set(ids).size !== ids.length || phone.some((i) => i.cloverItemId)) {
    throw new Error("Duplicate menu item or non-phone-only promotion.");
}
if (phone.some((i) => !categories.some((c) => c.id === i.categoryId))) {
    throw new Error("Phone-only promotion would not render in a menu rail.");
}
console.log(JSON.stringify({
    brand: getBrand("bmbd").name,
    locationId,
    categories: categories.length,
    availableItems: items.length,
    phoneOnlyOffers: phone.length
}));
"""
        actual = subprocess.run(
            ["bun", "-e", source], cwd=ROOT, capture_output=True, text=True,
            env={"PATH": os.environ["PATH"]},
        )
        self.assertEqual(actual.returncode, 0, actual.stderr)
        expected = json.loads((ROOT / "scripts/bmbd-menu-contract.json").read_text(encoding="utf-8"))
        self.assertEqual(json.loads(actual.stdout), expected)
        print("BMBD_MENU_CONTRACT " + json.dumps(expected, ensure_ascii=False))
        # Detect changes to the route's rendering formula or default location.
        route = (ROOT / "src/routes/menu.tsx").read_text(encoding="utf-8")
        store = (ROOT / "src/context/ppp-store.tsx").read_text(encoding="utf-8")
        for fragment in (
            "const categories = orderCategories(locationId);",
            "const phoneOffers = getPhonePickupOffers(locationId);",
            "menuRepository.getItems(locationId).length + phoneOffers.length",
            "`The full ${brand.name} menu`",
            "`Le menu ${brand.name} complet`",
            "`El menú completo de ${brand.name}`",
            "`${categories.length} categories · ${total} products`",
            "`${categories.length} catégories · ${total} produits`",
            "`${categories.length} categorías · ${total} productos`",
        ):
            self.assertIn(fragment, route)
        self.assertIn("locationId: locations[0]?.id ?? null", store)

    def test_matched_visible_menu_labels(self):
        proof = step("Prove exact LIVE SHA")
        # Run the exact predicate with synthetic HTML, never the network.
        predicate = proof[proof.index("menu = menu_bytes.decode"):proof.index("for path in (")]
        program = compile(predicate, "BMBD menu verifier", "exec")
        expected = json.loads((ROOT / "scripts/bmbd-menu-contract.json").read_text(encoding="utf-8"))
        cats = expected["categories"]
        total = expected["availableItems"] + expected["phoneOnlyOffers"]
        brand = expected["brand"]
        from html import escape
        en = f"The full {escape(brand)} menu"
        fr = f"Le menu {escape(brand)} complet"
        es = f"El menú completo de {escape(brand)}"
        english = f"{cats} categories · {total} products"
        french = f"{cats} catégories · {total} produits"
        spanish = f"{cats} categorías · {total} productos"

        def header(title, count):
            return f'<main><section><p class="count">{count}</p><h1>{title}</h1></section></main>'

        cases = [
            (header(fr, french), 200, True),
            (header(en, english), 200, True),
            (header(es, spanish), 200, True),
            (header(fr, french.replace(" · ", " <!-- -->·<!-- --> ")), 200, True),
            (header(fr, english), 200, False),
            (header(es, french), 200, False),
            (header(en, f"{cats} categories · {total - 1} products"), 200, False),
            (header(en, f"{cats + 1} categories · {total} products"), 200, False),
            (header(en, f"{cats} categories · 1{total} products"), 200, False),
            (header("Le menu BMBD complet", french), 200, False),
            (header("The full PPP menu", english), 200, False),
            (header(fr, french), 404, False),
            ("<!-- " + header(fr, french) + " -->", 200, False),
            ("<script>" + header(fr, french) + "</script>", 200, False),
            (header(fr, french).replace("<section>", "<section hidden>"), 200, False),
            (header(fr, french).replace("</h1>", "</h1><h1>Wrong brand</h1>"), 200, False),
            (f"<main><section><h1>{fr}</h1></section><section><p>{french}</p></section></main>", 200, False),
            (header(fr, french).replace("<p ", '<p aria-hidden="true" '), 200, False),
        ]
        for html, status, valid in cases:
            with self.subTest(html=html, status=status):
                env = {
                    "menu_bytes": html.encode("utf-8"), "status": status,
                    "json": json, "Path": lambda path: ROOT / path,
                }
                try:
                    exec(program, env)
                except SystemExit:
                    self.assertFalse(valid)
                else:
                    self.assertTrue(valid)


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
