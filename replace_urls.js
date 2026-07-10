const fs = require('fs');

function replaceUrls() {
  if (!fs.existsSync('urlMap.json')) {
    console.error('urlMap.json not found!');
    return;
  }

  const urlMap = JSON.parse(fs.readFileSync('urlMap.json'));
  let html = fs.readFileSync('index.html', 'utf-8');

  let replacementsMade = 0;

  for (const [originalUrl, newUrl] of Object.entries(urlMap)) {
    if (html.includes(originalUrl)) {
      html = html.split(originalUrl).join(newUrl);
      replacementsMade++;
    }
  }

  if (replacementsMade > 0) {
    fs.writeFileSync('index.html', html);
    console.log(`Replaced ${replacementsMade} unique URLs in index.html`);
  } else {
    console.log('No URLs were replaced in index.html.');
  }
}

replaceUrls();
