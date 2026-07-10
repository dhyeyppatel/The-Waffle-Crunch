const fs = require('fs');

async function uploadImages() {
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

  const urlMap = {};

  for (const url of images) {
    try {
      console.log(`Uploading ${url}...`);
      const response = await fetch(`https://ar-hosting.pages.dev/hosturl?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      if (data.data) {
        urlMap[url] = data.data;
        console.log(`Success: ${data.data}`);
      } else {
        console.log(`Failed: ${JSON.stringify(data)}`);
      }
    } catch (e) {
      console.log(`Error on ${url}: ${e.message}`);
    }
  }

  fs.writeFileSync('urlMap.json', JSON.stringify(urlMap, null, 2));
  console.log('Finished uploading. urlMap.json created.');
}

uploadImages();
