import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Suspense, lazy } from "react";
import { Loader2 } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

// Lazy load pages for code splitting
const Index = lazy(() => import("./pages/Index"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Editor = lazy(() => import("./pages/Editor"));
const HowToUse = lazy(() => import("./pages/HowToUse"));
const About = lazy(() => import("./pages/About"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Faq = lazy(() => import("./pages/Faq"));
const Support = lazy(() => import("./pages/Support"));
const AdminComments = lazy(() => import("./pages/AdminComments"));
const Blog = lazy(() => import("./pages/Blog"));
const HowToEditPDFTextOnlineFree = lazy(() => import("./pages/blog/HowToEditPDFTextOnlineFree"));
const PanduanLengkapMengeditTeksPDFOnlineGratis = lazy(() => import("./pages/blog/PanduanLengkapMengeditTeksPDFOnlineGratis"));
const UltimateGuideToPDFEditorsNoUpload = lazy(() => import("./pages/blog/UltimateGuideToPDFEditorsNoUpload"));
const PanduanUtamaEditorPDFTanpaUnggahan = lazy(() => import("./pages/blog/PanduanUtamaEditorPDFTanpaUnggahan"));
const FreePDFEditorsWithoutRegistration = lazy(() => import("./pages/blog/FreePDFEditorsWithoutRegistration"));
const EditorPDFTanpaRegistrasi = lazy(() => import("./pages/blog/EditorPDFTanpaRegistrasi"));
const HowToAddSignaturesToPDFsOnline = lazy(() => import("./pages/blog/HowToAddSignaturesToPDFsOnline"));
const CaraMenambahkanTandaTanganKePDFOnline = lazy(() => import("./pages/blog/CaraMenambahkanTandaTanganKePDFOnline"));
const EditPDFTextWithoutAdobe = lazy(() => import("./pages/blog/EditPDFTextWithoutAdobe"));
const EditTeksPDFTanpaAdobe = lazy(() => import("./pages/blog/EditTeksPDFTanpaAdobe"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

// Loading component for lazy-loaded pages
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="mt-4 text-lg text-muted-foreground">Loading page...</p>
    </div>
  </div>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Index />
                </Suspense>
              }
            />
            <Route
              path="/dashboard"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Dashboard />
                </Suspense>
              }
            />
            <Route
              path="/editor"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Editor />
                </Suspense>
              }
            />
            <Route
              path="/about"
              element={
                <Suspense fallback={<PageLoader />}>
                  <About />
                </Suspense>
              }
            />
            <Route
              path="/how-to-use"
              element={
                <Suspense fallback={<PageLoader />}>
                  <HowToUse />
                </Suspense>
              }
            />
            <Route
              path="/privacy-policy"
              element={
                <Suspense fallback={<PageLoader />}>
                  <PrivacyPolicy />
                </Suspense>
              }
            />
            <Route
              path="/terms-of-service"
              element={
                <Suspense fallback={<PageLoader />}>
                  <TermsOfService />
                </Suspense>
              }
            />
            <Route
              path="/faq"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Faq />
                </Suspense>
              }
            />
            <Route
              path="/blog"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Blog />
                </Suspense>
              }
            />
            <Route
              path="/blog/how-to-edit-pdf-text-online-free"
              element={
                <Suspense fallback={<PageLoader />}>
                  <HowToEditPDFTextOnlineFree />
                </Suspense>
              }
            />
            <Route
              path="/blog/panduan-mengedit-teks-pdf-online-gratis"
              element={
                <Suspense fallback={<PageLoader />}>
                  <PanduanLengkapMengeditTeksPDFOnlineGratis />
                </Suspense>
              }
            />
            <Route
              path="/blog/pdf-editors-no-upload"
              element={
                <Suspense fallback={<PageLoader />}>
                  <UltimateGuideToPDFEditorsNoUpload />
                </Suspense>
              }
            />
            <Route
              path="/blog/editor-pdf-tanpa-upload"
              element={
                <Suspense fallback={<PageLoader />}>
                  <PanduanUtamaEditorPDFTanpaUnggahan />
                </Suspense>
              }
            />
            <Route
              path="/blog/free-pdf-editors-no-registration"
              element={
                <Suspense fallback={<PageLoader />}>
                  <FreePDFEditorsWithoutRegistration />
                </Suspense>
              }
            />
            <Route
              path="/blog/editor-pdf-tanpa-registrasi"
              element={
                <Suspense fallback={<PageLoader />}>
                  <EditorPDFTanpaRegistrasi />
                </Suspense>
              }
            />
            <Route
              path="/blog/how-to-add-signatures-to-pdfs-online"
              element={
                <Suspense fallback={<PageLoader />}>
                  <HowToAddSignaturesToPDFsOnline />
                </Suspense>
              }
            />
            <Route
              path="/blog/cara-menambahkan-tanda-tangan-ke-pdf-online"
              element={
                <Suspense fallback={<PageLoader />}>
                  <CaraMenambahkanTandaTanganKePDFOnline />
                </Suspense>
              }
            />
            <Route
              path="/blog/edit-pdf-text-without-adobe"
              element={
                <Suspense fallback={<PageLoader />}>
                  <EditPDFTextWithoutAdobe />
                </Suspense>
              }
            />
            <Route
              path="/blog/edit-teks-pdf-tanpa-adobe"
              element={
                <Suspense fallback={<PageLoader />}>
                  <EditTeksPDFTanpaAdobe />
                </Suspense>
              }
            />
            <Route
              path="/support"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Support />
                </Suspense>
              }
            />
            <Route
              path="/admin/comments"
              element={
                <Suspense fallback={<PageLoader />}>
                  <AdminComments />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Suspense fallback={<PageLoader />}>
                  <NotFound />
                </Suspense>
              }
            />
          </Routes>
        </BrowserRouter>
        {/* Analytics */}
        <Analytics />
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
