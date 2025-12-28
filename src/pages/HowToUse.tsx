import { Layout } from "@/components/layout/Layout";
import { useTranslation } from "react-i18next";
import {
  MousePointer2,
  Edit3,
  Type,
  Square,
  Minus,
  PenTool,
  ZoomIn,
  Download,
  Palette,
  Sliders,
  Move,
  Settings2
} from "lucide-react";

const HowToUse = () => {
  const { t } = useTranslation();

  return (
    <Layout
      title={t('howToUse.pageTitle', 'How to Use PDFEdit Pro - Complete Tutorial Guide')}
      description={t('howToUse.pageDescription', 'Learn how to use PDFEdit Pro to edit PDF files. Complete tutorial with step-by-step instructions for all tools including text editing, shapes, signatures, and more.')}
      keywords={t('howToUse.pageKeywords', 'pdf editor tutorial, how to edit pdf, pdf editing guide, edit pdf text, add signature to pdf, pdf annotation tutorial')}
    >
      {/* Hero */}
      <section className="section" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-6">
              {t('howToUse.title', 'How to Use PDFEdit Pro')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('howToUse.description', 'A complete guide to editing PDF files with our browser-based editor. Learn all the tools and features to become a PDF editing pro.')}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start Steps */}
      <section className="section">
        <div className="container-wide">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            {t('howToUse.steps.title', 'Step-by-Step Guide')}
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((stepNumber) => (
              <article key={stepNumber} className="feature-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground text-lg font-bold mb-4">
                  {stepNumber}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {t(`howToUse.steps.step${stepNumber}.title`, '') || t('howToUse.steps.defaultTitle', 'Step Title')}
                </h3>
                <ul className="space-y-2">
                  {Array.from({ length: 4 }, (_, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        {t(`howToUse.steps.step${stepNumber}.content${i + 1}`, '') || t('howToUse.steps.defaultContent', 'Step content')}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Reference */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <h2 className="text-2xl font-bold text-foreground mb-4 text-center">
            {t('howToUse.tools.title', 'Complete Tools Reference')}
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {t('howToUse.tools.description', 'Master all the editing tools available in PDFEdit Pro. Each tool is designed for specific tasks.')}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              { icon: MousePointer2, name: 'selectTool', shortcut: 'V', description: 'selectToolDescription' },
              { icon: Edit3, name: 'editTextTool', shortcut: 'E', description: 'editTextToolDescription' },
              { icon: Type, name: 'textTool', shortcut: 'T', description: 'textToolDescription' },
              { icon: Square, name: 'rectangleTool', shortcut: 'R', description: 'rectangleToolDescription' },
              { icon: Minus, name: 'lineTool', shortcut: 'L', description: 'lineToolDescription' },
              { icon: PenTool, name: 'signatureTool', shortcut: 'S', description: 'signatureToolDescription' },
              { icon: ZoomIn, name: 'zoomTool', shortcut: 'scrollWheel', description: 'zoomToolDescription' },
            ].map((tool, index) => {
              const ToolIcon = tool.icon;
              return (
                <article
                  key={index}
                  className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                    <ToolIcon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-foreground">
                        {t(`howToUse.tools.${tool.name}`, tool.name)}
                      </h3>
                      <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                        {tool.shortcut}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t(`howToUse.tools.${tool.description}`, tool.description)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Properties Panel */}
      <section className="section">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {t('howToUse.properties.title', 'Properties Panel')}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t('howToUse.properties.description', 'The Properties panel on the right side allows you to customize selected objects in real-time.')}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Move className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t('howToUse.properties.positionTitle', 'Position & Size')}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t('howToUse.properties.positionDescription', 'Set exact X, Y position and Width, Height in pixels')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Sliders className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t('howToUse.properties.opacityTitle', 'Opacity Control')}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t('howToUse.properties.opacityDescription', 'Adjust transparency from 0% to 100%')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Palette className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t('howToUse.properties.colorTitle', 'Color Options')}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t('howToUse.properties.colorDescription', 'Fill color, stroke color, and overlay color for text editing')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Type className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t('howToUse.properties.typographyTitle', 'Typography')}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t('howToUse.properties.typographyDescription', 'Font family, size, weight, style (bold, italic, underline)')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Settings2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t('howToUse.properties.detectionTitle', 'Text Detection Settings')}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t('howToUse.properties.detectionDescription', 'Adjust Line Threshold and Space Threshold for different PDF layouts')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4 overflow-hidden">
              {/* Mock Properties Panel */}
              <div className="bg-editor-sidebar rounded-xl p-4 space-y-4">
                <div className="text-sm font-semibold text-editor-text border-b border-editor-border pb-2">
                  {t('howToUse.properties.panelTitle', 'Properties')}
                </div>

                {/* Position Section */}
                <div className="space-y-2">
                  <div className="text-xs text-editor-text-muted">
                    {t('howToUse.properties.positionSection', 'Position')}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-editor-text-muted w-4">X</span>
                      <div className="flex-1 h-7 bg-editor-bg rounded border border-editor-border px-2 flex items-center">
                        <span className="text-xs text-editor-text">124</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-editor-text-muted w-4">Y</span>
                      <div className="flex-1 h-7 bg-editor-bg rounded border border-editor-border px-2 flex items-center">
                        <span className="text-xs text-editor-text">256</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Size Section */}
                <div className="space-y-2">
                  <div className="text-xs text-editor-text-muted">
                    {t('howToUse.properties.sizeSection', 'Size')}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-editor-text-muted w-4">W</span>
                      <div className="flex-1 h-7 bg-editor-bg rounded border border-editor-border px-2 flex items-center">
                        <span className="text-xs text-editor-text">180</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-editor-text-muted w-4">H</span>
                      <div className="flex-1 h-7 bg-editor-bg rounded border border-editor-border px-2 flex items-center">
                        <span className="text-xs text-editor-text">24</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colors Section */}
                <div className="space-y-2">
                  <div className="text-xs text-editor-text-muted">
                    {t('howToUse.properties.colorsSection', 'Colors')}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-editor-text">
                      {t('howToUse.properties.fillLabel', 'Fill')}
                    </span>
                    <div className="w-6 h-6 rounded border border-editor-border bg-primary" />
                    <span className="text-xs text-editor-text ml-2">
                      {t('howToUse.properties.strokeLabel', 'Stroke')}
                    </span>
                    <div className="w-6 h-6 rounded border border-editor-border bg-foreground" />
                  </div>
                </div>

                {/* Opacity Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-editor-text-muted">
                      {t('howToUse.properties.opacityLabel', 'Opacity')}
                    </span>
                    <span className="text-xs text-editor-text">100%</span>
                  </div>
                  <div className="h-2 bg-editor-bg rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>

                {/* Font Section */}
                <div className="space-y-2">
                  <div className="text-xs text-editor-text-muted">
                    {t('howToUse.properties.typographySection', 'Typography')}
                  </div>
                  <div className="h-7 bg-editor-bg rounded border border-editor-border px-2 flex items-center justify-between">
                    <span className="text-xs text-editor-text">Arial</span>
                    <span className="text-xs text-editor-text-muted">▼</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-7 bg-editor-bg rounded border border-editor-border px-2 flex items-center">
                      <span className="text-xs text-editor-text">16px</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-7 h-7 rounded bg-editor-hover flex items-center justify-center text-xs font-bold text-editor-text">B</div>
                      <div className="w-7 h-7 rounded bg-editor-bg border border-editor-border flex items-center justify-center text-xs italic text-editor-text-muted">I</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="section bg-secondary/30">
        <div className="container-wide">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            {t('howToUse.tips.title', 'Pro Tips')}
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              'keyboardShortcuts',
              'holdShift',
              'scrollToZoom',
              'signatureFonts',
              'adjustTextDetection',
              'overlayColorOverride',
              'multiSelect',
              'escapeToDeselect',
              'deleteKey'
            ].map((tip, index) => (
              <div key={index} className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-2">
                  {t(`howToUse.tips.${tip}Title`, '') || t('howToUse.tips.defaultTitle', 'Tip Title')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`howToUse.tips.${tip}Description`, '') || t('howToUse.tips.defaultDescription', 'Tip description')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HowToUse;
