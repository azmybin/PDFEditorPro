export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { urls } = req.body;
  
  if (!urls || !Array.isArray(urls)) {
    return res.status(400).json({ error: 'Invalid URL list' });
  }

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({
        host: 'freepdfeditorpro.vercel.app',
        key: '3f721297ec084a2e8f339d0786a351bd',
        urlList: urls
      })
    });

    if (response.ok) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(500).json({ error: 'IndexNow API failed' });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}