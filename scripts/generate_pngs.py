#!/usr/bin/env python3
"""Batch regenerate all hero/section PNGs via Kling AI (KIE) API."""

import os, sys, time, json, urllib.request, urllib.error
from pathlib import Path

OUT = Path("/project/landing-page-v3/public/images")

# Read API key from .env.local
env_path = "/project/landing-page-v3/.env.local"
api_key = None
with open(env_path) as f:
    for line in f:
        line = line.strip()
        if line.startswith("KIE_API_KEY="):
            api_key = line.split("=", 1)[1].strip().strip('"').strip("'")
            break

if not api_key:
    print("ERROR: KIE_API_KEY not found in .env.local")
    sys.exit(1)

KIE_BASE = "https://api.kie.ai"

IMAGES = [
    {
        "name": "hero-bg.png",
        "prompt": "Dark sci-fi portal with concentric orange rings on black background, digital grid lines, geometric corners, matrix-style code rain subtle, cinematic lighting, 16:9 wide angle, premium game concept art, ultra detailed, no text",
    },
    {
        "name": "limit-frag.png",
        "prompt": "Fragmented digital window breaking apart on dark background, orange neon fragments and data particles floating, 4 square stat cards on right side showing metrics, cyberpunk interface design, dark moody lighting, 16:9",
    },
    {
        "name": "breakthrough-tree.png",
        "prompt": "Branching network tree visualization on dark background, connected glowing orange nodes forming a hierarchy, root node at top with three branches, six leaf nodes, minimalist tech diagram style, subtle grid lines, 16:9",
    },
    {
        "name": "architecture-stack.png",
        "prompt": "Six horizontal layered rectangles stacked vertically on dark background, each layer labeled with tech terms, orange accent lines on left, subtle glow between layers, clean modern UI wireframe style, 16:9",
    },
    {
        "name": "ops-agent.png",
        "prompt": "Terminal window mockup on dark background showing agent session output, green text on black screen, three window dots top left, command lines with deployment progress bars, three small stat boxes at bottom, cyberpunk terminal aesthetic, 16:9",
    },
    {
        "name": "join-portal-16x9.png",
        "prompt": "Dark sci-fi portal on left side with glowing orange ring circles and a terminal window on right showing green bash commands, install script output with checkmarks, portal energy core in center, cinematic cyberpunk lighting, 16:9",
    },
    {
        "name": "security-shield.png",
        "prompt": "Digital shield icon in center on dark background, hexagonal grid pattern behind, orange glowing outlines, tech security concept art, subtle circuit board traces, minimalist cyber protection aesthetic, 16:9",
    },
    {
        "name": "security-workspace.png",
        "prompt": "Three nested circles on dark background forming a venn-like layered diagram, outer ring labeled HOST, middle ring labeled CONTAINER, inner core labeled PROJECT in green, exclusion labels around like .ssh and .env, clean tech diagram style, 16:9",
    },
    {
        "name": "security-credentials.png",
        "prompt": "Split composition: left side shows a lock icon and shield shape, right side shows a terminal window with green audit command output verifying credentials, dark background with orange accents, cyber security theme, 16:9",
    },
    {
        "name": "security-proof.png",
        "prompt": "Full terminal window mockup on dark background showing security verification commands and green checkmark results, stat commands with inode numbers, Docker container verification, audit passed banner at bottom, terminal aesthetic, 16:9",
    },
]

def create_task(model, prompt, resolution="2K"):
    """Create a KIE generation task."""
    body = json.dumps({
        "model": model,
        "input": {
            "prompt": prompt,
            "aspect_ratio": "16:9",
            "resolution": resolution,
        }
    }).encode()
    
    req = urllib.request.Request(
        f"{KIE_BASE}/api/v1/jobs/createTask",
        data=body,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    
    with urllib.request.urlopen(req, timeout=30) as resp:
        result = json.loads(resp.read())
    
    if result.get("code") != 200 or not result.get("data", {}).get("taskId"):
        print(f"  ERROR {result.get('code')}: {result.get('msg')}")
        return None
    
    task_id = result["data"]["taskId"]
    credits = result["data"].get("credits")
    print(f"  Task created: {task_id}" + (f" (credits: {credits})" if credits else ""))
    return task_id

def poll_task(task_id, timeout=120):
    """Poll for task completion, return image URL."""
    start = time.time()
    while time.time() - start < timeout:
        req = urllib.request.Request(
            f"{KIE_BASE}/api/v1/jobs/recordInfo?taskId={task_id}",
            headers={"Authorization": f"Bearer {api_key}"},
        )
        with urllib.request.urlopen(req, timeout=15) as resp:
            result = json.loads(resp.read())
        
        data = result.get("data", {})
        state = data.get("state", "UNKNOWN")
        
        if state == "SUCCESS" or state == "success":
            result_json = data.get("resultJson", "{}")
            try:
                parsed = json.loads(result_json)
                urls = parsed.get("resultUrls", [])
                if isinstance(urls, str):
                    urls = [urls]
                if urls:
                    return urls[0]
                if parsed.get("url"):
                    return parsed["url"]
            except json.JSONDecodeError:
                pass
            print(f"  SUCCESS but no URL found in resultJson")
            return None
        
        if state in ("FAILED", "failed"):
            print(f"  FAILED")
            return None
        
        progress = data.get("progress", "")
        elapsed = int(time.time() - start)
        print(f"  Polling... {state} {progress} ({elapsed}s)", end="\r")
        time.sleep(3)
    
    print(f"\n  TIMEOUT after {timeout}s")
    return None

def download_image(url, path):
    """Download image from URL to path."""
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        with open(path, "wb") as f:
            f.write(data)
        size_kb = len(data) / 1024
        print(f"  Downloaded: {size_kb:.0f} KB → {path.name}")
        return True
    except Exception as e:
        print(f"  DOWNLOAD FAILED: {e}")
        return False

# ── Check credits first ──
print("Checking credits...")
try:
    req = urllib.request.Request(
        f"{KIE_BASE}/api/v1/chat/credit",
        headers={"Authorization": f"Bearer {api_key}"},
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        cred_data = json.loads(resp.read())
    credits = cred_data.get("data", {}).get("credits", 0)
    print(f"Available credits: {credits}")
    if credits < len(IMAGES) * 2:
        print(f"WARNING: May not have enough credits for {len(IMAGES)} images")
except Exception as e:
    print(f"Credit check failed: {e}")
    print("Proceeding anyway...")

# ── Generate each image ──
MODEL = "gpt-image-2-text-to-image"
RESOLUTION = "2K"

success = 0
for img in IMAGES:
    name = img["name"]
    prompt = img["prompt"]
    out_path = OUT / name
    
    print(f"\n{'='*60}")
    print(f"Generating: {name}")
    print(f"Prompt: {prompt[:80]}...")
    print(f"{'='*60}")
    
    task_id = create_task(MODEL, prompt, RESOLUTION)
    if not task_id:
        continue
    
    url = poll_task(task_id, timeout=150)
    if not url:
        continue
    
    print(f"  URL received, downloading...")
    if download_image(url, out_path):
        success += 1
    print()

# ── Summary ──
print(f"\n{'='*60}")
print(f"Done: {success}/{len(IMAGES)} images generated")
print(f"{'='*60}")
print(f"\nImages in {OUT}:")
for f in sorted(OUT.iterdir()):
    if f.suffix in (".png", ".svg", ".jpg", ".webp"):
        print(f"  {f.name:40s} {f.stat().st_size/1024:>8.0f} KB")