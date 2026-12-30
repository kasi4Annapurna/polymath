# Mission 4: watch a model memorize noise.
import numpy as np
rng = np.random.default_rng(0)
f = lambda x: np.sin(3 * x)
x_train = np.linspace(-1, 1, 15)
y_train = f(x_train) + rng.normal(0, 0.2, 15)
x_val = rng.uniform(-1, 1, 200)
y_val = f(x_val) + rng.normal(0, 0.2, 200)
for degree in [1, 3, 5, 9, 14]:
    c = np.polynomial.Polynomial.fit(x_train, y_train, degree)
    tr = np.mean((c(x_train) - y_train) ** 2)
    va = np.mean((c(x_val) - y_val) ** 2)
    print(f"degree {degree:2d}  train {tr:.4f}  validation {va:.4f}")
# CHALLENGE: use 200 training points instead of 15. What happens to degree 14?
