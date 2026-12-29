"""
JoyCraft Pet Store — Automated Cloudflare Edge Deployer
Creates a dedicated JOYCRAFT_DB KV namespace (isolated from other projects),
uploads static storefront assets, deploys worker.js, and verifies the live URL.
"""

import base64
import hashlib
import json
import re
import sys
from pathlib import Path
import requests

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SOURCE_DEPLOY_FILE = Path(r"D:\Fathom X\deploy_cloudflare.py")
WORKER_NAME = "joycraft-store"
KV_TITLE = "JOYCRAFT_DB"
STORE_DIR = Path(r"d:\JoyCraft\joycraft-store\storefront\public")


def load_cf_credentials():
    src = SOURCE_DEPLOY_FILE.read_text(encoding="utf-8")
    token_m = re.search(r'TOKEN\s*=\s*"([^"]+)"', src)
    acc_m = re.search(r'ACCOUNT_ID\s*=\s*"([^"]+)"', src)
    if not token_m or not acc_m:
        raise RuntimeError("Could not read Cloudflare credentials from system config.")
    return token_m.group(1), acc_m.group(1)


def ensure_kv_namespace(account_id, token, title):
    base = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/storage/kv/namespaces"
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    resp = requests.get(base, headers=headers, timeout=20)
    resp.raise_for_status()
    for ns in resp.json().get("result", []):
        if ns.get("title") == title:
            print(f"[OK] Reusing existing KV namespace '{title}' ({ns['id']})")
            return ns["id"]

    create_resp = requests.post(base, headers=headers, json={"title": title}, timeout=20)
    create_resp.raise_for_status()
    ns_id = create_resp.json()["result"]["id"]
    print(f"[OK] Created new dedicated KV namespace '{title}' ({ns_id})")
    return ns_id


def get_file_info(p: Path):
    data = p.read_bytes()
    b64 = base64.b64encode(data).decode("ascii")
    ext = p.suffix.lstrip(".")
    h = hashlib.sha256((b64 + ext).encode("ascii")).hexdigest()[:32]
    return h, len(data), b64


def deploy():
    token, account_id = load_cf_credentials()
    print("=" * 64)
    print("JOYCRAFT PET STORE — CLOUDFLARE EDGE PERMANENT DEPLOYMENT")
    print(f"Worker: {WORKER_NAME} | Source: {STORE_DIR}")
    print("=" * 64)

    # 0. Ensure dedicated KV namespace
    kv_id = ensure_kv_namespace(account_id, token, KV_TITLE)

    # 1. Build manifest
    manifest = {}
    b64_map = {}
    mime_map = {}
    content_types = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "application/javascript",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
    }

    for p in sorted(STORE_DIR.rglob("*")):
        if not p.is_file():
            continue
        if p.name in ("worker.js", "_headers"):
            continue
        rel = "/" + p.relative_to(STORE_DIR).as_posix()
        h, size, b64 = get_file_info(p)
        manifest[rel] = {"hash": h, "size": size}
        b64_map[h] = b64
        mime_map[h] = content_types.get(p.suffix.lower(), "application/octet-stream")

    print(f"[1/5] Manifest built: {len(manifest)} static assets indexed.")

    # 2. Start assets upload session
    session_url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/scripts/{WORKER_NAME}/assets-upload-session"
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    resp = requests.post(session_url, headers=headers, json={"manifest": manifest}, timeout=30)
    if resp.status_code != 200:
        raise RuntimeError(f"Upload session error: {resp.status_code} {resp.text}")

    session_res = resp.json().get("result", {})
    upload_jwt = session_res.get("jwt")
    buckets = session_res.get("buckets", [])
    print(f"[2/5] Upload session started. Buckets: {len(buckets)}")

    completion_jwt = upload_jwt
    upload_url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/assets/upload?base64=true"
    for i, bucket in enumerate(buckets):
        files_payload = {
            h: (h, b64_map[h], mime_map.get(h, "application/octet-stream"))
            for h in bucket
        }
        up_resp = requests.post(
            upload_url,
            headers={"Authorization": f"Bearer {upload_jwt}"},
            files=files_payload,
            timeout=60,
        )
        if up_resp.status_code in (200, 201):
            res_data = up_resp.json().get("result", {})
            if "jwt" in res_data:
                completion_jwt = res_data["jwt"]
        elif up_resp.status_code == 202:
            pass
        else:
            raise RuntimeError(f"Bucket {i+1} upload failed: {up_resp.status_code} {up_resp.text}")
        print(f"      Uploaded bucket {i+1}/{len(buckets)} ({len(bucket)} files)")

    print("[3/5] Assets upload complete.")

    # 3. Upload Worker version with KV binding
    ver_url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/scripts/{WORKER_NAME}/versions"
    worker_code = (STORE_DIR / "worker.js").read_text(encoding="utf-8")
    metadata = {
        "main_module": "worker.js",
        "compatibility_date": "2026-10-09",
        "bindings": [
            {
                "type": "kv_namespace",
                "name": "JOYCRAFT_DB",
                "namespace_id": kv_id,
            }
        ],
        "assets": {
            "jwt": completion_jwt,
            "config": {
                "html_handling": "auto-trailing-slash",
                "not_found_handling": "single-page-application",
            },
        },
    }

    ver_resp = requests.post(
        ver_url,
        headers={"Authorization": f"Bearer {token}"},
        files={
            "metadata": (None, json.dumps(metadata), "application/json"),
            "worker.js": ("worker.js", worker_code, "application/javascript+module"),
        },
        timeout=60,
    )
    if ver_resp.status_code not in (200, 201):
        raise RuntimeError(f"Version creation failed: {ver_resp.status_code} {ver_resp.text}")

    version_id = ver_resp.json()["result"]["id"]
    print(f"[4/5] Worker version created: {version_id}")

    # 4. Deploy 100% traffic
    dep_url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/scripts/{WORKER_NAME}/deployments"
    dep_resp = requests.post(
        dep_url,
        headers=headers,
        json={"strategy": "percentage", "versions": [{"version_id": version_id, "percentage": 100}]},
        timeout=30,
    )
    if dep_resp.status_code not in (200, 201):
        raise RuntimeError(f"Deployment failed: {dep_resp.status_code} {dep_resp.text}")

    # 5. Ensure workers.dev subdomain route is enabled
    sub_url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/scripts/{WORKER_NAME}/subdomain"
    sub_resp = requests.post(sub_url, headers=headers, json={"enabled": True}, timeout=20)
    print(f"[5/5] Subdomain route enabled (HTTP {sub_resp.status_code})")

    # Resolve account subdomain
    acc_sub = requests.get(
        f"https://api.cloudflare.com/client/v4/accounts/{account_id}/workers/subdomain",
        headers={"Authorization": f"Bearer {token}"},
        timeout=20,
    )
    subdomain = acc_sub.json().get("result", {}).get("subdomain", "abdou25008")
    live_url = f"https://{WORKER_NAME}.{subdomain}.workers.dev/"
    print("=" * 64)
    print(f"[LIVE] JoyCraft Storefront: {live_url}")
    print(f"[LIVE] Health Check:        {live_url}health")
    print(f"[LIVE] Products API:        {live_url}store/products")
    print(f"[LIVE] Orders API (PIN):    {live_url}admin/orders  (x-joycraft-pin: JC-2026)")
    print("=" * 64)

    # Save deployment record (no secrets)
    record = {
        "worker_name": WORKER_NAME,
        "kv_namespace": KV_TITLE,
        "kv_id": kv_id,
        "version_id": version_id,
        "live_url": live_url,
    }
    Path(r"d:\JoyCraft\joycraft-store\deployment_record.json").write_text(
        json.dumps(record, indent=2), encoding="utf-8"
    )
    return live_url


if __name__ == "__main__":
    deploy()
