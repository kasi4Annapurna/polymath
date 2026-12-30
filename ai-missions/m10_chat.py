# Mission 10: chat with your model, give it a tool, then test it honestly.
import ast, operator, sys
from tinygpt import load, generate
OPS = {ast.Add: operator.add, ast.Sub: operator.sub,
       ast.Mult: operator.mul, ast.Div: operator.truediv}

def calc(node):           # safe arithmetic, no eval()
    if isinstance(node, ast.Constant) and type(node.value) in (int, float):
        return node.value
    if isinstance(node, ast.BinOp) and type(node.op) in OPS:
        return OPS[type(node.op)](calc(node.left), calc(node.right))
    raise ValueError

model = load("chat.pt")
def answer(q):
    try:
        return f"{calc(ast.parse(q, mode='eval').body)} (calculator tool)"
    except (ValueError, SyntaxError, ZeroDivisionError):
        return generate(model, f"Q: {q}\nA: ")

tests = [("what is loss", "wrong"), ("12*7", "84"), ("what is a token", "piece"),
         ("define loss", "wrong")]   # last one is phrased differently
score = sum(k in answer(q) for q, k in tests)
print(f"eval: {score}/{len(tests)}")
if sys.stdin.isatty():
    print("Type a question, or quit.")
    while (q := input("you> ").strip()) != "quit":
        if q:
            print("bot>", answer(q))
