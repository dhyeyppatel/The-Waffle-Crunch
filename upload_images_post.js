const fs = require('fs');
const { execSync } = require('child_process');

async function uploadImagesPost() {
  const images = [
    'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1558857563-b37103eb4d8a?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1572490122747-3968b75bb8ef?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1558857563-b37103eb4d8a?auto=format&fit=crop&w=600&h=800&q=80',
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&h=400&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80'
  ];

  let urlMap = {};
  if (fs.existsSync('urlMap.json')) {
    urlMap = JSON.parse(fs.readFileSync('urlMap.json'));
  }

  for (let i = 0; i < images.length; i++) {
    const url = images[i];
    if (urlMap[url]) {
      console.log(`Already uploaded: ${url}`);
      continue;
    }

    try {
      console.log(`Downloading ${url}...`);
      const response = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const tempFile = `temp_img_${i}.jpg`;
      fs.writeFileSync(tempFile, buffer);
      
      console.log(`Uploading ${tempFile} via POST...`);
      // Use curl to upload
      const curlCmd = `curl -s -X POST https://ar-hosting.pages.dev/upload -H "Content-Type: multipart/form-data" -F "file=@${tempFile}"`;
      const result = execSync(curlCmd).toString();
      const data = JSON.parse(result);
      if (data.data) {
        urlMap[url] = data.data;
        console.log(`Success: ${data.data}`);
      } else {
        console.log(`Failed upload: ${result}`);
      }
      fs.unlinkSync(tempFile);
    } catch (e) {
      console.log(`Error on ${url}: ${e.message}`);
    }
  }

  fs.writeFileSync('urlMap.json', JSON.stringify(urlMap, null, 2));
  console.log('Finished POST uploading. urlMap.json updated.');
}

uploadImagesPost();
