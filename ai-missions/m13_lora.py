# Mission 13: LoRA learns a change with far fewer numbers.
import torch
torch.manual_seed(0)
d, r = 64, 4
base = torch.randn(d, d)
target = base + torch.randn(d, 2) @ torch.randn(2, d) * 0.3
A = (torch.randn(r, d) * 0.1).requires_grad_()
B = torch.zeros(d, r, requires_grad=True)
opt = torch.optim.Adam([A, B], lr=0.02)
x = torch.randn(512, d)
for step in range(601):
    loss = ((x @ (base + B @ A).T - x @ target.T) ** 2).mean()
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 150 == 0:
        print(f"step {step:3d}  loss {loss.item():.5f}")
print("full matrix:", d * d, "numbers | LoRA:", A.numel() + B.numel())
# CHALLENGE: set r = 1. The change has rank 2. What happens?
