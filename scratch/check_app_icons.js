import https from 'https';

function checkSite(url) {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      const icons = d.match(/<link[^>]+rel=["'](?:apple-touch-icon|icon|shortcut icon)["'][^>]+>/gi);
      console.log(url, 'Icons:', icons);
    });
  });
}

checkSite('https://www.swiggy.com/');
checkSite('https://www.zomato.com/');
