import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { Button } from "@/components/ui/button";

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
        <section className="border-b border-border">
          <div className="max-w-[1140px] mx-auto px-6 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                {t("nav.certificationStatus")}
              </h1>
              <p className="mt-3 text-muted-foreground">{t("certificationVerify.description")}</p>
            </div>
            <Button asChild variant="outline" className="self-start shrink-0">
              <a href={certificationUrl} target="_blank" rel="noopener noreferrer">
                {t("certificationVerify.openPortal")}
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>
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