import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";

import Index from "./pages/Index.tsx";
import CoursePage from "./pages/CoursePage.tsx";
import CourseCategoryPage from "./pages/CourseCategoryPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import ProgrammesPage from "./pages/ProgrammesPage.tsx";
import FacultyPage from "./pages/FacultyPage.tsx";
import PartnersPage from "./pages/PartnersPage.tsx";
import LocationsPage from "./pages/LocationsPage.tsx";
import AdmissionsPage from "./pages/AdmissionsPage.tsx";
import ClientsPage from "./pages/ClientsPage.tsx";
import AgenticAIPage from "./pages/AgenticAIPage.tsx";
import AIStackPage from "./pages/AIStackPage.tsx";
import AIVideoStudioPage from "./pages/AIVideoStudioPage.tsx";
import LLMPlaygroundPage from "./pages/LLMPlaygroundPage.tsx";
import AISongStudioPage from "./pages/AISongStudioPage.tsx";
import ConsultingPage from "./pages/ConsultingPage.tsx";
import SMUPCMLPage from "./pages/SMUPCMLPage.tsx";
import IntroToAIPage from "./pages/IntroToAIPage.tsx";
import FinanceLiteracyPage from "./pages/FinanceLiteracyPage.tsx";
import CertificationVerifyPage from "./pages/CertificationVerifyPage.tsx";
import VirtualCityPage from "./pages/VirtualCityPage.tsx";
import CisspLabPage from "./pages/CisspLabPage.tsx";
import LiveLabsPage from "./pages/LiveLabsPage.tsx";
import AIComputeEconomicsPage from "./pages/AIComputeEconomicsPage.tsx";
import RedHatSubscriptionPage from "./pages/RedHatSubscriptionPage.tsx";
import AIPoweredBusinessAnalyticsPage from "./pages/AIPoweredBusinessAnalyticsPage.tsx";
import AbleProgramPage from "./pages/AbleProgramPage.tsx";
import AdminEnquiriesPage from "./pages/AdminEnquiriesPage.tsx";
import NotFound from "./pages/NotFound.tsx";


const queryClient = new QueryClient();

const AppContent = () => {
  const { i18n } = useTranslation();
  const languageKey = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];

  return (
    <>
      <ScrollToTop />
      
      <Routes key={languageKey}>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/course/professional-certificate-python-automation-data-operations" element={<AbleProgramPage slug="professional-certificate-python-automation-data-operations" />} />
        <Route path="/course/professional-certificate-modern-web-application-development" element={<AbleProgramPage slug="professional-certificate-modern-web-application-development" />} />
        <Route path="/course/certificate-foundational-digital-technology" element={<AbleProgramPage slug="certificate-foundational-digital-technology" />} />
        <Route path="/course/:slug" element={<CoursePage />} />
        <Route path="/courses/:slug" element={<CoursePage />} />
        <Route path="/course-category/:slug" element={<CourseCategoryPage />} />
        <Route path="/programmes/finops" element={<CourseCategoryPage />} />
        <Route path="/agentic-ai-governance" element={<AgenticAIPage />} />
        <Route path="/ai-stack-masterclasses" element={<AIStackPage />} />
        <Route path="/ai-video-studio" element={<AIVideoStudioPage />} />
        <Route path="/llm-playground" element={<LLMPlaygroundPage />} />
        <Route path="/ai-song-studio" element={<AISongStudioPage />} />
        <Route path="/consulting" element={<ConsultingPage />} />
        <Route path="/professional-certificate-in-Applied-AI" element={<SMUPCMLPage />} />
        <Route path="/introduction-to-artificial-intelligence" element={<IntroToAIPage />} />
        <Route path="/metaskills-activity-studio" element={<FinanceLiteracyPage />} />
        <Route path="/certifications/verify" element={<CertificationVerifyPage />} />
        <Route path="/mskicity" element={<VirtualCityPage />} />
        <Route path="/cissp" element={<CisspLabPage />} />
        <Route path="/live-labs" element={<LiveLabsPage />} />
        <Route path="/ai-native-prototyping-compute-constraints" element={<AIComputeEconomicsPage />} />
        <Route path="/programmes/cloud-devops-ai/red-hat-learning-subscription" element={<RedHatSubscriptionPage />} />
        <Route path="/advanced-certificate-ai-powered-business-analytics" element={<AIPoweredBusinessAnalyticsPage />} />
        <Route path="/admin" element={<AdminEnquiriesPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
