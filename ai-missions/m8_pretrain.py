# Mission 8: pretraining. Put your own text in data.txt (bigger is better).
import os, torch, torch.nn.functional as F
from tinygpt import GPT, encode, generate, BLOCK, DEVICE
if os.path.exists("data.txt"):
    text = open("data.txt", encoding="utf-8").read()
else:
    facts = ["A neuron multiplies inputs by weights and adds a bias.",
             "Gradient descent moves weights to lower the loss.",
             "Attention lets each token look at earlier tokens.",
             "A transformer stacks attention and small networks.",
             "Pretraining means predicting the next token."]
    text = "\n".join(facts * 100)
ids = torch.tensor(encode(text))
cut = int(len(ids) * 0.9)
train, val = ids[:cut], ids[cut:]

def batch(src):
    i = torch.randint(len(src) - BLOCK - 1, (32,)).tolist()
    x = torch.stack([src[j:j + BLOCK] for j in i])
    y = torch.stack([src[j + 1:j + BLOCK + 1] for j in i])
    return x.to(DEVICE), y.to(DEVICE)

def loss_on(src):
    x, y = batch(src)
    return F.cross_entropy(model(x).flatten(0, 1), y.flatten())

model = GPT().to(DEVICE)
opt = torch.optim.AdamW(model.parameters(), lr=3e-3)
for step in range(301):
    loss = loss_on(train)
    opt.zero_grad(); loss.backward()
    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    opt.step()
    if step % 50 == 0:
        with torch.no_grad():
            print(f"step {step:3d}  train {loss.item():.3f}  val {loss_on(val).item():.3f}")
torch.save(model.state_dict(), "pretrained.pt")
print("sample:", generate(model.eval(), "Attention "))
# NOTE: the built-in text repeats, so val looks too good. Why? Then use real text.
