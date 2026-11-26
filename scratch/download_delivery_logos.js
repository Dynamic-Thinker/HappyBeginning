import https from 'https';
import fs from 'fs';
import path from 'path';

const outDir = 'public/assets/delivery';
fs.mkdirSync(outDir, { recursive: true });

function downloadFile(url, filename) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(path.join(outDir, filename));
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(res.headers.location, filename).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          console.log(`Downloaded ${filename} (${fs.statSync(path.join(outDir, filename)).size} bytes)`);
          resolve();
        });
      });
    });
    req.on('error', err => {
      fs.unlink(path.join(outDir, filename), () => {});
      reject(err);
    });
  });
}

async function main() {
  try {
    await downloadFile('https://b.zmtcdn.com/data/o2_assets/31e648cbaa2ca2fb5fbec1e76710f3821785325659.png', 'zomato.png');
    await downloadFile('https://b.zmtcdn.com/data/o2_assets/f5933b737e01699d35e005b159845f821785325698.svg', 'zomato.svg');
    await downloadFile('https://www.district.in/apple-icon.png?apple-icon.2wztuswjsfqx-.png', 'district.png');
    await downloadFile('https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png', 'swiggy.png');
  } catch (e) {
    console.error('Error:', e);
  }
}

main();
