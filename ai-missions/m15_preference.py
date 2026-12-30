# Mission 15: the DPO loss on a toy model with 3 possible answers.
import torch, torch.nn.functional as F
answers = ["helpful", "vague", "rude"]
ref = torch.tensor([0.0, 0.5, 0.0])
logits = ref.clone().requires_grad_()
pairs = [(0, 1), (0, 2), (1, 2)]   # (preferred, rejected)
beta = 1.0
opt = torch.optim.SGD([logits], lr=0.1)
for step in range(101):
    d = F.log_softmax(logits, 0) - F.log_softmax(ref, 0)
    loss = -torch.stack([F.logsigmoid(beta * (d[c] - d[r])) for c, r in pairs]).mean()
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 25 == 0:
        p = F.softmax(logits, 0).tolist()
        print(step, {a: round(v, 2) for a, v in zip(answers, p)})
# CHALLENGE: flip one pair and predict the final ranking.
