path = "/project/landing-page-v3/src/lib/kie.ts"
with open(path, "rb") as f:
    raw = f.read()

idx = raw.find(b"***")
print(f"File size: {len(raw)} bytes")
print(f"First '***' at offset: {idx}")

if idx >= 0:
    # Show 60 bytes around it
    start = max(0, idx - 5)
    end = min(len(raw), idx + 60)
    snippet = raw[start:end]
    print(f"Context bytes: {snippet}")
    print(f"Context repr: {snippet!r}")

# Replace the literal three asterisks
fixed = raw.replace(b"*** ${apiKey}", b"Bearer ${apiKey}")
with open(path, "wb") as f:
    f.write(fixed)

count = raw.count(b"***")
new_count = fixed.count(b"***")
print(f"\nBefore: {count} '***' occurrences")
print(f"After:  {new_count} '***' occurrences")
print(f"Bearer count: {fixed.count(b'Bearer')}")