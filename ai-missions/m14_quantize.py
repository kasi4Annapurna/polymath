# Mission 14: squeeze weights into fewer bits.
import numpy as np
rng = np.random.default_rng(0)
w = rng.normal(0, 0.02, 100000)
for bits in [8, 4, 2]:
    qmax = 2 ** (bits - 1) - 1
    scale = np.abs(w).max() / qmax
    back = np.clip(np.round(w / scale), -qmax - 1, qmax) * scale
    err = np.sqrt(np.mean((w - back) ** 2)) / w.std()
    print(f"{bits}-bit: {32 // bits:2d}x smaller than float32, relative error {err:.3f}")
# CHALLENGE: set w[0] = 1.0 (one outlier). Why does every error jump?
