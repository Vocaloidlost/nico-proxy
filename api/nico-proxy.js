export default async function handler(req, res) {
  const target = req.query.url;

  if (!target || !/^https:\/\/ext\.nicovideo\.jp\//.test(target)) {
    res.status(400).json({ error: 'invalid target' });
    return;
  }

  try {
    const upstream = await fetch(target, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const text = await upstream.text();

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(upstream.status).send(text);
  } catch (e) {
    res.status(502).json({ error: String(e) });
  }
}
