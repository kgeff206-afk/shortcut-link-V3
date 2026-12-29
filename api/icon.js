const sharp = require('sharp');
module.exports = async (req, res) => {
  const s = req.query.s === '512' ? 512 : 192;
  try {
    const host = new URL(String(req.query.u)).hostname;
    const r = await fetch(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=256`);
    if (!r.ok) throw new Error('no icon');
    const png = await sharp(Buffer.from(await r.arrayBuffer()))
      .resize(s, s, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toBuffer();
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 's-maxage=86400');
    res.send(png);
  } catch {
    res.redirect(302, `/icon-${s}.png`);
  }
};
