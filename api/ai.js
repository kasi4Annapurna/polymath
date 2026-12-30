module.exports = async function ai(req, res) {
  res.setHeader("Content-Type", "application/json");
  if (!process.env.WIRESEAL_API_KEY) { res.statusCode = 503; return res.end(JSON.stringify({ error: "AI key not configured" })); }
  res.end(JSON.stringify({ ok: true }));
};
