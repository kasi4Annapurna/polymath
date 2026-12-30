# Mission 7: inspect the GPT before training it.
import math, torch
from tinygpt import GPT, encode, DEVICE
m = GPT().to(DEVICE)
x = torch.tensor([encode("hello world")], device=DEVICE)
print("input shape :", tuple(x.shape))
print("output shape:", tuple(m(x).shape), "= (batch, tokens, vocabulary)")
print("parameters  :", sum(p.numel() for p in m.parameters()))
print("loss of a blind guess over 256 bytes is about", round(math.log(256), 2))
# CHALLENGE: open tinygpt.py, double LAYERS, predict the new parameter count.
