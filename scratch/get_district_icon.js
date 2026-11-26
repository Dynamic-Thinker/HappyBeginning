import https from 'https';

https.get("https://play.google.com/store/apps/details?id=com.zomato.district", { headers: { "User-Agent": "Mozilla/5.0" } }, res => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    const iconMatch = data.match(/<meta property="og:image" content="([^"]+)"/);
    console.log("og:image:", iconMatch ? iconMatch[1] : null);
    const imgMatches = data.match(/https:\/\/play-lh\.googleusercontent\.com\/[^"'\s]+/g);
    console.log("play store images:", imgMatches ? imgMatches.slice(0, 5) : null);
  });
});
