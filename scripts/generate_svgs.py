"""Generate all hero/section SVGs for the landing page.
Dark theme, orange accents, geometric/terminal aesthetic."""

import os, textwrap

SVGS = {}

def svg(name, body, w=1672, h=941):
    SVGS[name] = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
<defs>
  <radialGradient id="og" cx="50%" cy="45%" r="55%">
    <stop offset="0%" stop-color="#f97316" stop-opacity="0.08"/>
    <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="og2" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#f97316" stop-opacity="0.12"/>
    <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
  </radialGradient>
  <filter id="glow">
    <feGaussianBlur stdDeviation="3" result="blur"/>
    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="glow-lg">
    <feGaussianBlur stdDeviation="8" result="blur"/>
    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<rect width="{w}" height="{h}" fill="#0a0a0a"/>
{body}
</svg>'''

# ──────────────────────────────────────────────
# HOME: hero-bg — grid portal with central glow
# ──────────────────────────────────────────────
svg("hero-bg", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <line x1="0" y1="0" x2="1672" y2="941" stroke="#f97316" stroke-opacity="0.03" stroke-width="1"/>
  <line x1="418" y1="0" x2="418" y2="941" stroke="#f97316" stroke-opacity="0.04" stroke-width="0.5"/>
  <line x1="836" y1="0" x2="836" y2="941" stroke="#f97316" stroke-opacity="0.04" stroke-width="0.5"/>
  <line x1="1254" y1="0" x2="1254" y2="941" stroke="#f97316" stroke-opacity="0.04" stroke-width="0.5"/>
  <line x1="0" y1="235" x2="1672" y2="235" stroke="#f97316" stroke-opacity="0.03" stroke-width="0.5"/>
  <line x1="0" y1="470" x2="1672" y2="470" stroke="#f97316" stroke-opacity="0.03" stroke-width="0.5"/>
  <line x1="0" y1="705" x2="1672" y2="705" stroke="#f97316" stroke-opacity="0.03" stroke-width="0.5"/>
  <circle cx="836" cy="420" r="180" fill="none" stroke="#f97316" stroke-opacity="0.15" stroke-width="1"/>
  <circle cx="836" cy="420" r="120" fill="none" stroke="#f97316" stroke-opacity="0.2" stroke-width="1"/>
  <circle cx="836" cy="420" r="60" fill="none" stroke="#f97316" stroke-opacity="0.3" stroke-width="1.5"/>
  <circle cx="836" cy="420" r="8" fill="#f97316" opacity="0.5" filter="url(#glow)"/>
  <text x="836" y="480" text-anchor="middle" fill="#f97316" opacity="0.15" font-family="monospace" font-size="10" letter-spacing="8">INITIALIZING PROTOCOL // v3.0.0</text>
  <rect x="736" y="530" width="200" height="2" fill="#f97316" opacity="0.08"/>
  <rect x="736" y="534" width="140" height="2" fill="#f97316" opacity="0.05"/>
  <rect x="736" y="538" width="170" height="2" fill="#f97316" opacity="0.03"/>
  <circle cx="150" cy="150" r="4" fill="#f97316" opacity="0.3"/>
  <circle cx="1522" cy="800" r="4" fill="#f97316" opacity="0.3"/>
  <circle cx="120" cy="700" r="3" fill="#f97316" opacity="0.2"/>
  <circle cx="1550" cy="200" r="3" fill="#f97316" opacity="0.2"/>
  <path d="M80 80 l20 0 l0 20 l-20 0 z" fill="none" stroke="#f97316" stroke-opacity="0.08" stroke-width="1"/>
  <path d="M1572 80 l20 0 l0 20 l-20 0 z" fill="none" stroke="#f97316" stroke-opacity="0.08" stroke-width="1"/>
  <path d="M80 841 l20 0 l0 20 l-20 0 z" fill="none" stroke="#f97316" stroke-opacity="0.08" stroke-width="1"/>
  <path d="M1572 841 l20 0 l0 20 l-20 0 z" fill="none" stroke="#f97316" stroke-opacity="0.08" stroke-width="1"/>
"""))

# ──────────────────────────────────────────────
# HOME: limit-frag — fragmented window / broken grid
# ──────────────────────────────────────────────
svg("limit-frag", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <rect x="200" y="150" width="600" height="400" rx="8" fill="none" stroke="#f97316" stroke-opacity="0.1" stroke-width="1"/>
  <rect x="200" y="150" width="200" height="400" rx="8" fill="#f97316" fill-opacity="0.03" stroke="#f97316" stroke-opacity="0.15" stroke-width="0.5"/>
  <line x1="400" y1="150" x2="400" y2="550" stroke="#f97316" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="4 4"/>
  <rect x="600" y="150" width="100" height="200" rx="8" fill="none" stroke="#f97316" stroke-opacity="0.05" stroke-width="0.5"/>
  <rect x="700" y="150" width="100" height="200" rx="8" fill="none" stroke="#f97316" stroke-opacity="0.05" stroke-width="0.5"/>
  <rect x="560" y="380" width="240" height="170" rx="8" fill="#f97316" fill-opacity="0.02" stroke="#f97316" stroke-opacity="0.08" stroke-width="0.5"/>
  <line x1="200" y1="550" x2="800" y2="550" stroke="#f97316" stroke-opacity="0.05" stroke-width="0.5"/>
  <text x="310" y="440" fill="#f97316" opacity="0.2" font-family="monospace" font-size="8" letter-spacing="4">CONTEXT FRAGMENTED</text>
  <!-- Right-side stat cards -->
  <rect x="1050" y="200" width="240" height="70" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" stroke-opacity="0.08" stroke-width="0.5"/>
  <text x="1080" y="235" fill="#f97316" opacity="0.4" font-family="monospace" font-size="28" font-weight="bold">5m</text>
  <text x="1170" y="235" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">Avg context limit</text>
  <rect x="1050" y="290" width="240" height="70" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" stroke-opacity="0.08" stroke-width="0.5"/>
  <text x="1080" y="325" fill="#f97316" opacity="0.4" font-family="monospace" font-size="28" font-weight="bold">87%</text>
  <text x="1170" y="325" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">Sessions lose context</text>
  <rect x="1050" y="380" width="240" height="70" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" stroke-opacity="0.08" stroke-width="0.5"/>
  <text x="1080" y="415" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="28" font-weight="bold">0</text>
  <text x="1170" y="415" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">With Hermes memory</text>
"""))

# ──────────────────────────────────────────────
# HOME: breakthrough-tree — branching network
# ──────────────────────────────────────────────
svg("breakthrough-tree", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Root node -->
  <circle cx="836" cy="150" r="20" fill="none" stroke="#f97316" opacity="0.3" stroke-width="1.5"/>
  <circle cx="836" cy="150" r="6" fill="#f97316" opacity="0.4" filter="url(#glow)"/>
  <text x="836" y="140" text-anchor="middle" fill="#f97316" opacity="0.15" font-family="monospace" font-size="7">HERMES</text>
  <!-- Level 1 branches -->
  <line x1="836" y1="170" x2="620" y2="300" stroke="#f97316" opacity="0.12" stroke-width="1"/>
  <line x1="836" y1="170" x2="836" y2="300" stroke="#f97316" opacity="0.12" stroke-width="1"/>
  <line x1="836" y1="170" x2="1052" y2="300" stroke="#f97316" opacity="0.12" stroke-width="1"/>
  <!-- Level 1 nodes -->
  <circle cx="620" cy="300" r="14" fill="none" stroke="#f97316" opacity="0.2" stroke-width="1"/>
  <circle cx="620" cy="300" r="4" fill="#f97316" opacity="0.3"/>
  <text x="620" y="290" text-anchor="middle" fill="#a0a0a0" opacity="0.15" font-family="monospace" font-size="6">MEMORY</text>
  <circle cx="836" cy="300" r="14" fill="none" stroke="#f97316" opacity="0.2" stroke-width="1"/>
  <circle cx="836" cy="300" r="4" fill="#f97316" opacity="0.3"/>
  <text x="836" y="290" text-anchor="middle" fill="#a0a0a0" opacity="0.15" font-family="monospace" font-size="6">SKILLS</text>
  <circle cx="1052" cy="300" r="14" fill="none" stroke="#f97316" opacity="0.2" stroke-width="1"/>
  <circle cx="1052" cy="300" r="4" fill="#f97316" opacity="0.3"/>
  <text x="1052" y="290" text-anchor="middle" fill="#a0a0a0" opacity="0.15" font-family="monospace" font-size="6">TOOLS</text>
  <!-- Level 2 branches -->
  <line x1="620" y1="314" x2="460" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="620" y1="314" x2="620" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="620" y1="314" x2="780" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="836" y1="314" x2="780" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="836" y1="314" x2="892" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="1052" y1="314" x2="892" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="1052" y1="314" x2="1052" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <line x1="1052" y1="314" x2="1212" y2="440" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <!-- Level 2 nodes -->
  <circle cx="460" cy="440" r="8" fill="#f97316" fill-opacity="0.05" stroke="#f97316" opacity="0.12" stroke-width="0.8"/>
  <circle cx="620" cy="440" r="8" fill="#f97316" fill-opacity="0.05" stroke="#f97316" opacity="0.12" stroke-width="0.8"/>
  <circle cx="780" cy="440" r="8" fill="#f97316" fill-opacity="0.05" stroke="#f97316" opacity="0.12" stroke-width="0.8"/>
  <circle cx="892" cy="440" r="8" fill="#f97316" fill-opacity="0.05" stroke="#f97316" opacity="0.12" stroke-width="0.8"/>
  <circle cx="1052" cy="440" r="8" fill="#f97316" fill-opacity="0.05" stroke="#f97316" opacity="0.12" stroke-width="0.8"/>
  <circle cx="1212" cy="440" r="8" fill="#f97316" fill-opacity="0.05" stroke="#f97316" opacity="0.12" stroke-width="0.8"/>
"""))

# ──────────────────────────────────────────────
# HOME: architecture-stack — layered horizontal stack
# ──────────────────────────────────────────────
svg("architecture-stack", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- 6 horizontal layers -->
  <rect x="200" y="100" width="1272" height="80" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="230" y="148" fill="#f97316" opacity="0.5" font-family="monospace" font-size="11" letter-spacing="2">LAYER 01</text>
  <text x="600" y="148" fill="#e0e0e0" opacity="0.4" font-family="monospace" font-size="16" letter-spacing="4">PLATFORM GATEWAY</text>
  <text x="1200" y="148" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">20+ platforms</text>
  <rect x="200" y="195" width="1272" height="80" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="230" y="243" fill="#f97316" opacity="0.5" font-family="monospace" font-size="11" letter-spacing="2">LAYER 02</text>
  <text x="600" y="243" fill="#e0e0e0" opacity="0.4" font-family="monospace" font-size="16" letter-spacing="4">SKILL ENGINE</text>
  <text x="1200" y="243" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">47+ procedural skills</text>
  <rect x="200" y="290" width="1272" height="80" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="230" y="338" fill="#f97316" opacity="0.5" font-family="monospace" font-size="11" letter-spacing="2">LAYER 03</text>
  <text x="600" y="338" fill="#e0e0e0" opacity="0.4" font-family="monospace" font-size="16" letter-spacing="4">MEMORY LAYER</text>
  <text x="1200" y="338" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">FTS5 full-text search</text>
  <rect x="200" y="385" width="1272" height="80" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="230" y="433" fill="#f97316" opacity="0.5" font-family="monospace" font-size="11" letter-spacing="2">LAYER 04</text>
  <text x="600" y="433" fill="#e0e0e0" opacity="0.4" font-family="monospace" font-size="16" letter-spacing="4">TOOL RUNTIME</text>
  <text x="1200" y="433" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">42 available tools</text>
  <rect x="200" y="480" width="1272" height="80" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="230" y="528" fill="#f97316" opacity="0.5" font-family="monospace" font-size="11" letter-spacing="2">LAYER 05</text>
  <text x="600" y="528" fill="#e0e0e0" opacity="0.4" font-family="monospace" font-size="16" letter-spacing="4">SANDBOX</text>
  <text x="1200" y="528" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">Docker isolated</text>
  <rect x="200" y="575" width="1272" height="80" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="230" y="623" fill="#f97316" opacity="0.5" font-family="monospace" font-size="11" letter-spacing="2">LAYER 06</text>
  <text x="600" y="623" fill="#e0e0e0" opacity="0.4" font-family="monospace" font-size="16" letter-spacing="4">MODEL LAYER</text>
  <text x="1200" y="623" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">Provider-agnostic</text>
"""))

# ──────────────────────────────────────────────
# HOME: ops-agent — agent interface / terminal
# ──────────────────────────────────────────────
svg("ops-agent", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Terminal window -->
  <rect x="250" y="200" width="1172" height="500" rx="10" fill="#0a0a0a" stroke="#f97316" opacity="0.08" stroke-width="1"/>
  <!-- Window chrome -->
  <circle cx="290" cy="225" r="6" fill="#ef4444" opacity="0.5"/>
  <circle cx="310" cy="225" r="6" fill="#eab308" opacity="0.5"/>
  <circle cx="330" cy="225" r="6" fill="#22c55e" opacity="0.5"/>
  <text x="360" y="230" fill="#a0a0a0" opacity="0.2" font-family="monospace" font-size="10">agent_session — bash</text>
  <!-- Terminal lines -->
  <text x="280" y="270" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$ hermes spawn --agent deploy-bot --skill cicd --context production</text>
  <text x="280" y="300" fill="#e0e0e0" opacity="0.3" font-family="monospace" font-size="12">Initializing agent deploy-bot ...</text>
  <text x="280" y="325" fill="#e0e0e0" opacity="0.3" font-family="monospace" font-size="12">Loading skill: cicd [3 procedures]</text>
  <text x="280" y="350" fill="#22c55e" opacity="0.35" font-family="monospace" font-size="12">✓ Agent ready. 12 tools available.</text>
  <text x="280" y="385" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="12">┌─────────────────────────────────────────────────┐</text>
  <text x="280" y="410" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="12">│ [1/3] git pull origin main                      │</text>
  <text x="280" y="435" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="12">│ [2/3] npm run build                             │</text>
  <text x="280" y="460" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="12">│ [3/3] docker compose up -d                      │</text>
  <text x="280" y="485" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="12">└─────────────────────────────────────────────────┘</text>
  <text x="280" y="520" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$ ▊</text>
  <!-- Three stat boxes -->
  <rect x="280" y="570" width="150" height="50" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.06" stroke-width="0.5"/>
  <text x="310" y="600" fill="#f97316" opacity="0.4" font-family="monospace" font-size="16" font-weight="bold">3</text>
  <text x="340" y="600" fill="#a0a0a0" opacity="0.2" font-family="monospace" font-size="9">field reports</text>
  <rect x="460" y="570" width="150" height="50" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.06" stroke-width="0.5"/>
  <text x="490" y="600" fill="#f97316" opacity="0.4" font-family="monospace" font-size="16" font-weight="bold">12</text>
  <text x="520" y="600" fill="#a0a0a0" opacity="0.2" font-family="monospace" font-size="9">agents running</text>
"""))

# ──────────────────────────────────────────────
# HOME: join-portal — terminal + gateway portal
# ──────────────────────────────────────────────
svg("join-portal-16x9", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Portal ring -->
  <circle cx="550" cy="450" r="200" fill="none" stroke="#f97316" opacity="0.06" stroke-width="1"/>
  <circle cx="550" cy="450" r="160" fill="none" stroke="#f97316" opacity="0.1" stroke-width="1.5" stroke-dasharray="8 4"/>
  <circle cx="550" cy="450" r="120" fill="none" stroke="#f97316" opacity="0.15" stroke-width="2"/>
  <circle cx="550" cy="450" r="40" fill="#f97316" fill-opacity="0.04" stroke="#f97316" opacity="0.2" stroke-width="1.5" filter="url(#glow)"/>
  <circle cx="550" cy="450" r="8" fill="#f97316" opacity="0.3" filter="url(#glow-lg)"/>
  <!-- Terminal on right -->
  <rect x="950" y="250" width="520" height="400" rx="10" fill="#0a0a0a" stroke="#f97316" opacity="0.08" stroke-width="1"/>
  <circle cx="975" cy="275" r="6" fill="#ef4444" opacity="0.5"/>
  <circle cx="995" cy="275" r="6" fill="#eab308" opacity="0.5"/>
  <circle cx="1015" cy="275" r="6" fill="#22c55e" opacity="0.5"/>
  <text x="1040" y="280" fill="#a0a0a0" opacity="0.2" font-family="monospace" font-size="10">terminal — bash</text>
  <text x="980" y="330" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="13">$ curl -fsSL https://hermes</text>
  <text x="980" y="355" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="13">  -agent.nousresearch.com</text>
  <text x="980" y="380" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="13">  /install.sh | bash</text>
  <text x="980" y="420" fill="#e0e0e0" opacity="0.3" font-family="monospace" font-size="12">Downloading Hermes v3.0.0 ...</text>
  <text x="980" y="450" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="12">✓ Extracting</text>
  <text x="980" y="475" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="12">✓ Configuring docker backend</text>
  <text x="980" y="500" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="12">✓ Initializing skill system</text>
  <text x="980" y="530" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$ ▊</text>
"""))

# ──────────────────────────────────────────────
# SECURITY: security-shield — shield with hex grid
# ──────────────────────────────────────────────
svg("security-shield", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Hexagonal grid pattern -->
  <g stroke="#f97316" stroke-opacity="0.04" stroke-width="0.5" fill="none">
    <polygon points="300,200 400,150 500,200 500,300 400,350 300,300"/>
    <polygon points="500,200 600,150 700,200 700,300 600,350 500,300"/>
    <polygon points="700,200 800,150 900,200 900,300 800,350 700,300"/>
    <polygon points="300,300 400,250 500,300 500,400 400,450 300,400"/>
    <polygon points="500,300 600,250 700,300 700,400 600,450 500,400"/>
    <polygon points="700,300 800,250 900,300 900,400 800,450 700,400"/>
    <polygon points="400,350 500,300 600,350 600,450 500,500 400,450"/>
    <polygon points="600,350 700,300 800,350 800,450 700,500 600,450"/>
  </g>
  <!-- Shield shape -->
  <path d="M836 250 L1000 320 L1000 500 Q1000 650 836 750 Q672 650 672 500 L672 320 Z" fill="none" stroke="#f97316" opacity="0.12" stroke-width="2"/>
  <path d="M836 270 L970 330 L970 490 Q970 620 836 710 Q702 620 702 490 L702 330 Z" fill="none" stroke="#f97316" opacity="0.08" stroke-width="1"/>
  <circle cx="836" cy="480" r="60" fill="none" stroke="#f97316" opacity="0.15" stroke-width="1.5"/>
  <circle cx="836" cy="480" r="8" fill="#f97316" opacity="0.4" filter="url(#glow)"/>
  <text x="836" y="780" text-anchor="middle" fill="#f97316" opacity="0.12" font-family="monospace" font-size="10" letter-spacing="6">PROTECTED // DOCKER ISOLATED</text>
"""))

# ──────────────────────────────────────────────
# SECURITY: security-workspace — layered Venn diagram
# ──────────────────────────────────────────────
svg("security-workspace", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Three layered circles -->
  <circle cx="836" cy="420" r="280" fill="none" stroke="#a0a0a0" opacity="0.06" stroke-width="1"/>
  <text x="836" y="160" text-anchor="middle" fill="#a0a0a0" opacity="0.15" font-family="monospace" font-size="9">HOST SYSTEM</text>
  <circle cx="836" cy="420" r="180" fill="none" stroke="#f97316" opacity="0.12" stroke-width="1.5"/>
  <text x="836" y="260" text-anchor="middle" fill="#f97316" opacity="0.2" font-family="monospace" font-size="9">DOCKER CONTAINER</text>
  <circle cx="836" cy="420" r="80" fill="none" stroke="#22c55e" opacity="0.2" stroke-width="2"/>
  <text x="836" y="415" text-anchor="middle" fill="#22c55e" opacity="0.35" font-family="monospace" font-size="9">/project</text>
  <text x="836" y="430" text-anchor="middle" fill="#22c55e" opacity="0.2" font-family="monospace" font-size="7">MOUNT</text>
  <line x1="600" y1="600" x2="700" y2="550" stroke="#a0a0a0" opacity="0.05" stroke-width="0.5"/>
  <text x="480" y="620" fill="#a0a0a0" opacity="0.1" font-family="monospace" font-size="7">~/.ssh</text>
  <line x1="1050" y1="550" x2="1100" y2="570" stroke="#a0a0a0" opacity="0.05" stroke-width="0.5"/>
  <text x="1060" y="590" fill="#a0a0a0" opacity="0.1" font-family="monospace" font-size="7">/etc/passwd</text>
  <line x1="550" y1="480" x2="480" y2="500" stroke="#a0a0a0" opacity="0.05" stroke-width="0.5"/>
  <text x="430" y="505" fill="#a0a0a0" opacity="0.1" font-family="monospace" font-size="7">.env</text>
"""))

# ──────────────────────────────────────────────
# SECURITY: security-credentials — key + terminal
# ──────────────────────────────────────────────
svg("security-credentials", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Lock icon -->
  <rect x="250" y="320" width="120" height="100" rx="10" fill="none" stroke="#f97316" opacity="0.12" stroke-width="2"/>
  <path d="M270 320 L270 280 Q270 240 310 240 Q350 240 350 280 L350 320" fill="none" stroke="#f97316" opacity="0.12" stroke-width="2"/>
  <circle cx="310" cy="360" r="15" fill="none" stroke="#f97316" opacity="0.15" stroke-width="1.5"/>
  <rect x="305" y="370" width="10" height="20" rx="2" fill="#f97316" opacity="0.15"/>
  <!-- Shield next to it -->
  <path d="M420 280 L500 320 L500 470 Q500 550 460 590 Q420 550 420 470 L420 320 Z" fill="none" stroke="#22c55e" opacity="0.1" stroke-width="1.5"/>
  <!-- Terminal on right -->
  <rect x="750" y="230" width="720" height="400" rx="10" fill="#0a0a0a" stroke="#f97316" opacity="0.06" stroke-width="1"/>
  <circle cx="775" cy="255" r="5" fill="#ef4444" opacity="0.5"/>
  <circle cx="795" cy="255" r="5" fill="#eab308" opacity="0.5"/>
  <circle cx="815" cy="255" r="5" fill="#22c55e" opacity="0.5"/>
  <text x="780" y="295" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="11">$ grep /project /proc/self/mountinfo</text>
  <text x="780" y="325" fill="#e0e0e0" opacity="0.3" font-family="monospace" font-size="11">223 76 0:42 / /project rw,relatime - overlay</text>
  <text x="780" y="355" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="11">✓ Only /project is mounted</text>
  <text x="780" y="395" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="11">$ ▊</text>
"""))

# ──────────────────────────────────────────────
# SECURITY: security-proof — terminal verification
# ──────────────────────────────────────────────
svg("security-proof", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <rect x="250" y="180" width="1172" height="520" rx="10" fill="#0a0a0a" stroke="#f97316" opacity="0.06" stroke-width="1"/>
  <circle cx="280" cy="210" r="6" fill="#ef4444" opacity="0.5"/>
  <circle cx="300" cy="210" r="6" fill="#eab308" opacity="0.5"/>
  <circle cx="320" cy="210" r="6" fill="#22c55e" opacity="0.5"/>
  <text x="350" y="215" fill="#a0a0a0" opacity="0.2" font-family="monospace" font-size="10">verification — audit</text>
  <!-- Command outputs -->
  <text x="280" y="265" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$ stat -c '%i %n' /workspace</text>
  <text x="280" y="295" fill="#e0e0e0" opacity="0.35" font-family="monospace" font-size="12">263428 /workspace</text>
  <text x="280" y="325" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$ stat -c '%i %n' /project</text>
  <text x="280" y="355" fill="#e0e0e0" opacity="0.35" font-family="monospace" font-size="12">263429 /project</text>
  <text x="280" y="395" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="12">✓ Different inodes — host not exposed</text>
  <text x="280" y="435" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$ cat /proc/1/cgroup | head -1</text>
  <text x="280" y="465" fill="#e0e0e0" opacity="0.35" font-family="monospace" font-size="12">0::/docker/abc123def456</text>
  <text x="280" y="505" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="12">✓ Running inside Docker container</text>
  <text x="280" y="545" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="12">$</text>
  <rect x="310" y="530" width="8" height="14" fill="#22c55e" opacity="0.5" class="cursor"/>
  <rect x="280" y="580" width="900" height="60" rx="6" fill="#22c55e" fill-opacity="0.03" stroke="#22c55e" opacity="0.08" stroke-width="0.5"/>
  <text x="310" y="618" fill="#22c55e" opacity="0.35" font-family="monospace" font-size="11">SECURITY AUDIT: PASS // 4/4 VERIFICATIONS CONFIRMED</text>
"""))

# ──────────────────────────────────────────────
# AGENTS: agents-hero — three-node network diagram
# ──────────────────────────────────────────────
svg("agents-hero", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Three agent nodes -->
  <circle cx="400" cy="420" r="60" fill="none" stroke="#f97316" opacity="0.15" stroke-width="1.5"/>
  <circle cx="400" cy="420" r="12" fill="#f97316" opacity="0.3" filter="url(#glow)"/>
  <text x="400" y="410" text-anchor="middle" fill="#f97316" opacity="0.4" font-family="monospace" font-size="9">TELEGRAM</text>
  <circle cx="836" cy="300" r="60" fill="none" stroke="#f97316" opacity="0.15" stroke-width="1.5"/>
  <circle cx="836" cy="300" r="12" fill="#f97316" opacity="0.3" filter="url(#glow)"/>
  <text x="836" y="290" text-anchor="middle" fill="#f97316" opacity="0.4" font-family="monospace" font-size="9">HERMES</text>
  <circle cx="1272" cy="420" r="60" fill="none" stroke="#f97316" opacity="0.15" stroke-width="1.5"/>
  <circle cx="1272" cy="420" r="12" fill="#f97316" opacity="0.3" filter="url(#glow)"/>
  <text x="1272" y="410" text-anchor="middle" fill="#f97316" opacity="0.4" font-family="monospace" font-size="9">WHATSAPP</text>
  <!-- Connection lines -->
  <line x1="460" y1="420" x2="776" y2="310" stroke="#f97316" opacity="0.08" stroke-width="1" stroke-dasharray="6 3"/>
  <line x1="896" y1="310" x2="1212" y2="420" stroke="#f97316" opacity="0.08" stroke-width="1" stroke-dasharray="6 3"/>
  <line x1="460" y1="440" x2="1212" y2="440" stroke="#f97316" opacity="0.06" stroke-width="0.5" stroke-dasharray="4 4"/>
  <!-- Small orbit nodes -->
  <circle cx="500" cy="460" r="6" fill="#f97316" fill-opacity="0.06" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <circle cx="1150" cy="460" r="6" fill="#f97316" fill-opacity="0.06" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <circle cx="700" cy="280" r="6" fill="#f97316" fill-opacity="0.06" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <circle cx="960" cy="280" r="6" fill="#f97316" fill-opacity="0.06" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <text x="836" y="530" text-anchor="middle" fill="#a0a0a0" opacity="0.12" font-family="monospace" font-size="9" letter-spacing="4">AUTONOMOUS AGENTS NETWORK</text>
"""))

# ──────────────────────────────────────────────
# BLOG: blog-hero — terminal/document aesthetic
# ──────────────────────────────────────────────
svg("blog-hero", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Stack of papers -->
  <rect x="300" y="220" width="500" height="350" rx="6" fill="#f97316" fill-opacity="0.02" stroke="#f97316" opacity="0.06" stroke-width="0.5" transform="rotate(-3 550 395)"/>
  <rect x="320" y="210" width="500" height="350" rx="6" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.08" stroke-width="0.5" transform="rotate(-1 570 385)"/>
  <rect x="340" y="200" width="500" height="350" rx="6" fill="#f97316" fill-opacity="0.04" stroke="#f97316" opacity="0.1" stroke-width="0.5"/>
  <!-- Document lines -->
  <rect x="380" y="240" width="200" height="8" rx="2" fill="#f97316" opacity="0.15"/>
  <rect x="380" y="260" width="120" height="6" rx="2" fill="#a0a0a0" opacity="0.08"/>
  <rect x="380" y="290" width="420" height="4" rx="2" fill="#a0a0a0" opacity="0.06"/>
  <rect x="380" y="305" width="380" height="4" rx="2" fill="#a0a0a0" opacity="0.06"/>
  <rect x="380" y="320" width="400" height="4" rx="2" fill="#a0a0a0" opacity="0.06"/>
  <rect x="380" y="340" width="200" height="4" rx="2" fill="#a0a0a0" opacity="0.06"/>
  <rect x="380" y="370" width="420" height="4" rx="2" fill="#a0a0a0" opacity="0.06"/>
  <rect x="380" y="385" width="350" height="4" rx="2" fill="#a0a0a0" opacity="0.06"/>
  <code-icon x="380" y="420">
  <rect x="380" y="420" width="420" height="60" rx="4" fill="#0a0a0a" stroke="#f97316" opacity="0.06" stroke-width="0.5"/>
  <text x="400" y="445" fill="#22c55e" opacity="0.3" font-family="monospace" font-size="9">$ git log --oneline --since="2026-01-01"</text>
  <text x="400" y="465" fill="#e0e0e0" opacity="0.2" font-family="monospace" font-size="9">abc1234 Docker sandbox deep-dive</text>
  <!-- Right side: tags -->
  <rect x="1050" y="280" width="160" height="36" rx="18" fill="none" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <text x="1130" y="302" text-anchor="middle" fill="#f97316" opacity="0.2" font-family="monospace" font-size="9">SECURITY</text>
  <rect x="1050" y="330" width="160" height="36" rx="18" fill="none" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <text x="1130" y="352" text-anchor="middle" fill="#f97316" opacity="0.2" font-family="monospace" font-size="9">TELEGRAM</text>
  <rect x="1050" y="380" width="160" height="36" rx="18" fill="none" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <text x="1130" y="402" text-anchor="middle" fill="#f97316" opacity="0.2" font-family="monospace" font-size="9">AGENTS</text>
  <rect x="1050" y="430" width="160" height="36" rx="18" fill="none" stroke="#f97316" opacity="0.08" stroke-width="0.8"/>
  <text x="1130" y="452" text-anchor="middle" fill="#f97316" opacity="0.2" font-family="monospace" font-size="9">DOCKER</text>
"""))

# ──────────────────────────────────────────────
# TELEGRAM: telegram-hero — chat bubble + terminal
# ──────────────────────────────────────────────
svg("telegram-hero", textwrap.dedent("""\
  <rect width="1672" height="941" fill="url(#og)"/>
  <!-- Chat bubble -->
  <rect x="200" y="250" width="340" height="280" rx="16" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.08" stroke-width="1"/>
  <path d="M200 480 L230 520 L260 480" fill="#f97316" fill-opacity="0.03" stroke="#f97316" opacity="0.08" stroke-width="1"/>
  <circle cx="240" cy="280" r="16" fill="#f97316" opacity="0.12" filter="url(#glow)"/>
  <text x="240" y="284" text-anchor="middle" fill="#f97316" opacity="0.5" font-family="monospace" font-size="9">H</text>
  <text x="275" y="286" fill="#a0a0a0" opacity="0.3" font-family="monospace" font-size="10">Hermes Agent</text>
  <text x="275" y="300" fill="#a0a0a0" opacity="0.15" font-family="monospace" font-size="8">online</text>
  <!-- Chat messages -->
  <rect x="260" y="320" width="240" height="30" rx="6" fill="#f97316" fill-opacity="0.06"/>
  <text x="280" y="339" fill="#e0e0e0" opacity="0.3" font-family="monospace" font-size="8">Analyze this error log</text>
  <rect x="230" y="360" width="280" height="50" rx="6" fill="#22c55e" fill-opacity="0.04" stroke="#22c55e" opacity="0.06" stroke-width="0.5"/>
  <text x="250" y="380" fill="#22c55e" opacity="0.35" font-family="monospace" font-size="8">✓ Error found at line 142:</text>
  <text x="250" y="395" fill="#22c55e" opacity="0.25" font-family="monospace" font-size="7">NullReferenceException — fixed</text>
  <rect x="260" y="420" width="200" height="30" rx="6" fill="#f97316" fill-opacity="0.06"/>
  <text x="280" y="439" fill="#e0e0e0" opacity="0.3" font-family="monospace" font-size="8">Deploy the fix</text>
  <!-- Terminal on right -->
  <rect x="750" y="200" width="700" height="420" rx="10" fill="#0a0a0a" stroke="#f97316" opacity="0.06" stroke-width="1"/>
  <circle cx="775" cy="225" r="6" fill="#ef4444" opacity="0.5"/>
  <circle cx="795" cy="225" r="6" fill="#eab308" opacity="0.5"/>
  <circle cx="815" cy="225" r="6" fill="#22c55e" opacity="0.5"/>
  <text x="780" y="270" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="11">$ hermes telegram start</text>
  <text x="780" y="300" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="11">✓ Gateway initialized @HermesAgentBot</text>
  <text x="780" y="340" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="11">Listening for messages ...</text>
  <text x="780" y="370" fill="#e0e0e0" opacity="0.25" font-family="monospace" font-size="11">[12:34] @user: Analyze this error log</text>
  <text x="780" y="400" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="11">→ Spawning agent session ...</text>
  <text x="780" y="430" fill="#22c55e" opacity="0.4" font-family="monospace" font-size="11">✓ Fix deployed to production</text>
  <text x="780" y="460" fill="#22c55e" opacity="0.5" font-family="monospace" font-size="11">$ ▊</text>
"""))

# ──────────────────────────────────────────────
# Write all SVGs
# ──────────────────────────────────────────────
outdir = "/project/landing-page-v3/public/images"
os.makedirs(outdir, exist_ok=True)

for name, content in sorted(SVGS.items()):
    path = os.path.join(outdir, f"{name}.svg")
    with open(path, "w") as f:
        f.write(content)
    size = os.path.getsize(path)
    print(f"✓ {name}.svg — {size/1024:.1f} KB")

print(f"\nTotal: {len(SVGS)} SVGs generated")