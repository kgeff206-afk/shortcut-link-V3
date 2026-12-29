module.exports = (req, res) => {
  const u = String(req.query.u || '');
  const n = String(req.query.n || 'Shortcut').slice(0, 40);
  if (!/^https?:\/\//i.test(u)) return res.status(400).send('Bad link');
  const start = '/?' + new URLSearchParams({ u, n });
  res.setHeader('Content-Type', 'application/manifest+json');
  res.send(JSON.stringify({
    id: start, start_url: start, scope: '/', name: n, short_name: n,
    display: 'standalone', background_color: '#2447d8', theme_color: '#2447d8',
    icons: [192, 512].map(s => ({ src: '/api/icon?' + new URLSearchParams({ u, s }), sizes: `${s}x${s}`, type: 'image/png' }))
  }));
};
