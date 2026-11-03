import { Navigate, Route, Routes, useLocation } from "react-router";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { ExperiencePage } from "./components/ExperiencePage";
import { HomePage } from "./components/HomePage";
import { LearncraftArticleDetailPage } from "./components/LearncraftArticleDetailPage";

function LegacyPortfolioRedirect() {
  const location = useLocation();
  const next = location.pathname.replace(/^\/portfolio/, "/experience");
  return <Navigate to={`${next}${location.search}${location.hash}`} replace />;
}

export function MyRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/experience">
        <Route index element={<ExperiencePage />} />
        <Route path=":slug" element={<LearncraftArticleDetailPage />} />
      </Route>
      <Route path="/portfolio" element={<Navigate to="/experience" replace />} />
      <Route path="/portfolio/*" element={<LegacyPortfolioRedirect />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}
