import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const certificationUrl = "https://meta-financialliteracy.lovable.app/certifications";

const CertificationVerifyPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{t("nav.certificationStatus")} | Metaskills Institute</title>
        <meta name="description" content={t("certificationVerify.description")} />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <iframe
          src={certificationUrl}
          title={t("certificationVerify.frameTitle")}
          className="block w-full h-[80dvh] min-h-[640px] border-0 bg-background"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </main>
      <FooterSection />
    </div>
  );
};

export default CertificationVerifyPage;