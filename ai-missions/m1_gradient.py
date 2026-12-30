# Mission 1: a number that learns. Goal: find w so that w*x matches y = 3x.
data = [(1, 3), (2, 6), (3, 9), (4, 12)]
w, lr = 0.0, 0.02
for step in range(41):
    grad = sum(2 * (w * x - y) * x for x, y in data) / len(data)
    w -= lr * grad
    if step % 5 == 0:
        loss = sum((w * x - y) ** 2 for x, y in data) / len(data)
        print(f"step {step:2d}  w={w:.4f}  loss={loss:.6f}")
# CHALLENGE: predict what lr = 0.2 does, THEN try it.
