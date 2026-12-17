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


class DedicatedCoolifyCredential(unittest.TestCase):
    def test_only_the_dedicated_bmbd_secret_is_referenced(self):
        self.assertEqual(WORKFLOW.count("secrets.BMBD_COOLIFY_API_TOKEN"), 5)
        self.assertNotIn("secrets.COOLIFY_TOKEN", WORKFLOW)
        self.assertNotIn("secrets.COOLIFY_API_TOKEN", WORKFLOW)
        self.assertNotIn("GENERIC_TOKEN", WORKFLOW)
        self.assertNotIn("GENERIC_API_TOKEN", WORKFLOW)
        self.assertEqual(WORKFLOW.count('TOKEN="${BMBD_TOKEN}"'), 4)

    def test_generic_placeholders_cannot_satisfy_dedicated_credential_gate(self):
        script = step("Check Coolify deployment credential")
        for token, expected in (("", 1), ("offline-dedicated-placeholder", 0)):
            with self.subTest(dedicated_present=bool(token)):
                result = subprocess.run(
                    ["bash", "-c", script],
                    capture_output=True, text=True,
                    env={"PATH": os.environ["PATH"], "BMBD_TOKEN": token,
                         "GENERIC_TOKEN": "offline-generic-placeholder",
                         "GENERIC_API_TOKEN": "offline-generic-placeholder"},
                )
                self.assertEqual(result.returncode, expected, result.stderr)
                self.assertNotIn("offline-", result.stdout + result.stderr)
                if expected:
                    self.assertIn("Missing dedicated BMBD_COOLIFY_API_TOKEN", result.stdout)


class CoolifySync(unittest.TestCase):
    def test_snapshot_is_allowlisted_and_patch_pins_exact_source_without_env_writes(self):
        mock = r"""
curl() {
  local method="GET" output="" data_file="" url=""
  while (($#)); do
    case "$1" in
      --request) method="$2"; shift 2;;
      --output) output="$2"; shift 2;;
      --write-out|--header|--connect-timeout|--max-time) shift 2;;
      --data-binary) data_file="${2#@}"; shift 2;;
      --fail|--silent|--show-error) shift;;
      https://*) url="$1"; shift;;
      *) shift;;
    esac
  done
  printf '%s %s\n' "$method" "$url" >> "$RUNNER_TEMP/requests"
  if [[ "$url" == */applications/* && "$method" == "GET" ]]; then
    GET_COUNT="$(grep -c '^GET ' "$RUNNER_TEMP/requests")"
    if [[ "$GET_COUNT" -le 2 ]]; then
      printf '%s' "$APP_RESPONSE" > "$output"
    else
      cat "$RUNNER_TEMP/postpatch-response.json" > "$output"
    fi
    printf '200'
    return 0
  fi
  if [[ "$url" == */applications/* && "$method" == "PATCH" ]]; then
    cp "$data_file" "$RUNNER_TEMP/app-patch.json"
    python3 - "$data_file" "$RUNNER_TEMP/postpatch-response.json" <<'PY'
import base64
import json
import sys
from pathlib import Path

patch = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
response = {
    "uuid": "td7hwku7bjyfq5gb82fotapc",
    "build_pack": patch.get("build_pack"),
    "dockerfile": base64.b64decode(patch["dockerfile"], validate=True).decode("utf-8"),
    "dockerfile_location": patch.get("dockerfile_location"),
    "git_commit_sha": patch.get("git_commit_sha"),
    "settings": {
        "include_source_commit_in_build": patch.get("include_source_commit_in_build"),
        "inject_build_args_to_dockerfile": patch.get("inject_build_args_to_dockerfile"),
        "disable_build_cache": patch.get("disable_build_cache"),
    },
}
Path(sys.argv[2]).write_text(json.dumps(response), encoding="utf-8")
PY
    printf '{}' > "$output"
    printf '200'
    return 0
  fi
  return 97
}
"""
        sha = "1" * 40
        previous_sha = "2d547be0f50e200a4da926d0d208ee5696ef772a"
        response = json.dumps({
            "uuid": "td7hwku7bjyfq5gb82fotapc",
            "build_pack": "dockerfile",
            "dockerfile": "PREVIOUS_INLINE_DOCKERFILE",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": previous_sha,
            "settings": {
                "include_source_commit_in_build": True,
                "inject_build_args_to_dockerfile": True,
                "disable_build_cache": False,
            },
            "http_basic_auth_password": "must-not-be-snapshotted",
            "manual_webhook_secret_github": "must-not-be-snapshotted",
        })
        script = mock + step("Synchronize BMBD inline Dockerfile")
        with tempfile.TemporaryDirectory() as tmp:
            result = subprocess.run(
                ["bash", "-c", script], cwd=ROOT, capture_output=True, text=True,
                env={
                    "PATH": os.environ["PATH"],
                    "RUNNER_TEMP": tmp,
                    "BMBD_TOKEN": "offline",
                    "VERIFIED_SHA": sha,
                    "APP_RESPONSE": response,
                },
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            restore_path = Path(tmp) / "bmbd-app-restore.json"
            self.assertTrue(restore_path.exists())
            restore = json.loads(restore_path.read_text())
            self.assertEqual(set(restore), {
                "build_pack", "dockerfile", "dockerfile_location", "git_commit_sha",
                "include_source_commit_in_build", "inject_build_args_to_dockerfile", "disable_build_cache",
            })
            self.assertEqual(restore["git_commit_sha"], previous_sha)
            self.assertNotIn("must-not-be-snapshotted", json.dumps(restore))
            self.assertFalse((Path(tmp) / "bmbd-app-current.json").exists())
            self.assertTrue((Path(tmp) / "bmbd-app-patch-attempted").exists())
            patch = json.loads((Path(tmp) / "app-patch.json").read_text())
            self.assertEqual(patch["git_commit_sha"], sha)
            self.assertEqual(base64.b64decode(patch["dockerfile"], validate=True),
                             (ROOT / "Dockerfile").read_bytes())
            self.assertNotIn("/envs", script)
            requests = (Path(tmp) / "requests").read_text().splitlines()
            self.assertEqual(len(requests), 4)
            self.assertTrue(requests[0].startswith("GET https://coolify.takatak.ca/api/v1/applications/"))
            self.assertTrue(requests[1].startswith("GET https://coolify.takatak.ca/api/v1/applications/"))
            self.assertTrue(requests[2].startswith("PATCH https://coolify.takatak.ca/api/v1/applications/"))
            self.assertTrue(requests[3].startswith("GET https://coolify.takatak.ca/api/v1/applications/"))


    def test_sync_requires_exact_postpatch_readback_before_reporting_success(self):
        script = step("Synchronize BMBD inline Dockerfile")
        self.assertIn("POSTPATCH_CONFIG=", script)
        self.assertIn("does not match the exact allowlisted PATCH after write", script)
        self.assertLess(script.index("app_code"), script.index("POSTPATCH_CONFIG"))
        self.assertLess(script.index("POSTPATCH_CONFIG"), script.index("Coolify BMBD build configuration synchronized and read back exactly"))

    def test_sync_refuses_first_patch_when_coolify_changes_after_initial_snapshot(self):
        mock = r"""
curl() {
  local method="GET" output="" url=""
  while (($#)); do
    case "$1" in
      --request) method="$2"; shift 2;;
      --output) output="$2"; shift 2;;
      --write-out|--header|--connect-timeout|--max-time) shift 2;;
      --fail|--silent|--show-error) shift;;
      https://*) url="$1"; shift;;
      *) shift;;
    esac
  done
  printf '%s %s\n' "$method" "$url" >> "$RUNNER_TEMP/requests"
  if [[ "$method" == "GET" ]]; then
    get_count="$(grep -c '^GET ' "$RUNNER_TEMP/requests")"
    if [[ "$get_count" == "1" ]]; then
      printf '%s' "$APP_RESPONSE" > "$output"
    else
      printf '%s' "$PREPATCH_RESPONSE" > "$output"
    fi
    printf '200'
    return 0
  fi
  if [[ "$method" == "PATCH" ]]; then
    printf '{}' > "$output"
    printf '200'
    return 0
  fi
  return 97
}
"""
        base = {
            "uuid": "td7hwku7bjyfq5gb82fotapc",
            "build_pack": "dockerfile",
            "dockerfile": "PREVIOUS_INLINE_DOCKERFILE",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "2d547be0f50e200a4da926d0d208ee5696ef772a",
            "settings": {
                "include_source_commit_in_build": True,
                "inject_build_args_to_dockerfile": True,
                "disable_build_cache": False,
            },
        }
        changed = {**base, "dockerfile": "CHANGED_BY_ANOTHER_OPERATOR"}
        with tempfile.TemporaryDirectory() as tmp:
            result = subprocess.run(
                ["bash", "-c", mock + step("Synchronize BMBD inline Dockerfile")],
                cwd=ROOT, capture_output=True, text=True,
                env={
                    "PATH": os.environ["PATH"],
                    "RUNNER_TEMP": tmp,
                    "BMBD_TOKEN": "offline",
                    "VERIFIED_SHA": "1" * 40,
                    "APP_RESPONSE": json.dumps(base),
                    "PREPATCH_RESPONSE": json.dumps(changed),
                },
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("changed since the initial snapshot", result.stderr + result.stdout)
            requests = Path(tmp, "requests").read_text().splitlines()
            self.assertEqual(len(requests), 2)
            self.assertTrue(all(row.startswith("GET ") for row in requests))
            self.assertFalse((Path(tmp) / "bmbd-app-patch-attempted").exists())
            self.assertFalse((Path(tmp) / "app-patch.json").exists())

    def test_sync_refuses_unrecognized_coolify_baseline_before_patch(self):
        mock = r"""
curl() {
  local method="GET" output="" url=""
  while (($#)); do
    case "$1" in
      --request) method="$2"; shift 2;;
      --output) output="$2"; shift 2;;
      --write-out|--header|--connect-timeout|--max-time) shift 2;;
      --fail|--silent|--show-error) shift;;
      https://*) url="$1"; shift;;
      *) shift;;
    esac
  done
  printf '%s %s\n' "$method" "$url" >> "$RUNNER_TEMP/requests"
  printf '%s' "$APP_RESPONSE" > "$output"
  printf '200'
}
"""
        response = json.dumps({
            "uuid": "td7hwku7bjyfq5gb82fotapc",
            "build_pack": "nixpacks",
            "dockerfile": "not-the-documented-dockerfile",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "2d547be0f50e200a4da926d0d208ee5696ef772a",
            "settings": {
                "include_source_commit_in_build": True,
                "inject_build_args_to_dockerfile": True,
                "disable_build_cache": True,
            },
        })
        with tempfile.TemporaryDirectory() as tmp:
            result = subprocess.run(
                ["bash", "-c", mock + step("Synchronize BMBD inline Dockerfile")],
                cwd=ROOT, capture_output=True, text=True,
                env={"PATH": os.environ["PATH"], "RUNNER_TEMP": tmp, "BMBD_TOKEN": "offline",
                     "VERIFIED_SHA": "1" * 40, "APP_RESPONSE": response},
            )
            self.assertNotEqual(result.returncode, 0)
            requests = (Path(tmp) / "requests").read_text().splitlines()
            self.assertEqual(len(requests), 1)
            self.assertFalse((Path(tmp) / "bmbd-app-patch-attempted").exists())


class CoolifyRollback(unittest.TestCase):
    def test_restores_allowlisted_configuration_when_queue_was_not_attempted(self):
        mock = r"""
curl() {
  local method="GET" output="" data_file="" url=""
  while (($#)); do
    case "$1" in
      --request) method="$2"; shift 2;;
      --output) output="$2"; shift 2;;
      --write-out|--header|--connect-timeout|--max-time) shift 2;;
      --data-binary) data_file="${2#@}"; shift 2;;
      --silent|--show-error) shift;;
      https://*) url="$1"; shift;;
      *) shift;;
    esac
  done
  printf '%s %s\\n' "$method" "$url" >> "$RUNNER_TEMP/requests"
  if [[ "$method" == "GET" ]]; then
    printf '%s' "$CURRENT_RESPONSE" > "$output"
    printf '200'
    return 0
  fi
  if [[ "$method" == "PATCH" ]]; then
    cp "$data_file" "$RUNNER_TEMP/rollback.json"
    printf '{}' > "$output"
    printf '200'
    return 0
  fi
  return 97
}
"""
        snapshot = {
            "build_pack": "dockerfile",
            "dockerfile": "PREVIOUS_INLINE_DOCKERFILE",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "2d547be0f50e200a4da926d0d208ee5696ef772a",
            "include_source_commit_in_build": True,
            "inject_build_args_to_dockerfile": True,
            "disable_build_cache": False,
        }
        expected_patch = {
            "build_pack": "dockerfile",
            "dockerfile": "PATCHED_INLINE_DOCKERFILE",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "1" * 40,
            "include_source_commit_in_build": True,
            "inject_build_args_to_dockerfile": True,
            "disable_build_cache": True,
        }
        current_response = {
            "build_pack": "dockerfile",
            "dockerfile": "PATCHED_INLINE_DOCKERFILE",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "1" * 40,
            "settings": {
                "include_source_commit_in_build": True,
                "inject_build_args_to_dockerfile": True,
                "disable_build_cache": True,
            },
        }
        with tempfile.TemporaryDirectory() as tmp:
            Path(tmp, "bmbd-app-restore.json").write_text(json.dumps(snapshot))
            Path(tmp, "bmbd-app-patch.json").write_text(json.dumps(expected_patch))
            Path(tmp, "bmbd-app-patch-attempted").write_text("attempted")
            result = subprocess.run(
                ["bash", "-c", mock + step("Restore BMBD Coolify configuration when release is not queued")],
                cwd=ROOT, capture_output=True, text=True,
                env={"PATH": os.environ["PATH"], "RUNNER_TEMP": tmp, "BMBD_TOKEN": "offline",
                     "CURRENT_RESPONSE": json.dumps(current_response)},
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(json.loads(Path(tmp, "rollback.json").read_text()), snapshot)
            self.assertFalse(Path(tmp, "bmbd-app-patch-attempted").exists())
            self.assertFalse(Path(tmp, "bmbd-app-restore.json").exists())

    def test_does_not_rollback_after_ambiguous_deployment_post(self):
        with tempfile.TemporaryDirectory() as tmp:
            Path(tmp, "bmbd-app-restore.json").write_text("{}")
            Path(tmp, "bmbd-app-patch-attempted").write_text("attempted")
            Path(tmp, "bmbd-deploy-request-attempted").write_text("attempted")
            result = subprocess.run(
                ["bash", "-c", step("Restore BMBD Coolify configuration when release is not queued")],
                cwd=ROOT, capture_output=True, text=True,
                env={"PATH": os.environ["PATH"], "RUNNER_TEMP": tmp, "BMBD_TOKEN": "offline"},
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn("acceptance may be ambiguous", result.stdout)
            self.assertTrue(Path(tmp, "bmbd-app-patch-attempted").exists())
            self.assertTrue(Path(tmp, "bmbd-app-restore.json").exists())

    def test_noop_when_no_application_patch_was_attempted(self):
        with tempfile.TemporaryDirectory() as tmp:
            result = subprocess.run(
                ["bash", "-c", step("Restore BMBD Coolify configuration when release is not queued")],
                cwd=ROOT, capture_output=True, text=True,
                env={"PATH": os.environ["PATH"], "RUNNER_TEMP": tmp, "BMBD_TOKEN": "offline"},
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn("no rollback is necessary", result.stdout)


class PublicProofFallback(unittest.TestCase):
    def test_public_proof_covers_po_poulet_domains_and_location_page(self):
        self.assertIn('"popoulet.ca", "www.popoulet.ca"', WORKFLOW)
        self.assertIn('get(f"https://{host}/locations", "text/html")', WORKFLOW)
        self.assertIn('get(f"https://{host}/locations/ndg", "text/html")', WORKFLOW)
        self.assertIn('get(f"https://{host}/locations/saint-leonard", "text/html")', WORKFLOW)
        self.assertIn(r'r"<title[^>]*>\s*po poulet locations\b"', WORKFLOW)
        self.assertIn(r'r"<title[^>]*>\s*po poulet\s*[—-]\s*saint-léonard"', WORKFLOW)
        self.assertIn("po poulet ndg", WORKFLOW.lower())
        self.assertIn("5839 rue jean-talon e", WORKFLOW.lower())

    def test_public_proof_runs_even_when_deploy_is_blocked(self):
        marker = "      - name: Prove exact LIVE SHA, BMBD + Po Poulet pages, assets and Clover inventory"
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
            "Restore BMBD Coolify configuration when release is not queued",
            "Observe Coolify deployment when token has read permission",
        ):
            section = WORKFLOW.split("      - name: " + name, 1)[1].split("\n      - name: ", 1)[0]
            self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", section)
        proof = WORKFLOW.split(
            "      - name: Prove exact LIVE SHA, BMBD + Po Poulet pages, assets and Clover inventory", 1
        )[1].split("\n      - name: ", 1)[0]
        self.assertIn("always()", proof)
        self.assertIn("steps.source_scope.outputs.deploy_required == 'true'", proof)


class ManualRecoveryRelease(unittest.TestCase):

    def test_production_deployment_is_manual_only_and_has_no_automatic_workflow_run(self):
        self.assertIn("workflow_dispatch:", WORKFLOW)
        self.assertNotIn("workflow_run:", WORKFLOW)
        self.assertIn("github.event_name == 'workflow_dispatch'", WORKFLOW)
        self.assertIn("github.actor == github.repository_owner", WORKFLOW)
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
        self.assertIn("coolify_exclusive_lock:", WORKFLOW)
        self.assertIn("EXCLUSIVE BMBD COOLIFY CONFIGURATION LOCK HELD", WORKFLOW)
        self.assertIn("inputs.coolify_exclusive_lock == 'EXCLUSIVE BMBD COOLIFY CONFIGURATION LOCK HELD'", WORKFLOW)
        self.assertIn("legal_preflight:", WORKFLOW)
        self.assertIn("release_confirmation:", WORKFLOW)
        self.assertIn("github.ref == 'refs/heads/main'", WORKFLOW)
        self.assertIn("github.actor == github.repository_owner", WORKFLOW)
        verify = step("Confirm CI verified the current main commit")
        self.assertIn("REQUESTED_ACTOR", verify)
        self.assertIn("REPO_OWNER", verify)
        self.assertIn("COOLIFY APP, DATABASE, BACKUP, RESTORE AND ROLLBACK VERIFIED", verify)
        self.assertIn("LEGAL TERMS FR/EN, LOI 25 DELEGATION AND EFVP APPROVED", verify)
        self.assertIn("DEPLOY BMBD TO PRODUCTION", verify)
        self.assertIn("actions/runs?head_sha=", verify)
        self.assertIn('run.get("conclusion") == "success"', verify)
        self.assertIn('echo "verified_sha=${VERIFIED_SHA}"', verify)

    def test_manual_release_verifies_exact_approved_fr_en_terms_hashes_before_coolify(self):
        verify = step("Verify exact approved BMBD FR/EN terms manifest")
        self.assertIn("bun run scripts/verify_bmbd_terms.ts", verify)
        self.assertIn("if: ${{ github.event_name == 'workflow_dispatch' }}", WORKFLOW)
        self.assertLess(
            WORKFLOW.index("Verify exact approved BMBD FR/EN terms manifest"),
            WORKFLOW.index("Check Coolify deployment credential"),
        )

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

        def run_case(main_sha, input_sha, ci_success, confirmation="DEPLOY BMBD TO PRODUCTION", requested_ref="refs/heads/main", requested_actor="takatakca"):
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
                        "REQUESTED_ACTOR": requested_actor,
                        "REPO_OWNER": "takatakca",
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

        result, _ = run_case(sha, sha, True, requested_actor="another-maintainer")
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

    def test_coolify_workflow_pins_build_sha_without_reading_or_mutating_runtime_envs(self):
        self.assertIn('"git_commit_sha": os.environ["VERIFIED_SHA"]', WORKFLOW)
        self.assertNotIn('"key": "SOURCE_COMMIT"', WORKFLOW)
        self.assertNotIn("/envs", WORKFLOW)
        self.assertIn('"disable_build_cache": True', WORKFLOW)
        self.assertIn('RUN SOURCE_COMMIT="$(git rev-parse --verify HEAD)" bun run build', DOCKERFILE)

class CoolifyRollbackCompareBeforeRestore(unittest.TestCase):
    def test_rollback_refuses_to_overwrite_a_concurrent_external_change(self):
        script = step("Restore BMBD Coolify configuration when release is not queued")
        mock = r"""
curl() {
  local method="GET" output="" url=""
  while (($#)); do
    case "$1" in
      --request) method="$2"; shift 2;;
      --output) output="$2"; shift 2;;
      --write-out|--header|--connect-timeout|--max-time) shift 2;;
      --silent|--show-error) shift;;
      https://*) url="$1"; shift;;
      *) shift;;
    esac
  done
  printf '%s %s\\n' "$method" "$url" >> "$RUNNER_TEMP/requests"
  if [[ "$method" == "GET" ]]; then
    printf '%s' "$CURRENT_RESPONSE" > "$output"
    printf '200'
    return 0
  fi
  if [[ "$method" == "PATCH" ]]; then
    printf '{}' > "$output"
    printf '200'
    return 0
  fi
  return 97
}
"""
        current = {
            "build_pack": "dockerfile",
            "dockerfile": "CONCURRENT_EXTERNAL_CHANGE",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "1" * 40,
            "settings": {
                "include_source_commit_in_build": True,
                "inject_build_args_to_dockerfile": True,
                "disable_build_cache": True,
            },
        }
        expected = {
            "build_pack": "dockerfile",
            "dockerfile": "THIS_WORKFLOW_PATCH",
            "dockerfile_location": "/Dockerfile",
            "git_commit_sha": "2" * 40,
            "include_source_commit_in_build": True,
            "inject_build_args_to_dockerfile": True,
            "disable_build_cache": True,
        }
        with tempfile.TemporaryDirectory() as tmp:
            Path(tmp, "bmbd-app-patch-attempted").write_text("1")
            Path(tmp, "bmbd-app-restore.json").write_text(json.dumps({"build_pack": "dockerfile"}))
            Path(tmp, "bmbd-app-patch.json").write_text(json.dumps(expected))
            result = subprocess.run(
                ["bash", "-c", mock + script], cwd=ROOT, capture_output=True, text=True,
                env={"PATH": os.environ["PATH"], "RUNNER_TEMP": tmp, "BMBD_TOKEN": "offline",
                     "CURRENT_RESPONSE": json.dumps(current)},
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("refusing to overwrite the concurrent change", result.stderr + result.stdout)
            requests = Path(tmp, "requests").read_text().splitlines()
            self.assertEqual(len(requests), 1)
            self.assertTrue(requests[0].startswith("GET https://coolify.takatak.ca/api/v1/applications/"))

    def test_deployment_queue_does_not_cancel_other_queued_releases(self):
        self.assertNotIn("cancel_previous=queued", WORKFLOW)
        self.assertIn("force=true", WORKFLOW)


if __name__ == "__main__":
    unittest.main()
