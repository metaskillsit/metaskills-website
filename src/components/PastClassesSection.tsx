import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import hcmaVideo from "@/assets/hcma-national-leadership.mp4.asset.json";
import hcmaPoster from "@/assets/hcma-national-leadership-poster.jpg.asset.json";
import hcmaPhoto1 from "@/assets/hcma-training-1.jpg.asset.json";
import hcmaPhoto2 from "@/assets/hcma-training-2.jpg.asset.json";
import hcmaPhoto3 from "@/assets/hcma-training-3.jpg.asset.json";
import hcmaPhoto4 from "@/assets/hcma-training-4.jpg.asset.json";
import hcmaPhoto5 from "@/assets/hcma-training-5.jpg.asset.json";

const FEATURED_VIDEO_SRC = "/media/msi-amd-video.mp4";

import GalleryLightbox from "@/components/GalleryLightbox";
import pastClass1 from "@/assets/past-class-1.jpg";
import pastClass2 from "@/assets/past-class-2.jpg";
import pastClass3 from "@/assets/past-class-3.jpg";
import pastClass4 from "@/assets/past-class-4.jpg";
import pastClass5 from "@/assets/past-class-5.jpg";
import pastClass6 from "@/assets/past-class-6.jpg";
import pastClass7 from "@/assets/past-class-7.jpg";
import pastClass8 from "@/assets/past-class-8.jpg";
import pastClass9 from "@/assets/past-class-9.jpg";
import pastClass10 from "@/assets/past-class-10.jpg";
import pastClass11 from "@/assets/past-class-11.jpg";
import pastClass12 from "@/assets/past-class-12.jpg";
import pastClass13 from "@/assets/past-class-13.jpg";
import pastClass14 from "@/assets/past-class-14.jpg";
import pastClass15 from "@/assets/past-class-15.jpg";
import pastClass16 from "@/assets/past-class-16.jpg";
import pastClass17 from "@/assets/past-class-17.jpg";
import pastClass18 from "@/assets/past-class-18.jpg";
import pastClass19 from "@/assets/past-class-19.jpg";
import pastClass20 from "@/assets/past-class-20.jpg";
import pastClass21 from "@/assets/past-class-21.jpg";
import pastClass22 from "@/assets/past-class-22.jpg";
import pastClass23 from "@/assets/past-class-23.jpg";
import pastClass24 from "@/assets/past-class-24.jpg";
import pastClass25 from "@/assets/past-class-25.jpg";
import pastClass26 from "@/assets/past-class-26.jpg";
import pastClass27 from "@/assets/past-class-27.jpg";
import pastClass28 from "@/assets/past-class-28.jpg";
import pastClass29 from "@/assets/past-class-29.jpg";
import pastClass30 from "@/assets/past-class-30.jpg";
import pastClass31 from "@/assets/past-class-31.jpg";
import pastClass32 from "@/assets/past-class-32.jpg";
import pastClass33 from "@/assets/past-class-33.jpg";
import pastClass34 from "@/assets/past-class-34.jpg";
import pastClass35 from "@/assets/past-class-35.jpg";
import pastClass36 from "@/assets/past-class-36.jpg";
import pastClass37 from "@/assets/past-class-37.jpg";
import pastClass38 from "@/assets/past-class-38.jpg";
import pastClass39 from "@/assets/past-class-39.jpg";
import pastClass40 from "@/assets/past-class-40.jpg";
import pastClass41 from "@/assets/past-class-41.jpg";
import pastClass42 from "@/assets/past-class-42.jpg";
import pastClass43 from "@/assets/past-class-43.jpg";
import pastClass44 from "@/assets/past-class-44.jpg";
import pastClass45 from "@/assets/past-class-45.jpg";
import pastClass46 from "@/assets/past-class-46.jpg";
import pastClass47 from "@/assets/past-class-47.jpg";
import pastClass48 from "@/assets/past-class-48.jpg";
import pastClass49 from "@/assets/past-class-49.jpg";
import pastClass50 from "@/assets/past-class-50.jpg";
import pastClass75 from "@/assets/past-class-75.jpg";
import pastClass74 from "@/assets/past-class-74.jpg";
import pastClass73 from "@/assets/past-class-73.jpg";
import pastClass72 from "@/assets/past-class-72.jpg";
import pastClass64 from "@/assets/past-class-64.jpg";
import pastClass63 from "@/assets/past-class-63.jpg";
import pastClass61 from "@/assets/past-class-61.jpg";
import pastClass59 from "@/assets/past-class-59.jpg";
import pastClass56 from "@/assets/past-class-56.jpg";
import pastClass53 from "@/assets/past-class-53.jpg";

const photos = [
  { src: hcmaPhoto1.url, caption: "METASKILLS × VIETCHAM SINGAPORE — HCMA AI and National Leadership: Classroom Session" },
  { src: hcmaPhoto2.url, caption: "METASKILLS × VIETCHAM SINGAPORE — HCMA AI and National Leadership: Participant Dialogue" },
  { src: hcmaPhoto3.url, caption: "METASKILLS × VIETCHAM SINGAPORE — HCMA AI and National Leadership: Speaker Discussion" },
  { src: hcmaPhoto4.url, caption: "METASKILLS × VIETCHAM SINGAPORE — HCMA AI and National Leadership: Training Materials" },
  { src: hcmaPhoto5.url, caption: "METASKILLS × VIETCHAM SINGAPORE — HCMA AI and National Leadership: Group Discussion" },
  { src: pastClass75, caption: "Corporate AI Training — Classroom Session 2026" },
  { src: pastClass74, caption: "AI Compute Economics — Studio Lab Session" },
  { src: pastClass73, caption: "AI-Native Prototyping — Developer Workshop" },
  { src: pastClass72, caption: "Tech Conference Singapore — Keynote Audience" },
  { src: pastClass64, caption: "Bank of China Singapore — Enterprise AI Briefing" },
  { src: pastClass63, caption: "AI Literacy for Financial Professionals — NTUC LearningHub" },
  { src: pastClass61, caption: "AI Literacy for Financial Professionals — Full Classroom" },
  { src: pastClass59, caption: "Data & AI Workshop — Hands-On Lab Session" },
  { src: pastClass56, caption: "Enterprise AI Workshop — Lecture Theatre Session" },
  { src: pastClass53, caption: "Generative AI Workshop — Large Cohort Session" },
  { src: pastClass38, caption: "AI for Good — AI Singapore x Micron Train-the-Trainers Batch 1" },
  { src: pastClass43, caption: "AI for Good — AI Singapore x Micron Train-the-Trainers Batch 2" },
  { src: pastClass1, caption: "Algorithmic Trading Mastery — Level 1, Run 8" },
  { src: pastClass2, caption: "Algorithmic Trading Mastery — Live Trading Session" },
  { src: pastClass3, caption: "Algorithmic Trading Mastery — Classroom Workshop" },
  { src: pastClass4, caption: "Algorithmic Trading Mastery — Live Market Analysis" },
  { src: pastClass5, caption: "Algorithmic Trading Mastery — Hands-On Practice" },
  { src: pastClass6, caption: "Certified Data Analyst — Run 31" },
  { src: pastClass7, caption: "Corporate Training — Small Group Session" },
  { src: pastClass8, caption: "SMU Academy — Algorithmic Trading Cohort" },
  { src: pastClass9, caption: "SMU Academy — Internationalisation Series" },
  { src: pastClass10, caption: "Corporate Workshop — Video Conference Session" },
  { src: pastClass11, caption: "AI Powerhouses — Asia AI Workshop" },
  { src: pastClass12, caption: "Generative AI — Group Activity & Final Project" },
  { src: pastClass13, caption: "AI Coding Workshop — Guided Lab Session" },
  { src: pastClass14, caption: "AI Coding Workshop — Hands-On Participant Practice" },
  { src: pastClass15, caption: "Team Collaboration — Pair Programming Session" },
  { src: pastClass16, caption: "Workshop Graduation — Cohort Group Photo" },
  { src: pastClass17, caption: "AI Transformation Workshop — Critical Elements Session" },
  { src: pastClass18, caption: "AI Transformation Workshop — Full Classroom View" },
  { src: pastClass19, caption: "Prompt Engineering Workshop — Intensive Training Cohort" },
  { src: pastClass20, caption: "Small Group Coaching — Peer Discussion Session" },
  { src: pastClass21, caption: "Leadership Session — Interactive Class Discussion" },
  { src: pastClass22, caption: "Leadership Session — Participant Engagement" },
  { src: pastClass23, caption: "Workshop Cohort — Group Graduation Photo" },
  { src: pastClass24, caption: "Applied Data Science Class — Full Workshop View" },
  { src: pastClass25, caption: "Applied Data Science — Instructor-Led Session" },
  { src: pastClass26, caption: "Industry Showcase — JCube/Integrum Event Booth" },
  { src: pastClass27, caption: "Applied Data Science — Learner Engagement Session" },
  { src: pastClass28, caption: "LLM-Assisted Planning — Mermaid Workshop Day 1" },
  { src: pastClass29, caption: "Hands-On Coding — Full Classroom Group Session" },
  { src: pastClass30, caption: "Smarter AI for All — Lenovo x Intel Industry Talk" },
  { src: pastClass31, caption: "Context Engineering — Enterprise AI Assistants Workshop" },
  { src: pastClass32, caption: "Prompt Design with ChatGPT — Instructor-Led Workshop" },
  { src: pastClass33, caption: "Data is the New Gold — SMU Lecture Hall Session" },
  { src: pastClass34, caption: "Data Science Masterclass — SMU Lecture Theatre" },
  { src: pastClass35, caption: "Data Analytics — Full Lecture Hall Presentation" },
  { src: pastClass36, caption: "Corporate Lab — Hands-On Technical Mentoring" },
  { src: pastClass37, caption: "Algorithmic Trading Mastery — Evening Intensive Session" },
  { src: pastClass39, caption: "Algorithmic Trading Mastery — Level 1, Run 5 Live Charts" },
  { src: pastClass40, caption: "Algorithmic Trading Mastery — Level 1, Run 5 Classroom" },
  { src: pastClass41, caption: "CDA Stream A — Virtual Class, June 2020 Cohort" },
  { src: pastClass42, caption: "Online Workshop — Zoom Live Session" },
  { src: pastClass44, caption: "Enterprise AI Workshop — Interactive Classroom Session" },
  { src: pastClass45, caption: "Data Analytics Training — Full Classroom Cohort" },
  { src: pastClass46, caption: "AI Literacy for Financial Professionals — NTUC LearningHub" },
  { src: pastClass47, caption: "Applied Cryptography Workshop — Hands-On Lab Session" },
  { src: pastClass48, caption: "Technical Deep-Dive — Multi-Screen Coding Lab" },
  { src: pastClass49, caption: "AI for Good — Train-the-Trainers Small-Group Session" },
  { src: pastClass50, caption: "Enterprise AI Briefing — Lecture Theatre Session" },
];

const third = Math.ceil(photos.length / 3);
const row1 = photos.slice(0, third);
const row2 = photos.slice(third, third * 2);
const row3 = photos.slice(third * 2);

const ScrollingRow = ({
  items,
  startIndex,
  direction = "left",
  speed = 25,
  onPhotoClick,
}: {
  items: typeof photos;
  startIndex: number;
  direction?: "left" | "right";
  speed?: number;
  onPhotoClick: (index: number) => void;
}) => {
  const tripled = [...items, ...items, ...items];
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: "left" | "right") => {
    if (!containerRef.current) return;
    const parent = containerRef.current.parentElement;
    if (!parent) return;
    const scrollAmount = dir === "left" ? -440 : 440;
    // We need to manipulate the scroll of the overflow container
    parent.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <div className="relative group/row">
      <button
        onClick={() => scrollBy("left")}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border border-border rounded-full p-2 opacity-0 group-hover/row:opacity-100 transition-opacity shadow-lg hover:bg-background"
        aria-label="Scroll left"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <div className="overflow-hidden">
        <motion.div
          ref={containerRef}
          className="flex gap-3 md:gap-4"
          animate={{ x: direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"] }}
          transition={{ x: { duration: speed, repeat: Infinity, ease: "linear" } }}
        >
          {tripled.map((photo, i) => {
            const realIndex = startIndex + (i % items.length);
            return (
              <button
                key={`${photo.caption}-${i}`}
                type="button"
                onClick={() => onPhotoClick(realIndex)}
                className="flex-shrink-0 w-[300px] md:w-[380px] lg:w-[420px] group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-500"
                aria-label={`Open photo: ${photo.caption}`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[1.02] contrast-[1.02] saturate-[1.05]"
                    loading="lazy"
                    width={420}
                    height={263}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white text-sm font-medium px-4 pb-4 leading-snug drop-shadow-lg">{photo.caption}</p>
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>
      <button
        onClick={() => scrollBy("right")}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border border-border rounded-full p-2 opacity-0 group-hover/row:opacity-100 transition-opacity shadow-lg hover:bg-background"
        aria-label="Scroll right"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>
    </div>
  );
};

const PastClassesSection = () => {
  const { t } = useTranslation();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next) {
      v.volume = 1;
      void v.play();
    }
    setMuted(next);
  };

  const closeLightbox = () => setSelectedPhotoIndex(null);
  const nextLightboxPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length);
  };
  const prevLightboxPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length);
  };

  return (
    <section className="py-12 md:py-16 bg-muted/30 overflow-hidden">
      <div className="max-w-[1140px] mx-auto px-6 mb-10 md:mb-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-eyebrow">{t("pastClasses.label")}</span>
          <h2 className="section-h2 mb-4">{t("pastClasses.title")}</h2>
          <p className="lead-p">{t("pastClasses.subtitle")}</p>
        </motion.div>
      </div>

      {/* Featured films */}
      <div className="max-w-[1140px] mx-auto px-6 mb-12 md:mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative min-w-0"
        >
          <div className="flex items-center gap-3 mb-4 md:min-h-10">
            <span className="inline-block h-px w-8 shrink-0 bg-accent" />
            <span className="text-[10px] md:text-[11px] font-medium uppercase text-accent" style={{ letterSpacing: "0.28em" }}>
              Featured Film — AMD × Metaskills
            </span>
          </div>
          <div className="relative overflow-hidden rounded-sm border border-border/60 shadow-xl bg-black aspect-video">
            <video
              ref={videoRef}
              src={FEATURED_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-contain object-center"
            />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 md:right-6 md:top-6"
            >
              {muted ? <VolumeX className="w-[18px] h-[18px]" /> : <Volume2 className="w-[18px] h-[18px]" />}
            </button>
          </div>
          <figcaption className="mt-5">
            <h3 className="font-display text-xl md:text-2xl text-foreground mb-3">
              {t("pastClasses.amd.title")}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3">
              {t("pastClasses.amd.description")}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("pastClasses.amd.location")}
            </p>
          </figcaption>
        </motion.figure>
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          aria-labelledby="hcma-film-title"
          className="min-w-0"
        >
          <div className="flex items-center gap-3 mb-4 md:min-h-10">
            <span className="inline-block h-px w-8 shrink-0 bg-accent" />
            <span className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              {t("pastClasses.hcma.featured")}
            </span>
          </div>
          <div className="relative overflow-hidden rounded-sm border border-border/60 shadow-xl bg-black aspect-video">
            <video
              src={hcmaVideo.url}
              poster={hcmaPoster.url}
              aria-label={t("pastClasses.hcma.title")}
              controls
              playsInline
              preload="none"
              className="h-full w-full object-contain"
            />
          </div>
          <figcaption className="mt-5">
            <h3 id="hcma-film-title" className="font-display text-xl md:text-2xl text-foreground mb-3">
              {t("pastClasses.hcma.title")}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3">
              {t("pastClasses.hcma.description")}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("pastClasses.hcma.location")}
            </p>
          </figcaption>
        </motion.figure>
      </div>

      <div className="space-y-3 md:space-y-4">
        <ScrollingRow items={row1} startIndex={0} direction="left" speed={25} onPhotoClick={setSelectedPhotoIndex} />
        <ScrollingRow items={row2} startIndex={third} direction="right" speed={27} onPhotoClick={setSelectedPhotoIndex} />
        <ScrollingRow items={row3} startIndex={third * 2} direction="left" speed={24} onPhotoClick={setSelectedPhotoIndex} />
      </div>

      <div className="max-w-[1140px] mx-auto px-6 mt-8">
        <p className="text-xs text-muted-foreground/60 text-center md:text-right">{t("pastClasses.photoCount", { count: photos.length })}</p>
      </div>

      <GalleryLightbox
        isOpen={selectedPhotoIndex !== null}
        items={photos.map((photo) => ({ src: photo.src, alt: photo.caption, caption: photo.caption }))}
        currentIndex={selectedPhotoIndex ?? 0}
        onClose={closeLightbox}
        onPrev={prevLightboxPhoto}
        onNext={nextLightboxPhoto}
      />
    </section>
  );
};

export default PastClassesSection;
