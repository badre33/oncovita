import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import CenterPage from "./pages/CenterPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import JournalPage from "./pages/JournalPage.tsx";
import ArticlePage from "./pages/ArticlePage.tsx";
import EngagementPage from "./pages/EngagementPage.tsx";
import AccessPage from "./pages/AccessPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import DoctorPage from "./pages/DoctorPage.tsx";
import SupportCarePage from "./pages/SupportCarePage.tsx";
import LocalizedPage from "./pages/LocalizedPage";
import { languages, localizedPaths, pageKinds } from "./lib/localization";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/center" element={<CenterPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/engagement" element={<EngagementPage />} />
          <Route path="/acces" element={<AccessPage />} />
          <Route path="/dr-malak-rita-hajji" element={<DoctorPage />} />
          <Route path="/soins-de-support" element={<SupportCarePage />} />
          {languages.filter(language => language.code !== "fr").flatMap(language =>
            pageKinds.map(kind => <Route key={localizedPaths[language.code][kind]} path={localizedPaths[language.code][kind]} element={<LocalizedPage locale={language.code as "ar" | "darija" | "en" | "es"} kind={kind} />} />)
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
