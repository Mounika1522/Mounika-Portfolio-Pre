import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import App, { normalizePortfolioData } from "./Portfolio.jsx";
import LandingPage from "./LandingPage.jsx";
import WelcomeMessage from "./WelcomeMessage.jsx";
import NotFound from "./NotFound.jsx";
import "./index.css";
import "./effects.js";

function Root() {
  const isAdmin = window.__PAGE__ === "admin";
  const isNotFound = window.__PAGE__ === "404";
  const [showPortfolio, setShowPortfolio] = useState(isAdmin);
  const [exploreRequested, setExploreRequested] = useState(false);
  const [portfolioData, setPortfolioData] = useState(null);
  const [loadError, setLoadError] = useState(false);

  const loadPublicPortfolio = async () => {
    setLoadError(false);
    try {
      const response = await fetch("/api/portfolio");
      if (!response.ok) throw new Error("Portfolio request failed");
      const saved = await response.json();
      if (!saved) throw new Error("Portfolio response did not contain data");
      setPortfolioData(normalizePortfolioData(saved));
    } catch {
      setLoadError(true);
    }
  };

  useEffect(() => {
    if (!isAdmin && !isNotFound) loadPublicPortfolio();
  }, []);

  if (isNotFound) return <NotFound />;
  if (isAdmin) return <App />;
  if (showPortfolio || (exploreRequested && portfolioData)) {
    return <App initialWelcomeMessage={portfolioData?.welcomeMessageSettings} />;
  }
  if (exploreRequested && !loadError) return <WelcomeMessage />;
  return (
    <>
      <LandingPage
        settings={portfolioData?.landingPageSettings}
        resumeFile={portfolioData?.resumeFile}
        onExplore={() => {
          if (portfolioData) setShowPortfolio(true);
          else setExploreRequested(true);
        }}
      />
      {loadError && (
        <div
          role="alert"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-xl bg-[#0A1624] px-4 py-3 text-sm text-white shadow-xl"
        >
          <span>Couldn’t load the latest landing settings.</span>
          <button
            type="button"
            onClick={loadPublicPortfolio}
            className="font-semibold text-[#A7F3D0] underline"
          >
            Retry
          </button>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
