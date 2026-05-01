const https = require('https');
const fs = require('fs');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, function(response) {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // Handle redirects
        download(response.headers.location, dest).then(resolve).catch(reject);
      } else {
        response.pipe(file);
        file.on('finish', function() {
          file.close(resolve);
        });
      }
    }).on('error', function(err) {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function run() {
  console.log("Downloading images...");
  try {
    await download('https://picsum.photos/seed/ksub/1920/1080', 'public/banner.jpg');
    await download('https://picsum.photos/seed/ksun1/800/600', 'public/news1.jpg');
    await download('https://picsum.photos/seed/ksun2/800/600', 'public/news2.jpg');
    await download('https://picsum.photos/seed/ksun3/800/600', 'public/news3.jpg');
    console.log("Done downloading images.");
  } catch (err) {
    console.error(err);
  }
}
run();