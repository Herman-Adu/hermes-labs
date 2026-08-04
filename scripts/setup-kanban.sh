#!/usr/bin/env bash
# Kanban Board Setup for HermesLabs Landing Page
# Run this from your host terminal (not Docker)
# Usage: bash scripts/setup-kanban.sh

KANBAN="hermes kanban"

echo "=== HermesLabs Kanban Setup ==="

# Initialize the board
$KANBAN init "hermeslabs-v3" 2>/dev/null || echo "Board exists"

# Add tasks
$KANBAN create "vault" --board "hermeslabs-v3" \
  --title "Seed Obsidian vault with architecture knowledge" \
  --status done

$KANBAN create "skills" --board "hermeslabs-v3" \
  --title "Create KIE + architecture skills" \
  --status done

$KANBAN create "data-layer" --board "hermeslabs-v3" \
  --title "Wire all pages to data layer" \
  --status done

$KANBAN create "telegram-gateway" --board "hermeslabs-v3" \
  --title "Telegram gateway page + data" \
  --status done

$KANBAN create "active-nav" --board "hermeslabs-v3" \
  --title "Active nav links + scroll-spy hook" \
  --status done

$KANBAN create "kie-png-recovery" --board "hermeslabs-v3" \
  --title "Recover KIE PNG images from dashboard" \
  --status done

$KANBAN create "github-init" --board "hermeslabs-v3" \
  --title "Initialize GitHub repo + feature branches"

$KANBAN create "kanban-ops" --board "hermeslabs-v3" \
  --title "Set up Kanban multi-agent operations"

$KANBAN create "docker-deep-dive" --board "hermeslabs-v3" \
  --title "Docker sandbox deep-dive blog post"

$KANBAN create "agent-spawning" --board "hermeslabs-v3" \
  --title "Multi-agent spawning tutorial"

$KANBAN create "gsap-polish" --board "hermeslabs-v3" \
  --title "Polish GSAP animations, timings, effects"

$KANBAN create "mdx-blog" --board "hermeslabs-v3" \
  --title "MDX blog alongside landing page"

echo ""
echo "=== Board Summary ==="
$KANBAN list --board "hermeslabs-v3"