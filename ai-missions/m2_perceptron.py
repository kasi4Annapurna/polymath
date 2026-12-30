# Mission 2: the 1958 perceptron. It learns AND, then fails on XOR.
import numpy as np
X = np.array([[0,0],[0,1],[1,0],[1,1]])
for name, y in [("AND", [0,0,0,1]), ("XOR", [0,1,1,0])]:
    w, b = np.zeros(2), 0.0
    for epoch in range(50):
        wrong = 0
        for x, t in zip(X, y):
            err = t - int(w @ x + b > 0)
            w += err * x
            b += err
            wrong += err != 0
        if wrong == 0:
            break
    print(name, "solved" if wrong == 0 else "FAILED", "after", epoch + 1, "epochs")
# CHALLENGE: add a third input x1*x2 to X. Why does XOR work now?
