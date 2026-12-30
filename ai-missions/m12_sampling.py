# Mission 12: temperature and top-p, by hand.
import numpy as np
words = ["cat", "dog", "car", "sky", "the"]
logits = np.array([3.0, 2.5, 1.0, 0.2, -1.0])
def probs(t):
    z = np.exp((logits - logits.max()) / t)
    return z / z.sum()
for t in [0.2, 1.0, 2.0]:
    print(f"T={t}:", dict(zip(words, probs(t).round(2).tolist())))
p = probs(1.0)
order = np.argsort(-p)
keep = order[: np.searchsorted(np.cumsum(p[order]), 0.9) + 1]
print("top-p 0.9 keeps:", [words[i] for i in keep])
# CHALLENGE: which words survive at T=2.0 with the same top-p?
