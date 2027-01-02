import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const VirtualCityPage = () => {
  const { t } = useTranslation();
  const [navVisible, setNavVisible] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{t("nav.virtualCity")} | Metaskills Institute</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div
        aria-hidden={!navVisible}
        ref={(element) => {
          if (!element) return;
          if (navVisible) element.removeAttribute("inert");
          else element.setAttribute("inert", "");
        }}
        className={`[&>nav]:transition-transform [&>nav]:duration-300 ${
          navVisible ? "" : "[&>nav]:-translate-y-full"
        }`}
      >
        <Navbar />
      </div>
      <button
        type="button"
        onClick={() => setNavVisible((visible) => !visible)}
        aria-label={navVisible ? "Hide navigation" : "Show navigation"}
        aria-expanded={navVisible}
        className={`fixed left-1/2 -translate-x-1/2 z-[100] p-3 bg-transparent border-0 cursor-pointer touch-manipulation ${
          navVisible ? "top-[68px] md:top-[78px]" : "-top-3"
        }`}
      >
        <span className="flex items-center justify-center w-8 h-4 rounded-b-md bg-primary text-primary-foreground shadow-md hover:brightness-110 transition-all">
          {navVisible ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </span>
      </button>
      <main>
        <iframe
          src="https://metaskills-city.pages.dev/"
          title={t("nav.virtualCity")}
          className="block w-full h-dvh min-h-[480px] border-0 bg-background"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="fullscreen"
          allowFullScreen
        />
      </main>
      <FooterSection />
    </div>
  );
};

export default VirtualCityPage;