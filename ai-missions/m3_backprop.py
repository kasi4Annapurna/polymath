# Mission 3: backprop by hand, checked against a numerical gradient.
import numpy as np
rng = np.random.default_rng(1)
X = np.array([[0,0],[0,1],[1,0],[1,1]], float)
y = np.array([[0],[1],[1],[0]], float)
W1, b1 = rng.normal(0, 1, (2, 8)), np.zeros(8)
W2, b2 = rng.normal(0, 1, (8, 1)), np.zeros(1)

def forward():
    h = np.tanh(X @ W1 + b1)
    p = 1 / (1 + np.exp(-(h @ W2 + b2)))
    loss = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))
    return h, p, loss

def backward(h, p):
    dz = (p - y) / len(X)            # sigmoid + cross-entropy
    dW2, db2 = h.T @ dz, dz.sum(0)
    dh = (dz @ W2.T) * (1 - h ** 2)  # chain rule through tanh
    dW1, db1 = X.T @ dh, dh.sum(0)
    return dW1, db1, dW2, db2

h, p, _ = forward()
analytic = backward(h, p)[0][0, 0]
old, e = W1[0, 0], 1e-5
W1[0, 0] = old + e; up = forward()[2]
W1[0, 0] = old - e; down = forward()[2]
W1[0, 0] = old
print("gradient check:", analytic, "vs", (up - down) / (2 * e))

for step in range(2000):
    h, p, loss = forward()
    for param, g in zip((W1, b1, W2, b2), backward(h, p)):
        param -= 0.5 * g
print("loss", round(float(loss), 4), "predictions", p.round(2).ravel())
# CHALLENGE: remove (1 - h ** 2) and watch the gradient check catch you.
