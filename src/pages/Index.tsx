import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Shield, 
  Zap, 
  Lock, 
  Type, 
  Shapes, 
  PenTool, 
  Move, 
  Download,
  CheckCircle2,
  ArrowRight,
  MousePointer2,
  Edit3
} from "lucide-react";

const Index = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Type,
      title: t('features.editText.title'),
      description: t('features.editText.description')
    },
    {
      icon: Edit3,
      title: t('features.addText.title'),
      description: t('features.addText.description')
    },
    {
      icon: Shapes,
      title: t('features.shapes.title'),
      description: t('features.shapes.description')
    },
    {
      icon: PenTool,
      title: t('features.signatures.title'),
      description: t('features.signatures.description')
    },
    {
      icon: Move,
      title: t('features.panZoom.title'),
      description: t('features.panZoom.description')
    },
    {
      icon: Download,
      title: t('features.download.title'),
      description: t('features.download.description')
    }
  ];

  const benefits = [
    t('benefits.noUpload'),
    t('benefits.noRegistration'),
    t('benefits.clientSide'),
    t('benefits.offline'),
    t('benefits.gdpr'),
    t('benefits.highQuality')
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "PDFEdit Pro",
    "description": "Professional browser-based PDF editor. Edit documents directly in your browser with complete privacy.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Edit existing PDF text",
      "Add new text to PDF",
      "Draw shapes and annotations",
      "Add digital signatures",
      "High-quality PDF export"
    ]
  };

  return (
    <Layout>
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container-wide section">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary animate-fade-in">
              <Shield className="h-4 w-4" />
              <span>{t('hero.badge')}</span>
            </div>
            
            {/* Heading */}
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up">
              {t('hero.title')}{" "}
              <span className="text-gradient">{t('hero.titleHighlight')}</span>
            </h1>
            
            {/* Subheading */}
            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-fade-in-up animate-delay-100">
              {t('hero.subtitle')}
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-200">
              <Button asChild size="lg" className="btn-hero">
                <Link to="/dashboard">
                  <FileText className="h-5 w-5" />
                  {t('common.startEditing')}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="btn-hero-secondary">
                <Link to="/how-to-use">
                  {t('common.learnMore')}
                </Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up animate-delay-300">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-success" />
                <span>{t('trust.encrypted')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-warning" />
                <span>{t('trust.instant')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>{t('trust.noAccount')}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 h-[800px] w-[800px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-1/2 right-0 h-[600px] w-[600px] rounded-full bg-accent/5 blur-3xl" />
        </div>
      </section>

      {/* Ad Space */}
      <section className="border-y border-border bg-muted/30 py-4">
        <div className="container-wide">
          <div className="flex items-center justify-center">
            <div className="flex h-24 w-full max-w-4xl items-center justify-center rounded-lg border-2 border-dashed border-border bg-card text-muted-foreground text-sm">
              Advertisement Space
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" id="features">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              {t('features.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('features.subtitle')}
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article 
                key={feature.title} 
                className="feature-card animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section bg-secondary/30" id="how-it-works">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              {t('howItWorks.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('howItWorks.subtitle')}
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative text-center">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl font-bold shadow-glow">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{t('howItWorks.step1.title')}</h3>
              <p className="text-muted-foreground">
                {t('howItWorks.step1.description')}
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="relative text-center">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl font-bold shadow-glow">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{t('howItWorks.step2.title')}</h3>
              <p className="text-muted-foreground">
                {t('howItWorks.step2.description')}
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="relative text-center">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl font-bold shadow-glow">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{t('howItWorks.step3.title')}</h3>
              <p className="text-muted-foreground">
                {t('howItWorks.step3.description')}
              </p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="btn-hero">
              <Link to="/dashboard">
                {t('common.tryItNow')}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
                {t('benefits.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t('benefits.subtitle')}
              </p>
              
              <ul className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              {/* Mock Editor Preview */}
              <div className="aspect-video rounded-2xl bg-editor-bg border border-border overflow-hidden shadow-2xl">
                {/* Mock Toolbar */}
                <div className="h-10 bg-editor-toolbar border-b border-editor-border flex items-center px-3 gap-2">
                  <div className="flex gap-1">
                    <div className="w-6 h-6 rounded bg-editor-hover flex items-center justify-center">
                      <MousePointer2 className="h-3 w-3 text-editor-text" />
                    </div>
                    <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                      <Edit3 className="h-3 w-3 text-primary" />
                    </div>
                    <div className="w-6 h-6 rounded bg-editor-hover flex items-center justify-center">
                      <Type className="h-3 w-3 text-editor-text" />
                    </div>
                  </div>
                  <div className="w-px h-5 bg-editor-border" />
                  <div className="flex gap-1">
                    <div className="w-6 h-6 rounded bg-editor-hover flex items-center justify-center">
                      <Shapes className="h-3 w-3 text-editor-text" />
                    </div>
                    <div className="w-6 h-6 rounded bg-editor-hover flex items-center justify-center">
                      <PenTool className="h-3 w-3 text-editor-text" />
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <span className="text-xs text-editor-text font-mono">100%</span>
                    <div className="px-2 py-1 rounded bg-primary text-primary-foreground text-xs flex items-center gap-1">
                      <Download className="h-3 w-3" />
                      <span className="hidden sm:inline">{t('common.download')}</span>
                    </div>
                  </div>
                </div>
                
                {/* Mock Canvas Area */}
                <div className="flex h-[calc(100%-2.5rem)]">
                  {/* Mock Page Preview */}
                  <div className="w-16 bg-editor-sidebar border-r border-editor-border p-2 hidden sm:block">
                    <div className="aspect-[3/4] bg-background rounded border border-primary shadow-sm mb-2" />
                    <div className="aspect-[3/4] bg-background rounded border border-border opacity-60" />
                  </div>
                  
                  {/* Mock PDF Canvas */}
                  <div className="flex-1 bg-canvas-bg p-4 flex items-center justify-center">
                    <div className="bg-background rounded shadow-lg w-full max-w-[200px] aspect-[3/4] p-3 relative">
                      {/* Mock PDF Content */}
                      <div className="space-y-2">
                        <div className="h-2 bg-muted rounded w-3/4" />
                        <div className="h-2 bg-muted rounded w-full" />
                        <div className="h-2 bg-muted rounded w-5/6" />
                        <div className="h-4" />
                        <div className="h-2 bg-muted rounded w-full" />
                        <div className="h-2 bg-muted rounded w-4/5" />
                      </div>
                      {/* Mock Annotation */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-primary rounded w-16 h-8 flex items-center justify-center">
                        <span className="text-[8px] text-primary font-medium">{t('editor.tools.signature')}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Mock Properties Panel */}
                  <div className="w-20 bg-editor-sidebar border-l border-editor-border p-2 hidden md:block">
                    <div className="text-[8px] text-editor-text-muted mb-2">{t('editor.properties.title')}</div>
                    <div className="space-y-2">
                      <div className="h-2 bg-editor-hover rounded w-full" />
                      <div className="h-2 bg-editor-hover rounded w-3/4" />
                      <div className="h-3 bg-primary/20 rounded w-full" />
                      <div className="h-2 bg-editor-hover rounded w-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Space */}
      <section className="border-y border-border bg-muted/30 py-4">
        <div className="container-wide">
          <div className="flex items-center justify-center">
            <div className="flex h-24 w-full max-w-4xl items-center justify-center rounded-lg border-2 border-dashed border-border bg-card text-muted-foreground text-sm">
              Advertisement Space
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              {t('cta.title')}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t('cta.subtitle')}
            </p>
            <Button asChild size="lg" className="btn-hero">
              <Link to="/dashboard">
                <FileText className="h-5 w-5" />
                {t('common.openPdfEditor')}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;