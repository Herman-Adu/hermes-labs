"""Fix corrupted auth headers in kie.ts — replace literal '***' with 'Bearer'."""
path = "/project/landing-page-v3/src/lib/kie.ts"
with open(path) as f:
    content = f.read()

count = content.count("***")
# The corrupted pattern: `*** ${apiKey}` → should be `Bearer ${apiKey}`
# But `***` is literal asterisks
fixed = content.replace("*** ${apiKey}", "Bearer ${apiKey}")

with open(path, "w") as f:
    f.write(fixed)

print(f"Fixed {count} occurrence(s): *** ${apiKey} → Bearer ${apiKey}")

# Verify
with open(path) as f:
    for i, line in enumerate(f, 1):
        if "Authorization" in line:
            print(f"  Line {i}: {line.rstrip()[:80]}")