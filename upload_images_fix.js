const fs = require('fs');
const { execSync } = require('child_process');

async function uploadFix() {
  const replacements = {
    // Waffle replacements
    'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?auto=format&fit=crop&w=1200&q=80': 'https://images.pexels.com/photos/3780469/pexels-photo-3780469.jpeg',
    'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?auto=format&fit=crop&w=2000&q=80': 'https://images.pexels.com/photos/3780469/pexels-photo-3780469.jpeg',
    'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?auto=format&fit=crop&w=600&q=80': 'https://images.pexels.com/photos/3780469/pexels-photo-3780469.jpeg',
    
    // Bubble Tea replacements
    'https://images.unsplash.com/photo-1558857563-b37103eb4d8a?auto=format&fit=crop&w=600&q=80': 'https://images.pexels.com/photos/4051490/pexels-photo-4051490.jpeg',
    'https://images.unsplash.com/photo-1558857563-b37103eb4d8a?auto=format&fit=crop&w=600&h=800&q=80': 'https://images.pexels.com/photos/4051490/pexels-photo-4051490.jpeg',

    // Shake replacement
    'https://images.unsplash.com/photo-1572490122747-3968b75bb8ef?auto=format&fit=crop&w=600&q=80': 'https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg'
  };

  let urlMap = {};
  if (fs.existsSync('urlMap.json')) {
    urlMap = JSON.parse(fs.readFileSync('urlMap.json'));
  }

  for (const [originalUrl, newUrl] of Object.entries(replacements)) {
    try {
      console.log(`Downloading replacement ${newUrl}...`);
      const response = await fetch(newUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const tempFile = `temp_fix.jpg`;
      fs.writeFileSync(tempFile, buffer);
      
      console.log(`Uploading ${tempFile} via POST for ${originalUrl}...`);
      const curlCmd = `curl -s -X POST https://ar-hosting.pages.dev/upload -H "Content-Type: multipart/form-data" -F "file=@${tempFile}"`;
      const result = execSync(curlCmd).toString();
      const data = JSON.parse(result);
      if (data.data) {
        urlMap[originalUrl] = data.data;
        console.log(`Success: ${data.data}`);
      } else {
        console.log(`Failed upload: ${result}`);
      }
      fs.unlinkSync(tempFile);
    } catch (e) {
      console.log(`Error on ${newUrl}: ${e.message}`);
    }
  }

  fs.writeFileSync('urlMap.json', JSON.stringify(urlMap, null, 2));
  console.log('Finished fix uploading. urlMap.json updated.');
}

uploadFix();
