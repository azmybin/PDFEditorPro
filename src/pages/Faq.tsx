import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Faq = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>PDF Editor FAQ – Common Questions Answered</title>
        <meta name="description" content="Answers to common questions about editing PDFs securely online." />
      </Helmet>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">PDF Editor FAQ</h1>
          <p className="text-xl text-muted-foreground">Common Questions Answered</p>
        </div>

        <div className="space-y-8">
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Is this PDF editor free?</h2>
            <p className="text-muted-foreground">Yes, completely free.</p>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Do you upload my files?</h2>
            <p className="text-muted-foreground">No. Files stay on your device.</p>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Do I need an account?</h2>
            <p className="text-muted-foreground">No signup required.</p>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Is this safe for sensitive documents?</h2>
            <p className="text-muted-foreground">Yes. Client-side processing ensures privacy.</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link 
            to="/dashboard" 
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Our PDF Editor
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Faq;