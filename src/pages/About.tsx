import { Layout } from "@/components/layout/Layout";
import { useTranslation } from "react-i18next";
import { Shield, Lock, Zap, CheckCircle2, Download } from "lucide-react";

const About = () => {
  const { t } = useTranslation();

  return (
    <Layout
      title={t('about.pageTitle', 'About Secure PDF Editor - Privacy-First PDF Editing')}
      description={t('about.pageDescription', 'Learn about our privacy-first PDF editor that runs entirely in your browser with no uploads required.')}
      keywords={t('about.pageKeywords', 'secure pdf editor, privacy pdf editor, client-side pdf editing, no upload pdf editor, secure pdf tools')}
    >
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container-wide">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl mb-6">
              {t('about.title', 'About Secure PDF Editor')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('about.subtitle', 'A Free, Privacy-First PDF Editor Built for the Modern Web')}
            </p>
          </div>
        </div>
      </section>

      {/* Core Principle */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              {t('about.principle.title', 'Your Documents Should Never Leave Your Device')}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t('about.principle.description', 'Unlike traditional online PDF editors that require file uploads to remote servers, our editor runs entirely in your browser using client-side processing. This means your PDFs are edited locally on your computer — not stored, scanned, logged, or transmitted anywhere.')}
            </p>
            
            <div className="grid gap-6 md:grid-cols-4">
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <span className="font-semibold text-foreground">{t('about.noUploads', 'No uploads')}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <Lock className="h-6 w-6" />
                </div>
                <span className="font-semibold text-foreground">{t('about.noTracking', 'No tracking')}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <span className="font-semibold text-foreground">{t('about.noAccounts', 'No accounts')}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <span className="font-semibold text-foreground">{t('about.noCompromises', 'No compromises')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built This */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
              {t('about.why.title', 'Why We Built This PDF Editor')}
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-foreground">
                {t('about.why.problem', 'Most “free” PDF editors come with hidden costs:')}
              </p>
              
              <ul className="grid gap-4 sm:grid-cols-2">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span>{t('about.why.mandatoryUploads', 'Mandatory file uploads')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span>{t('about.why.serverProcessing', 'Server-side processing')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span>{t('about.why.dataRetention', 'Data retention risks')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                  <span>{t('about.why.paywalls', 'Paywalls for basic features')}</span>
                </li>
              </ul>
              
              <p className="text-lg text-foreground mt-6">
                {t('about.why.solution', 'We built Secure PDF Editor to be different. Our goal is to provide root-level PDF editing capabilities — the same depth of control found in professional desktop software — while maintaining maximum security, transparency, and performance.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client-Side Processing */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
              {t('about.clientSide.title', '100% Client-Side PDF Processing')}
            </h2>
            
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {t('about.clientSide.everyEdit', 'Every edit happens locally in your browser.')}
                </h3>
                
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{t('about.clientSide.noUploads', 'Your files are never uploaded')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{t('about.clientSide.noStorage', 'No server storage')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{t('about.clientSide.noCloud', 'No cloud processing')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{t('about.clientSide.noCollection', 'No data collection')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{t('about.clientSide.noAnalytics', 'No analytics tracking your documents')}</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-card border border-border rounded-2xl p-6">
                <h4 className="font-semibold text-foreground mb-4">
                  {t('about.clientSide.idealFor', 'This approach makes Secure PDF Editor ideal for:')}
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{t('about.clientSide.legal', 'Legal documents')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{t('about.clientSide.contracts', 'Contracts')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{t('about.clientSide.financial', 'Financial files')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{t('about.clientSide.personal', 'Personal records')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{t('about.clientSide.confidential', 'Confidential business PDFs')}</span>
                  </li>
                </ul>
                <p className="mt-4 text-muted-foreground">
                  {t('about.clientSide.ifYouCanOpen', 'If you can open the PDF, you can edit it — securely.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
              {t('about.different.title', 'What Makes Secure PDF Editor Different')}
            </h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              <div className="feature-card">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">
                    {t('about.different.privacy.title', 'Privacy by Design')}
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  {t('about.different.privacy.description', 'We do not collect, store, or inspect your files. There is no backend file handling, ever.')}
                </p>
              </div>
              
              <div className="feature-card">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">
                    {t('about.different.fast.title', 'Fast & Lightweight')}
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  {t('about.different.fast.description', 'Because there are no uploads or server round-trips, edits are instant — even for multi-page PDFs.')}
                </p>
              </div>
              
              <div className="feature-card">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">
                    {t('about.different.root.title', 'Root-Level Editing')}
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  {t('about.different.root.description', 'Edit text, objects, layout, and structure directly, not just annotations or overlays.')}
                </p>
              </div>
              
              <div className="feature-card">
                <div className="flex items-center gap-3 mb-4">
                  <Download className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">
                    {t('about.different.free.title', 'Truly Free')}
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  {t('about.different.free.description', 'No trials. No watermarks. No hidden premium lockouts for basic editing.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Tool Is For */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
              {t('about.who.title', 'Who This Tool Is For')}
            </h2>
            
            <p className="text-lg text-muted-foreground text-center mb-8">
              {t('about.who.description', 'Secure PDF Editor is built for users who care about control and confidentiality, including:')}
            </p>
            
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.who.professionals', 'Professionals')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('about.who.professionalsDesc', 'Handling sensitive documents')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.who.freelancers', 'Freelancers')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('about.who.freelancersDesc', 'And remote workers')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.who.developers', 'Developers')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('about.who.developersDesc', 'And technical users')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.who.students', 'Students')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('about.who.studentsDesc', 'And researchers')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.who.anyone', 'Anyone')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('about.who.anyoneDesc', 'Who wants to edit PDFs without uploading them')}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.who.privacy', 'Privacy Minded')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('about.who.privacyDesc', 'Users who value confidentiality')}
                </p>
              </div>
            </div>
            
            <p className="text-center mt-8 text-lg text-foreground">
              {t('about.who.privacyMatters', 'If privacy matters to you, this tool was made for you.')}
            </p>
          </div>
        </div>
      </section>

      {/* Commitment to Security */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
              {t('about.commitment.title', 'Our Commitment to Security & Transparency')}
            </h2>
            
            <p className="text-lg text-muted-foreground text-center mb-8">
              {t('about.commitment.description', 'We believe trust is earned, not claimed. That’s why:')}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {t('about.commitment.architecture', 'Architecture avoids file uploads entirely')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('about.commitment.architectureDesc', 'Our design ensures your files never leave your device.')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {t('about.commitment.dependencies', 'Minimize external dependencies')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('about.commitment.dependenciesDesc', 'We keep our codebase clean and secure with minimal third-party libraries.')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {t('about.commitment.design', 'Design features with security first, convenience second')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('about.commitment.designDesc', 'We prioritize your privacy over convenience features.')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {t('about.commitment.explain', 'Clearly explain how the editor works')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('about.commitment.explainDesc', 'Transparency helps you understand and trust our approach.')}
                  </p>
                </div>
              </div>
            </div>
            
            <p className="text-center mt-8 text-lg text-foreground">
              {t('about.commitment.trust', 'You don’t have to “trust” us — the design itself protects you.')}
            </p>
          </div>
        </div>
      </section>

      {/* Looking Ahead */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8">
              {t('about.future.title', 'Looking Ahead')}
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              {t('about.future.description', 'Secure PDF Editor is continuously evolving. Our roadmap focuses on:')}
            </p>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.future.performance', 'Improved performance for large PDFs')}
                </h3>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.future.controls', 'Advanced editing controls')}
                </h3>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.future.accessibility', 'Accessibility improvements')}
                </h3>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t('about.future.forever', 'Keeping the tool free and private forever')}
                </h3>
              </div>
            </div>
            
            <p className="mt-8 text-lg text-foreground">
              {t('about.future.believe', 'We believe secure document editing should be a basic right, not a premium feature.')}
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              {t('about.cta.title', 'Start Editing — Instantly and Privately')}
            </h2>
            <p className="text-lg mb-8 opacity-90">
              {t('about.cta.description', "There’s nothing to install and nothing to upload. Just open the editor and start working on your PDF — securely, locally, and for free." )}
            </p>
            <a 
              href="/dashboard" 
              className="inline-flex items-center gap-2 bg-background text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-background/90 transition-colors"
            >
              {t('about.cta.button', 'Open PDF Editor')}
              <Download className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;