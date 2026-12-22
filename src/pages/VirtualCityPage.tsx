import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const VirtualCityPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{t("nav.virtualCity")} | Metaskills Institute</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <Navbar />
      <main className="pt-20 md:pt-[90px]">
        <iframe
          src="https://metaskills-city.pages.dev/"
          title={t("nav.virtualCity")}
          className="block w-full h-[calc(100dvh-80px)] md:h-[calc(100dvh-90px)] min-h-[480px] border-0 bg-background"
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