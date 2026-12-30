# Mission 5: build a tiny BPE tokenizer.
from collections import Counter
text = "low lower lowest new newer newest wide wider widest"
words = [list(w) + ["_"] for w in text.split()]
for n in range(10):
    pairs = Counter(p for w in words for p in zip(w, w[1:]))
    if not pairs:
        break
    (a, b), count = pairs.most_common(1)[0]
    for w in words:
        i = 0
        while i < len(w) - 1:
            if w[i] == a and w[i + 1] == b:
                w[i:i + 2] = [a + b]
            i += 1
    print(f"merge {n + 1}: {a!r} + {b!r}  (seen {count}x)")
print(words)
# CHALLENGE: add your own words and see which pieces get learned first.
