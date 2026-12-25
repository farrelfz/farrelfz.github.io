import { lazy } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LazyMotion, MotionConfig } from "framer-motion";
import { Layout } from "@/components/layout/Layout";

// Route-level code splitting — each page becomes its own chunk.
const Index = lazy(() => import("./pages/Index"));
const ResearchPage = lazy(() => import("./pages/Research"));
const ProjectsPage = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const PublicationsPage = lazy(() => import("./pages/PublicationsPage"));
const WritingPage = lazy(() => import("./pages/WritingPage"));
const WritingDetail = lazy(() => import("./pages/WritingDetail"));
const TimelinePage = lazy(() => import("./pages/TimelinePage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const TeachingPage = lazy(() => import("./pages/TeachingPage"));
const LaboratoryPage = lazy(() => import("./pages/LaboratoryPage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const CvPage = lazy(() => import("./pages/CvPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <TooltipProvider>
    <LazyMotion features={() => import("@/lib/motion-features").then((m) => m.domMax)} strict>
      <MotionConfig reducedMotion="user">
        <Sonner />
        {/* basename follows the Vite base: "/" in dev, the Pages subpath in prod */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/teaching" element={<TeachingPage />} />
              <Route path="/laboratory" element={<LaboratoryPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/writing" element={<WritingPage />} />
              <Route path="/writing/:slug" element={<WritingDetail />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/cv" element={<CvPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  </TooltipProvider>
);

export default App;
