import { Layout } from "@/components/layout/Layout";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Blog = () => {
  // Complete blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "How to Edit PDF Text Online for Free: Complete 2025 Guide",
      excerpt: "Learn how to edit PDF text online without any cost using our secure, client-side PDF editor. No uploads, no registration required.",
      date: "2025-01-15",
      readTime: "8 min read",
      category: "PDF Editing",
      slug: "how-to-edit-pdf-text-online-free",
      language: "en"
    },
    {
      id: 2,
      title: "Panduan Lengkap Mengedit Teks PDF Online Gratis: Tahun 2025",
      excerpt: "Pelajari cara mengedit teks PDF online tanpa biaya menggunakan editor PDF aman berbasis klien kami. Tidak ada unggahan, tidak perlu registrasi.",
      date: "2025-01-15",
      readTime: "10 min read",
      category: "Pengeditan PDF",
      slug: "panduan-mengedit-teks-pdf-online-gratis",
      language: "id"
    },
    {
      id: 3,
      title: "The Ultimate Guide to PDF Editors That Don't Upload Your Files",
      excerpt: "Discover why client-side PDF processing is crucial for your privacy and security. Learn about the benefits of keeping your documents local.",
      date: "2025-01-12",
      readTime: "10 min read",
      category: "Security",
      slug: "pdf-editors-no-upload",
      language: "en"
    },
    {
      id: 4,
      title: "Panduan Utama Editor PDF yang Tidak Mengunggah File Anda",
      excerpt: "Temukan mengapa pemrosesan PDF berbasis klien sangat penting untuk privasi dan keamanan Anda. Pelajari manfaat menjaga dokumen Anda tetap lokal.",
      date: "2025-01-12",
      readTime: "12 min read",
      category: "Keamanan",
      slug: "editor-pdf-tanpa-upload",
      language: "id"
    },
    {
      id: 5,
      title: "Free PDF Editors Without Registration: Privacy-First Options",
      excerpt: "Explore the best free PDF editors that don't require registration. Keep your documents private while getting professional editing features.",
      date: "2025-01-10",
      readTime: "7 min read",
      category: "Privacy",
      slug: "free-pdf-editors-no-registration",
      language: "en"
    },
    {
      id: 6,
      title: "Editor PDF Gratis Tanpa Registrasi: Pilihan Berfokus Privasi",
      excerpt: "Jelajahi editor PDF gratis terbaik yang tidak memerlukan registrasi. Jaga dokumen Anda tetap pribadi sambil mendapatkan fitur pengeditan profesional.",
      date: "2025-01-10",
      readTime: "9 min read",
      category: "Privasi",
      slug: "editor-pdf-tanpa-registrasi",
      language: "id"
    },
    {
      id: 7,
      title: "How to Add Signatures to PDFs Online Without Uploading",
      excerpt: "Securely add digital signatures to your PDFs without uploading them to any server. Learn different methods and best practices.",
      date: "2025-01-08",
      readTime: "6 min read",
      category: "Signatures",
      slug: "how-to-add-signatures-to-pdfs-online",
      language: "en"
    },
    {
      id: 8,
      title: "Cara Menambahkan Tanda Tangan ke PDF Online Tanpa Mengunggah",
      excerpt: "Tambahkan tanda tangan digital ke PDF Anda secara aman tanpa mengunggahnya ke server mana pun. Pelajari berbagai metode dan praktik terbaik.",
      date: "2025-01-08",
      readTime: "7 min read",
      category: "Tanda Tangan",
      slug: "cara-menambahkan-tanda-tangan-ke-pdf-online",
      language: "id"
    },
    {
      id: 9,
      title: "Edit PDF Text Without Adobe: 5 Best Free Alternatives",
      excerpt: "Tired of Adobe Acrobat's high cost? Discover 5 excellent free alternatives that offer professional PDF editing capabilities.",
      date: "2025-01-05",
      readTime: "9 min read",
      category: "Alternatives",
      slug: "edit-pdf-text-without-adobe",
      language: "en"
    },
    {
      id: 10,
      title: "Edit Teks PDF Tanpa Adobe: 5 Alternatif Gratis Terbaik",
      excerpt: "Lelah dengan biaya tinggi Adobe Acrobat? Temukan 5 alternatif gratis yang sangat baik yang menawarkan kemampuan pengeditan PDF profesional.",
      date: "2025-01-05",
      readTime: "10 min read",
      category: "Alternatif",
      slug: "edit-teks-pdf-tanpa-adobe",
      language: "id"
    }
  ];

  // Filter posts by language
  const englishPosts = blogPosts.filter(post => post.language === 'en');
  const indonesianPosts = blogPosts.filter(post => post.language === 'id');

  return (
    <Layout
      title="PDF Editor Blog - Tips, Tutorials, and Industry Insights"
      description="Learn about PDF editing, security, privacy, and productivity with our comprehensive blog. Get tips and tutorials for PDF Editor Pro."
      keywords="PDF editing blog, PDF editor tutorials, PDF security, PDF privacy, PDF tips"
    >
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container-wide">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
              PDF Editor Blog
            </h1>
            <p className="text-xl text-muted-foreground">
              Tips, tutorials, and insights on PDF editing, security, and productivity
            </p>
          </div>
        </div>
      </section>

      {/* English Blog Posts */}
      <section className="section">
        <div className="container-wide">
          <h2 className="text-3xl font-bold text-foreground mb-8">English Articles</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {englishPosts.map((post) => (
              <article
                key={post.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Indonesian Blog Posts */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <h2 className="text-3xl font-bold text-foreground mb-8">Artikel Bahasa Indonesia</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {indonesianPosts.map((post) => (
              <article
                key={post.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                  >
                    Baca selengkapnya
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              Stay Updated with PDF Editing Tips
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter to receive the latest tutorials, tips, and updates on PDF editing and security.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              Start Editing PDFs
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;