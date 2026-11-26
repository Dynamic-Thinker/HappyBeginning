import https from 'https';

https.get('https://www.district.in/', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const icon = d.match(/<link[^>]+rel=["'](?:apple-touch-icon|icon|shortcut icon)["'][^>]+>/gi);
    const ogImage = d.match(/<meta[^>]+property=["']og:image["'][^>]+>/gi);
    console.log('Icons:', icon);
    console.log('og:image:', ogImage);
  });
});
