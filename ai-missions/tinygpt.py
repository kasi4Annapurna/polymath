# Your own GPT. Missions 7 to 10 import this file.
import os, torch, torch.nn as nn, torch.nn.functional as F
torch.manual_seed(0)
BLOCK, DIM, HEADS, LAYERS = 64, 96, 4, 3
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

def encode(s):            # byte-level tokenizer: any text works
    return list(s.encode("utf-8"))

def decode(ids):
    return bytes(ids).decode("utf-8", errors="replace")

class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.n1, self.n2 = nn.LayerNorm(DIM), nn.LayerNorm(DIM)
        self.qkv = nn.Linear(DIM, 3 * DIM)
        self.out = nn.Linear(DIM, DIM)
        self.mlp = nn.Sequential(nn.Linear(DIM, 4 * DIM), nn.GELU(), nn.Linear(4 * DIM, DIM))

    def forward(self, x):
        B, T, C = x.shape
        q, k, v = (t.view(B, T, HEADS, C // HEADS).transpose(1, 2)
                   for t in self.qkv(self.n1(x)).chunk(3, dim=-1))
        a = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        x = x + self.out(a.transpose(1, 2).reshape(B, T, C))
        return x + self.mlp(self.n2(x))

class GPT(nn.Module):
    def __init__(self):
        super().__init__()
        self.tok, self.pos = nn.Embedding(256, DIM), nn.Embedding(BLOCK, DIM)
        self.blocks = nn.Sequential(*[Block() for _ in range(LAYERS)])
        self.norm, self.head = nn.LayerNorm(DIM), nn.Linear(DIM, 256)

    def forward(self, idx):
        x = self.tok(idx) + self.pos(torch.arange(idx.shape[1], device=idx.device))
        return self.head(self.norm(self.blocks(x)))

def load(path):
    if not os.path.exists(path):
        raise SystemExit(f"{path} not found. Run the earlier mission first.")
    m = GPT().to(DEVICE)
    m.load_state_dict(torch.load(path, map_location=DEVICE))
    return m.eval()

def generate(model, prompt, n=80, stop="\n"):
    ids = encode(prompt)
    new = []
    for _ in range(n):
        with torch.no_grad():
            logits = model(torch.tensor([ids[-BLOCK:]], device=DEVICE))[0, -1]
        nxt = int(logits.argmax())
        if nxt == ord(stop):
            break
        ids.append(nxt)
        new.append(nxt)
    return decode(new)
