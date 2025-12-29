import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { FileText, Upload, FolderOpen, Shield, Zap, Lock } from "lucide-react";
import { toast } from "sonner";

// Validate PDF file size
const validatePdfSize = (file: File, maxSize: number = 10 * 1024 * 1024): boolean => {
  return file.size <= maxSize;
};

// Convert file to base64 with size validation
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (file.size > 50 * 1024 * 1024) { // 50MB hard limit
      reject(new Error("File too large"));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
};

const Dashboard = () => {
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = useCallback((file: File) => {
    if (file.type !== "application/pdf") {
      toast.error("Please select a valid PDF file");
      return;
    }

    // Check file size (limit to 10MB as mentioned in the UI)
    if (!validatePdfSize(file, 10 * 1024 * 1024)) { // 10MB in bytes
      toast.error(`File size exceeds the maximum limit of 10MB. Your file is ${(file.size / (1024 * 1024)).toFixed(2)}MB. Large files may cause performance issues.`);
      return;
    }

    // Show loading indicator
    toast.loading("Processing PDF file...");

    // Store file in local storage as base64 (accessible across tabs)
    fileToBase64(file)
      .then(base64 => {
        localStorage.setItem("pdfFile", base64);
        localStorage.setItem("pdfFileName", file.name);
        toast.dismiss(); // Remove loading toast
        toast.success(`Loaded: ${file.name}`);
        // Navigate to editor in same tab
        window.location.href = "/editor";
      })
      .catch(error => {
        toast.dismiss(); // Remove loading toast
        toast.error("Failed to read the PDF file. The file may be corrupted or too large.");
      });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  return (
    <Layout
      title="Load PDF file - PDFEdit Pro"
      description="Load your PDF file to start editing. No upload to servers, everything happens locally in your browser."
    >
      <section className="section">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              {t('dashboard.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('dashboard.subtitle')}
            </p>
          </div>

          {/* Upload Area */}
          <div className="mx-auto max-w-2xl">
            <label
              htmlFor="pdf-upload"
              className={`
                relative flex flex-col items-center justify-center
                min-h-[300px] rounded-2xl border-2 border-dashed
                cursor-pointer transition-all duration-300
                ${isDragging
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-border bg-card hover:border-primary/50 hover:bg-secondary/50"
                }
              `}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <input
                id="pdf-upload"
                type="file"
                accept="application/pdf"
                className="sr-only"
                onChange={handleInputChange}
              />

              <div className="flex flex-col items-center gap-4 p-8">
                <div className={`
                  flex h-20 w-20 items-center justify-center rounded-2xl
                  transition-all duration-300
                  ${isDragging ? "bg-primary text-primary-foreground scale-110" : "bg-primary/10 text-primary"}
                `}>
                  {isDragging ? (
                    <FolderOpen className="h-10 w-10" />
                  ) : (
                    <Upload className="h-10 w-10" />
                  )}
                </div>

                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground mb-1">
                    {isDragging ? t('dashboard.dragDrop') : t('dashboard.dragDrop')}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t('dashboard.dragDrop')}
                  </p>
                  <Button variant="outline" className="pointer-events-none">
                    <FileText className="h-4 w-4 mr-2" />
                    {t('dashboard.selectFile')}
                  </Button>
                </div>
              </div>
            </label>

            {/* Security Info */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{t('benefits.noUpload')}</p>
                  <p className="text-xs text-muted-foreground">{t('benefits.clientSide')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{t('trust.instant')}</p>
                  <p className="text-xs text-muted-foreground">{t('benefits.offline')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{t('trust.encrypted')}</p>
                  <p className="text-xs text-muted-foreground">{t('benefits.gdpr')}</p>
                </div>
              </div>
            </div>

            {/* Supported Formats */}
            <div className="mt-8 text-center text-sm text-muted-foreground">
              <p>{t('dashboard.supportedFormats')}</p>
              <p className="mt-2 text-sm text-warning">
                {t('dashboard.singlePageNote', 'Note: This tool works with single-page PDFs. Multi-page PDFs will only load the first page.')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;