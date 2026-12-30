# Mission 11: count the work a KV cache saves.
prompt, new = 1000, 200
no_cache = sum(prompt + i for i in range(new))
cache = prompt + (new - 1)
print("token passes without cache:", no_cache)
print("token passes with cache   :", cache)
print("speedup in token passes   :", round(no_cache / cache, 1))
layers, kv_heads, head_dim, bytes_per = 32, 8, 128, 2
mem = 2 * layers * kv_heads * head_dim * bytes_per * (prompt + new)
print("cache size: %.1f MB per conversation" % (mem / 1e6))
# CHALLENGE: set kv_heads = 32 (no grouped-query attention). Predict the memory.
