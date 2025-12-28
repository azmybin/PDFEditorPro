import { Layout } from "@/components/layout/Layout";

const PrivacyPolicy = () => {
  return (
    <Layout
      title="Privacy Policy - PDFEdit Pro"
      description="Learn how PDFEdit Pro protects your privacy. 100% client-side processing means your files never leave your browser."
      keywords="pdf editor privacy, secure pdf editor, private pdf editing, gdpr pdf editor"
    >
      <section className="section">
        <div className="container-narrow">
          <article className="prose prose-slate max-w-none">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8">
              Privacy Policy
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="space-y-8 text-foreground">
              <section>
                <h2 className="text-2xl font-semibold mb-4">Our Privacy Commitment</h2>
                <p className="text-muted-foreground leading-relaxed">
                  PDFEdit Pro is designed with privacy as a core principle. Unlike traditional PDF editors, 
                  we process all your files directly in your web browser. <strong className="text-foreground">Your PDF files are never uploaded 
                  to our servers</strong>. This means we cannot see, access, or store your documents.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>When you open a PDF file, it is loaded directly into your browser's memory</li>
                  <li>All editing operations happen locally on your device</li>
                  <li>When you download the edited PDF, it is generated on your device</li>
                  <li>No file data is transmitted to any external server</li>
                  <li>Closing or refreshing the browser clears all data</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Since we don't process your files on our servers, we collect minimal information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Usage Analytics:</strong> Anonymous, aggregated data about how our website is used (page views, feature usage)</li>
                  <li><strong className="text-foreground">Technical Data:</strong> Browser type, device type, and screen resolution for compatibility purposes</li>
                  <li><strong className="text-foreground">No Personal Data:</strong> We do not require registration, so we collect no personal information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use essential cookies only for basic website functionality. We may use analytics 
                  cookies to understand usage patterns, but these contain no personal information. 
                  You can disable cookies in your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Third-Party Services</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may use the following third-party services:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Analytics:</strong> To understand website usage patterns (anonymized data only)</li>
                  <li><strong className="text-foreground">Advertising:</strong> We may display advertisements from third-party networks</li>
                  <li><strong className="text-foreground">CDN:</strong> To deliver website assets efficiently</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  These services may collect their own data according to their privacy policies. 
                  However, they never have access to your PDF files.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your PDF files are processed entirely within your browser using industry-standard 
                  JavaScript libraries (PDF.js and Fabric.js). The data never leaves your device, 
                  making it impossible for us or any third party to access your documents.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">GDPR Compliance</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our service is designed to be GDPR compliant by default. Since we don't collect 
                  or process personal data from your files, there is no personal data to manage. 
                  For any analytics data we collect, you have the right to request access, correction, 
                  or deletion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Children's Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our service is not directed to children under 13. We do not knowingly collect 
                  any information from children.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this privacy policy from time to time. We will notify you of any 
                  changes by posting the new policy on this page with an updated date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us through 
                  our website.
                </p>
              </section>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
