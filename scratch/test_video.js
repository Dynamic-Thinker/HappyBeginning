const https = require('https');

https.get('https://www.instagram.com/reel/DWgCnjJDoib/', {
  headers: {
    'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
  }
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const videoMatch = data.match(/og:video["'] content=["']([^"']+)["']/);
    const videoSecureMatch = data.match(/og:video:secure_url["'] content=["']([^"']+)["']/);
    console.log('Video:', videoMatch ? videoMatch[1] : 'null');
    console.log('Secure Video:', videoSecureMatch ? videoSecureMatch[1] : 'null');
    
    // Also look for mp4 inside html
    const mp4Matches = data.match(/https:[^"'\\]+\.mp4[^"'\\]*/g);
    console.log('MP4 matches:', mp4Matches ? mp4Matches.slice(0, 3) : 'none');
  });
});
