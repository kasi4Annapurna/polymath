# Mission 9: turn a text predictor into a question answerer (SFT).
import torch, torch.nn.functional as F
from tinygpt import load, encode, generate, BLOCK, DEVICE
pairs = [("hi", "Hello! Ask me about AI."),
         ("who are you", "I am your tiny model."),
         ("what is a weight", "A number the model learns."),
         ("what is loss", "How wrong the model is."),
         ("what is attention", "Looking at earlier tokens."),
         ("what is a token", "A small piece of text.")]
model = load("pretrained.pt").train()
opt = torch.optim.AdamW(model.parameters(), lr=1e-3)
examples = []
for q, a in pairs:
    prompt = encode(f"Q: {q}\nA: ")
    full = prompt + encode(a + "\n")
    assert len(full) <= BLOCK + 1, "shorten this pair"
    x = torch.tensor([full[:-1]], device=DEVICE)
    y = torch.tensor([full[1:]], device=DEVICE)
    y[0, :len(prompt) - 1] = -100   # score only the answer
    examples.append((x, y))
for epoch in range(120):
    total = 0.0
    for x, y in examples:
        loss = F.cross_entropy(model(x).flatten(0, 1), y.flatten(), ignore_index=-100)
        opt.zero_grad(); loss.backward(); opt.step()
        total += loss.item()
    if epoch % 20 == 0:
        print(f"epoch {epoch:3d}  loss {total / len(examples):.3f}")
torch.save(model.state_dict(), "chat.pt")
model.eval()
for q, _ in pairs:
    print(q, "->", generate(model, f"Q: {q}\nA: "))
# CHALLENGE: add 5 pairs of your own and run again.
