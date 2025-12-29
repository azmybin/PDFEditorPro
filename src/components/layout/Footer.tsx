import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FileText, Shield, Lock, Zap } from "lucide-react";

export const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-wide py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <FileText className="h-5 w-5" />
              </div>
              <span>PDFEdit Pro</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-success" />
                <span>{t('benefits.noUpload')}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock className="h-4 w-4 text-success" />
                <span>{t('benefits.clientSide')}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Zap className="h-4 w-4 text-warning" />
                <span>{t('trust.instant')}</span>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t('footer.product')}</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('common.openPdfEditor')}
                </Link>
              </li>
              <li>
                <Link to="/how-to-use" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('nav.howToUse')}
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground">{t('features.editText.title')}</span>
              </li>
              <li>
                <span className="text-muted-foreground">{t('features.shapes.title')}</span>
              </li>
              <li>
                <span className="text-muted-foreground">{t('features.signatures.title')}</span>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t('nav.howToUse')}</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/how-to-use" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('common.learnMore')}
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground">Video Tutorials</span>
              </li>
              <li>
                <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('nav.faq')}
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-muted-foreground hover:text-foreground transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t('footer.legal')}</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('nav.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t('nav.terms')}
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground">Cookie Policy</span>
              </li>
              <li>
                <span className="text-muted-foreground">{t('benefits.gdpr')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              {t('footer.copyright')}
            </p>
            <p className="text-xs text-muted-foreground">
              {t('footer.tagline')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};