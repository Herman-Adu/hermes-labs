#!/usr/bin/env bash
# Kanban Board Setup for HermesLabs Landing Page
# Run from host terminal (not Docker)
# Usage: bash scripts/setup-kanban.sh

set -e
BOARD="hermeslabs-v3"
TENANT="landing-page"
KANBAN="hermes kanban"

echo "=== HermesLabs Kanban Setup ==="

# Initialize the board (init accepts --board; create/list use env var)
$KANBAN init --board "$BOARD" 2>/dev/null && echo "Board created" || echo "Board exists"

# Use environment variable for all subsequent commands
export HERMES_KANBAN_BOARD="$BOARD"

echo ""
echo "=== Creating tasks ==="

$KANBAN create "Wire all pages to data layer" \
  --tenant "$TENANT" \
  --body "Import data from src/data/ into page.tsx, agents, security, blog."

$KANBAN create "Active nav links + scroll-spy" \
  --tenant "$TENANT" \
  --body "usePathname() for top-level, useActiveSection() for HOME sub-links."

$KANBAN create "Telegram gateway page" \
  --tenant "$TENANT" \
  --body "Create /telegram page with dedicated data file and section iteration."

$KANBAN create "Footer from navigation.ts" \
  --tenant "$TENANT" \
  --body "Import getSiteConfig() and render footer.groups dynamically."

$KANBAN create "Recover KIE PNG images" \
  --tenant "$TENANT" \
  --body "Download existing KIE-generated PNGs from dashboard tempfile URLs."

$KANBAN create "Seed Obsidian vault" \
  --tenant "$TENANT" \
  --body "Create 8 knowledge-base notes in /project/Obsidian LLM Wiki/."

$KANBAN create "Create KIE + architecture skills" \
  --tenant "$TENANT" \
  --body "Create kie-image-workflow and landing-page-v3-architecture skills."

$KANBAN create "Git init + feature branches" \
  --tenant "$TENANT" \
  --body "git init, rename to main, create feature/ branches."

echo ""
echo "=== Creating upcoming work items ==="

$KANBAN create "Polish GSAP animations" \
  --tenant "$TENANT" \
  --body "Tweak timings, effects, fix React 19 pin conflicts."

$KANBAN create "MDX blog section" \
  --tenant "$TENANT" \
  --body "Build MDX blog with terminal aesthetic."

$KANBAN create "Docker sandbox deep-dive" \
  --tenant "$TENANT" \
  --body "Write Docker sandbox blog post."

$KANBAN create "Agent spawning tutorial" \
  --tenant "$TENANT" \
  --body "Multi-agent orchestration tutorial."

echo ""
echo "=== Board: $BOARD ==="
$KANBAN list
echo ""
echo "Done. Open: hermes dashboard -> Kanban in left nav"
