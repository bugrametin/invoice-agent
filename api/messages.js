// Vercel serverless function: forwards the agent's model calls to the Anthropic API.
// The API key stays on the server (environment variable), never in the web page.
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   ANTHROPIC_API_KEY  required
//   DEMO_PASSCODE      optional: if set, the page must be opened as https://.../?code=THE_CODE
//   MODEL              optional: defaults to claude-sonnet-5-5

const ALLOWED_TOOLS = new Set([
  'record_extracted_fields', 'get_purchase_order', 'get_goods_receipt', 'get_vendor_master',
  'check_duplicate', 'three_way_match', 'report_security_concern', 'set_invoice_status',
  'create_review_task', 'draft_supplier_email'
]);

module.exports = async (req, res) => {
  if (req.method === 'GET') return res.status(200).json({ ok: true });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set on the server' });

  const code = process.env.DEMO_PASSCODE;
  if (code && req.headers['x-demo-code'] !== code) return res.status(401).json({ error: 'Wrong or missing access code' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { messages, tools } = body;

  // Only this demo's requests are accepted, so the key cannot be used as a general chatbot.
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 40) return res.status(400).json({ error: 'Bad messages' });
  if (!Array.isArray(tools) || tools.length > 12 || !tools.every(t => ALLOWED_TOOLS.has(t && t.name))) return res.status(400).json({ error: 'Bad tools' });
  if (JSON.stringify(body).length > 120000) return res.status(413).json({ error: 'Request too large' });
  const first = messages[0];
  if (first.role !== 'user' || typeof first.content !== 'string' || !first.content.startsWith('You are "Invoice Agent"')) return res.status(400).json({ error: 'Not an Invoice Agent request' });

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: process.env.MODEL || 'claude-sonnet-5-5', max_tokens: 1500, tools, messages })
    });
    const j = await r.json();
    return res.status(r.status).json(j);
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach the Anthropic API: ' + (e && e.message) });
  }
};
