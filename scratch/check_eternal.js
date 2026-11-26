import https from 'https';

https.get("https://www.eternal.com/brand-resources", res => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    const matches = data.match(/https:\/\/[^"'\s]+\.(?:png|svg)/g);
    console.log("matches:", matches);
  });
});
