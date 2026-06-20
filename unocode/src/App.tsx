import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CityProvider } from "@/context/CityContext";
import { Masthead } from "@/components/Masthead";
import { Ticker } from "@/components/Ticker";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import DomainPage from "@/pages/DomainPage";
import NewsPage from "@/pages/NewsPage";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  return (
    <CityProvider>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Masthead />
        <Ticker />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/:domain" element={<DomainPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CityProvider>
  );
}
