const notifyIndexNow = async () => {
  const urls = [
    "https://freepdfeditorpro.vercel.app/",
    "https://freepdfeditorpro.vercel.app/dashboard",
    "https://freepdfeditorpro.vercel.app/editor",
    "https://freepdfeditorpro.vercel.app/about",
    "https://freepdfeditorpro.vercel.app/blog",
    "https://freepdfeditorpro.vercel.app/blog/how-to-edit-pdf-text-online-free",
    "https://freepdfeditorpro.vercel.app/blog/panduan-mengedit-teks-pdf-online-gratis",
    "https://freepdfeditorpro.vercel.app/blog/pdf-editors-no-upload",
    "https://freepdfeditorpro.vercel.app/blog/editor-pdf-tanpa-upload",
    "https://freepdfeditorpro.vercel.app/blog/free-pdf-editors-no-registration",
    "https://freepdfeditorpro.vercel.app/blog/editor-pdf-tanpa-registrasi",
    "https://freepdfeditorpro.vercel.app/blog/how-to-add-signatures-to-pdfs-online",
    "https://freepdfeditorpro.vercel.app/blog/cara-menambahkan-tanda-tangan-ke-pdf-online",
    "https://freepdfeditorpro.vercel.app/blog/edit-pdf-text-without-adobe",
    "https://freepdfeditorpro.vercel.app/blog/edit-teks-pdf-tanpa-adobe",
    "https://freepdfeditorpro.vercel.app/how-to-use",
    "https://freepdfeditorpro.vercel.app/privacy-policy",
    "https://freepdfeditorpro.vercel.app/terms-of-service",
    "https://freepdfeditorpro.vercel.app/faq"
  ];

  try {
    // Use the IndexNow API directly instead of the local endpoint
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
      console.log('IndexNow notification sent successfully');
    } else {
      console.error('IndexNow notification failed:', response.statusText);
    }
  } catch (error) {
    console.error('IndexNow notification error:', error);
  }
};

// Run this script after deployment
if (typeof window === 'undefined') {
  // Running in Node.js environment
  notifyIndexNow();
}