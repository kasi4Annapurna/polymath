# Mission 6: causal self-attention in plain numpy.
import numpy as np
rng = np.random.default_rng(0)
tokens = ["the", "cat", "sat", "down"]
d = 8
x = rng.normal(size=(len(tokens), d))
Wq, Wk, Wv = (rng.normal(size=(d, d)) for _ in range(3))
Q, K, V = x @ Wq, x @ Wk, x @ Wv
scores = Q @ K.T / np.sqrt(d)
future = np.triu(np.ones_like(scores), k=1).astype(bool)
scores[future] = -np.inf
w = np.exp(scores - scores.max(1, keepdims=True))
w /= w.sum(1, keepdims=True)
print(np.round(w, 2))
print("output shape:", (w @ V).shape)
# CHALLENGE: delete the mask line. Which token can now "cheat"?
