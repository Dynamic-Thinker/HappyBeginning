import fs from 'fs';
import https from 'https';
import path from 'path';

const outDir = 'public/assets/avatars';
fs.mkdirSync(outDir, { recursive: true });

const content = fs.readFileSync('src/data/googleReviews.ts', 'utf8');
const urls = [...content.matchAll(/avatarUrl:\s*"([^"]+)"/g)].map(m => m[1]);
console.log('Found URLs:', urls);

urls.forEach((url, i) => {
  const file = fs.createWriteStream(path.join(outDir, `avatar_${i + 1}.jpg`));
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
    console.log(`Avatar ${i + 1} Status:`, res.statusCode, res.headers['content-type']);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Avatar ${i + 1} saved successfully!`);
    });
  });
});
