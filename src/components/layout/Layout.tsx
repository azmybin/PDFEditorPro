import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Helmet } from "react-helmet-async";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

export const Layout = ({ 
  children, 
  title = "PDFEdit Pro - Free Online PDF Editor | Edit PDF Files in Browser",
  description = "Edit PDF files online for free. No upload, no registration required. Add text, shapes, signatures, and edit existing text directly in your browser. 100% private and secure.",
  keywords = "pdf editor, edit pdf online, free pdf editor, pdf editor no upload, browser pdf editor, add text to pdf, edit pdf text, pdf signature, online pdf tools",
  canonicalUrl
}: LayoutProps) => {
  const fullTitle = title.includes("PDFEdit Pro") ? title : `${title} | PDFEdit Pro`;
  
  return (
    <>
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
        
        {/* Open Graph */}
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="PDFEdit Pro" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        
        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="PDFEdit Pro" />
      </Helmet>
      
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
};
