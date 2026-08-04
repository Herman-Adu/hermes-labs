#!/usr/bin/env bash
# Kanban Board Setup for HermesLabs Landing Page
# Run from host terminal (not Docker)
# Usage: bash scripts/setup-kanban.sh

KANBAN="hermes kanban"
BOARD="hermeslabs-v3"
TENANT="landing-page"

echo "=== HermesLabs Kanban Setup ==="

# Initialize the board (first create auto-inits)
$KANBAN init --board "$BOARD" 2>/dev/null && echo "Board created" || echo "Board exists"

# Switch to this board for all subsequent commands
export HERMES_KANBAN_BOARD="$BOARD"

# --- Completed tasks (reference only) ---
echo ""
echo "=== Creating tasks ==="

$KANBAN create "Wire all pages to data layer" \
  --board "$BOARD" --tenant "$TENANT" --body "Import data from src/data/ into page.tsx, agents/page.tsx, security/page.tsx, blog/page.tsx. Replace hardcoded JSX."

$KANBAN create "Active nav links + scroll-spy" \
  --board "$BOARD" --tenant "$TENANT" --body "usePathname() for top-level, useActiveSection() IntersectionObserver hook for HOME dropdown sub-links."

$KANBAN create "Telegram gateway page" \
  --board "$BOARD" --tenant "$TENANT" --body "Create /telegram page with dedicated data file, HeroSection + ScrollytellingSection iteration."

$KANBAN create "Footer from navigation.ts" \
  --board "$BOARD" --tenant "$TENANT" --body "Import getSiteConfig() and render footer.groups dynamically instead of hardcoded links."

$KANBAN create "Recover KIE PNG images" \
  --board "$BOARD" --tenant "$TENANT" --body "Download existing KIE-generated PNGs from KIE dashboard tempfile URLs."

$KANBAN create "Seed Obsidian vault" \
  --board "$BOARD" --tenant "$TENANT" --body "Create 8 knowledge-base notes in /project/Obsidian LLM Wiki/ covering data standards, KIE API, React 19, Docker, atomic architecture, nav patterns, kanban, git workflow."

$KANBAN create "Create KIE + architecture skills" \
  --board "$BOARD" --tenant "$TENANT" --body "Create kie-image-workflow and landing-page-v3-architecture skills. Patch hermes-docker skill with stale workdir fix."

$KANBAN create "Git init + feature branches" \
  --board "$BOARD" --tenant "$TENANT" --body "git init, rename to main, create feature/ branches for gsap-polish, mdx-blog, docker-deep-dive, agent-spawning."

# --- Upcoming work ---
echo ""
echo "=== Creating upcoming work items ==="

$KANBAN create "Polish GSAP animations" \
  --board "$BOARD" --tenant "$TENANT" --body "Tweak timings, add more effects, fix any remaining React 19 pin conflicts."

$KANBAN create "MDX blog section" \
  --board "$BOARD" --tenant "$TENANT" --body "Build MDX blog alongside the landing page with the same terminal aesthetic."

$KANBAN create "Docker sandbox deep-dive" \
  --board "$BOARD" --tenant "$TENANT" --body "Write the Docker sandbox blog post and document the security architecture."

$KANBAN create "Agent spawning tutorial" \
  --board "$BOARD" --tenant "$TENANT" --body "Multi-agent orchestration tutorial using Hermes spawn + tmux patterns."

# --- Summary ---
echo ""
echo "=== Board: $BOARD ==="
$KANBAN list --board "$BOARD"
echo ""
echo "Done. Open the board: hermes dashboard → Kanban in left nav"