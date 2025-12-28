import { Layout } from "@/components/layout/Layout";

const TermsOfService = () => {
  return (
    <Layout
      title="Terms of Service - PDFEdit Pro"
      description="Read the terms and conditions for using PDFEdit Pro, a free browser-based PDF editor."
      keywords="pdf editor terms, terms of service, pdf editing terms and conditions"
    >
      <section className="section">
        <div className="container-narrow">
          <article className="prose prose-slate max-w-none">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8">
              Terms of Service
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="space-y-8 text-foreground">
              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using PDFEdit Pro ("the Service"), you agree to be bound by these 
                  Terms of Service. If you do not agree to these terms, please do not use the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
                <p className="text-muted-foreground leading-relaxed">
                  PDFEdit Pro is a free, browser-based PDF editing tool that allows users to edit 
                  PDF files directly in their web browser. All processing is done locally on your 
                  device. The Service is provided "as is" without any guarantees or warranties.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Use of the Service</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You agree to use the Service only for lawful purposes. You may not:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Use the Service to edit documents you don't have permission to modify</li>
                  <li>Attempt to reverse engineer or copy our software</li>
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Upload malicious files or attempt to exploit vulnerabilities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Service, including its design, features, and code, is owned by PDFEdit Pro 
                  and protected by copyright and other intellectual property laws. You retain all 
                  rights to your own documents and content.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. User Content</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You are solely responsible for any documents you edit using the Service. We do not 
                  access, view, or store your files. You must ensure you have the right to edit any 
                  documents you process using the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Disclaimer of Warranties</h2>
                <p className="text-muted-foreground leading-relaxed">
                  THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT ANY WARRANTIES OF ANY 
                  KIND, EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, 
                  ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  IN NO EVENT SHALL PDFEDIT PRO BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, 
                  CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE 
                  SERVICE. THIS INCLUDES, WITHOUT LIMITATION, DAMAGES FOR LOSS OF PROFITS, DATA, 
                  OR OTHER INTANGIBLE LOSSES.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to indemnify and hold harmless PDFEdit Pro from any claims, damages, 
                  losses, or expenses arising from your use of the Service or violation of these 
                  Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Modifications to Service</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify, suspend, or discontinue the Service at any time 
                  without notice. We may also modify these Terms at any time. Continued use of the 
                  Service after any changes constitutes acceptance of the new Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">10. Third-Party Links and Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Service may contain links to third-party websites or services. We are not 
                  responsible for the content, privacy policies, or practices of any third-party 
                  sites or services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">11. Advertising</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Service may display advertisements from third-party advertising networks. 
                  These ads may be targeted based on information collected by the advertising 
                  networks. We are not responsible for the content of these advertisements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">12. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with applicable 
                  laws, without regard to conflict of law principles.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">13. Severability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If any provision of these Terms is found to be unenforceable, the remaining 
                  provisions will continue in full force and effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">14. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us through 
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

export default TermsOfService;
