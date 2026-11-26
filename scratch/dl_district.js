import https from 'https';
import fs from 'fs';

const file = fs.createWriteStream('scratch/district_test.png');
https.get('https://b.zmtcdn.com/data/o2_assets/baff1f0f1d5bdfe2f2e5cd8356cf3e501770368370.png', res => {
  console.log('Status:', res.statusCode, res.headers['content-type']);
  res.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Finished downloading');
  });
});
