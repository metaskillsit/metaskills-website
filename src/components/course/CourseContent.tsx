import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle, Clock, BookOpen, ExternalLink, Info, ClipboardCheck, MonitorPlay } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Course } from "@/data/courses";
import { useCourseTranslation } from "@/hooks/useCourseTranslation";
import imdaLogo from "@/assets/logo-imda.png";
import tinkercademyLogo from "@/assets/logo-tinkercademy.png";
import CourseExaminationInfo from "./CourseExaminationInfo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface CourseContentProps {
  course: Course;
}

const CourseContent = ({ course }: CourseContentProps) => {
  const { t } = useTranslation();
  const ct = useCourseTranslation(course);

  return (
    <>
      {course.overview && (
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Programme Overview</h2>
          <div className="space-y-3">
            {course.overview.map((paragraph, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">{paragraph}</p>
            ))}
          </div>
          {course.highlights && (
            <div className="grid sm:grid-cols-2 gap-3 mt-6">
              {course.highlights.map((item, i) => (
                <div key={i} className="flex gap-3 p-4 bg-muted rounded-sm border border-border text-sm text-foreground/80 leading-relaxed">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {course.about && (
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">About the Programme</h2>
          <div className="space-y-3">
            {course.about.map((paragraph, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">{paragraph}</p>
            ))}
          </div>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
          {t("coursePage.whyAttend")}
        </h2>
        <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{ct.whyAttend}</p>
        {course.whyAttendList && (
          <div className="grid sm:grid-cols-2 gap-3 mt-5">
            {course.whyAttendList.map((item, i) => (
              <div key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}
        {course.whyAttendReference && (
          <a
            href={course.whyAttendReference.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            {course.whyAttendReference.label} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}

        {course.slug === "vibe-coding-for-digital-builders" && (
          <div className="mt-6 flex flex-wrap items-center gap-4 p-4 bg-muted rounded-lg border border-border">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Client Pool:</span>
            <div className="bg-white rounded-lg px-4 py-2">
              <img src={imdaLogo} alt="IMDA" className="h-8 md:h-10 w-auto object-contain" loading="lazy" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary ml-2">In Partnership With:</span>
            <div className="bg-white rounded-lg px-4 py-2">
              <img src={tinkercademyLogo} alt="Tinkercademy" className="h-6 md:h-8 w-auto object-contain" loading="lazy" />
            </div>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
          {t("coursePage.objectives")}
        </h2>
        <div className="space-y-3">
          {ct.objectives.map((obj, i) => (
            <motion.div
              key={i}
              className="flex gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground/80 leading-relaxed">{obj}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {course.whoShouldAttend && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Who Should Attend</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">This programme is suitable for:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {course.whoShouldAttend.map((item, i) => (
              <div key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {course.prerequisites && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Recommended Prerequisites</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">Participants should preferably have:</p>
          <ul className="space-y-3 mb-4">
            {course.prerequisites.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {course.prerequisitesNote && (
            <p className="text-sm text-muted-foreground italic leading-relaxed">{course.prerequisitesNote}</p>
          )}
        </motion.div>
      )}

      {course.eligibility && (
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Certification Eligibility</h2>
          <div className="bg-muted rounded-sm border border-border px-5 sm:px-6 divide-y divide-border">
            {course.eligibility.map(group => (
              <div key={group.title} className="py-5">
                <h3 className="text-sm font-semibold text-foreground mb-2">{group.title}</h3>
                <div className="space-y-2">
                  {group.body.map((paragraph, i) => (
                    <p key={i} className="text-sm text-foreground/80 leading-relaxed">{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {ct.afterCompleting && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
            {t("coursePage.afterCompleting")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {ct.afterCompleting.map((item, i) => (
              <motion.div
                key={i}
                className="flex gap-3 p-4 bg-muted rounded-sm border border-border"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <p className="text-sm text-foreground/80 leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {course.curriculum && (
        <div id="curriculum">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">{course.curriculumHeading || "Course Curriculum"}</h2>
          {course.curriculumIntro && <p className="text-muted-foreground leading-relaxed mb-8">{course.curriculumIntro}</p>}
          {course.domainOverview && (
            <div className="mb-8 border border-border rounded-sm overflow-hidden">
              <div className="bg-primary px-5 sm:px-6 py-3 flex items-center gap-3">
                <ClipboardCheck className="w-4 h-4 text-accent" />
                <h3 className="text-sm font-bold text-primary-foreground">{course.domainOverview.heading}</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="px-5 sm:px-6 py-3 font-semibold">Domain</th>
                    <th scope="col" className="px-5 sm:px-6 py-3 font-semibold text-right">Weighting</th>
                  </tr>
                </thead>
                <tbody>
                  {course.domainOverview.domains.map(domain => (
                    <tr key={domain.name} className="border-b border-border">
                      <td className="px-5 sm:px-6 py-3 text-foreground/80">
                        <span>{domain.name}</span>
                        <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden" aria-hidden="true">
                          <div className="h-full bg-accent" style={{ width: `${domain.weight}%` }} />
                        </div>
                      </td>
                      <td className="px-5 sm:px-6 py-3 text-right font-semibold text-foreground align-top">{domain.weight}%</td>
                    </tr>
                  ))}
                  <tr className="bg-muted">
                    <td className="px-5 sm:px-6 py-3 font-semibold text-foreground">Total</td>
                    <td className="px-5 sm:px-6 py-3 text-right font-semibold text-foreground">{course.domainOverview.domains.reduce((sum, domain) => sum + domain.weight, 0)}%</td>
                  </tr>
                </tbody>
              </table>
              {course.domainOverview.sourceHref && (
                <a href={course.domainOverview.sourceHref} target="_blank" rel="noopener noreferrer" className="m-5 sm:mx-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                  {course.domainOverview.sourceLabel || "Source"} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
          <Accordion type="multiple" defaultValue={["module-0"]} className="space-y-4">
            {course.curriculum.map((module, index) => (
              <AccordionItem key={module.title} value={`module-${index}`} className="border border-border rounded-sm overflow-hidden">
                <AccordionTrigger className="bg-primary px-5 sm:px-6 py-3 text-left text-sm font-bold text-primary-foreground leading-relaxed hover:no-underline">
                  <span className="flex items-start gap-3 pr-3">
                    <BookOpen className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span>{module.title}</span>
                      {module.weighting && <span className="text-xs font-semibold text-accent">Examination weighting: {module.weighting}</span>}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="p-6 pb-6">
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    {module.topics.map((topic, i) => (
                      <li key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                        <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                  {module.practical && (
                    <div className="mt-5 p-4 bg-muted rounded-sm border border-border">
                      <p className="text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-1">Practical Application</p>
                      <p className="text-sm text-foreground/80 leading-relaxed">{module.practical}</p>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      <motion.div
        id="structure"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
          {course.structureHeading || t("coursePage.courseStructure")}
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          {ct.courseDesign}
        </p>

        {ct.duration && (
          <div className="flex items-center gap-2 text-sm text-primary font-medium mb-6">
            <Clock className="w-4 h-4" />
            {ct.duration}
          </div>
        )}

        <div className="space-y-6">
          {ct.schedule.map((s, dayIndex) => {
            const sessions = course.schedule[dayIndex]?.sessions;
            return (
            <div key={s.day} className="border border-border rounded-sm overflow-hidden">
              <div className="bg-primary px-6 py-3 flex items-center gap-3">
                <BookOpen className="w-4 h-4 text-accent" />
                <h3 className="text-sm font-bold text-primary-foreground">{s.day}</h3>
              </div>
              {sessions ? (
                <div className="p-6 grid sm:grid-cols-2 gap-6">
                  {sessions.map(session => (
                    <div key={session.label}>
                      <p className="text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-3">{session.label}</p>
                      <ul className="space-y-3">
                        {session.items.map((item, i) => (
                          <li key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                            <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="p-6 space-y-3">
                  {s.items.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                      <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            );
          })}
        </div>
      </motion.div>

      {course.caseStudy && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">Integrated Enterprise Case Study</p>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">{course.caseStudy.heading}</h2>
          <div className="space-y-3 mb-5">
            {course.caseStudy.body.map(paragraph => <p key={paragraph} className="text-muted-foreground leading-relaxed">{paragraph}</p>)}
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {course.caseStudy.activities.map(item => (
              <div key={item} className="flex gap-3 p-4 bg-muted rounded-sm border border-border text-sm text-foreground/80 leading-relaxed">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          {course.caseStudy.deliverables && course.caseStudy.deliverables.length > 0 && (
            <div className="mt-5 p-4 bg-muted rounded-sm border border-border">
              <p className="text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-2">Participant Deliverables</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {course.caseStudy.deliverables.map(item => (
                  <li key={item} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {course.practicalActivities && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Practical Activities</h2>
          <p className="text-muted-foreground leading-relaxed mb-5">Participants may complete activities involving:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {course.practicalActivities.map((item, i) => (
              <div key={i} className="flex gap-3 p-4 bg-muted rounded-sm border border-border text-sm text-foreground/80 leading-relaxed">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {course.learningFormat && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Learning Experience</h2>
          <div className="flex items-center gap-2 text-sm text-primary font-medium mb-4">
            <MonitorPlay className="w-4 h-4" />
            {course.learningFormat.mode}
          </div>
          <div className="space-y-3 mb-6">
            {course.learningFormat.body.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
            ))}
          </div>
          {course.learningFormat.accessPeriod && (
            <div className="p-5 bg-muted rounded-sm border border-border">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Access Period</p>
              <p className="font-bold text-foreground mb-2">{course.learningFormat.accessPeriod}</p>
              {course.learningFormat.accessNote && (
                <p className="text-xs text-muted-foreground leading-relaxed">{course.learningFormat.accessNote}</p>
              )}
            </div>
          )}
        </motion.div>
      )}

      {course.practicalNote && <p className="text-muted-foreground leading-relaxed">{course.practicalNote}</p>}
      {course.learningEnvironment && (
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Learning Environment</h2>
          <p className="text-muted-foreground leading-relaxed">{course.learningEnvironment}</p>
        </div>
      )}

      {course.registrationAdmin && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
            Registration &amp; Programme Administration
          </h2>
          <div className="space-y-3 mb-5">
            {course.registrationAdmin.intro.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {course.registrationAdmin.items.map((item, i) => (
              <div key={i} className="flex gap-3 p-4 bg-muted rounded-sm border border-border text-sm text-foreground/80 leading-relaxed">
                <ClipboardCheck className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {course.importantInfo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="p-6 bg-muted/60 rounded-sm border border-border">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-4 h-4 text-muted-foreground" />
              <h2 className="font-heading text-sm font-bold text-foreground uppercase tracking-wider">
                Important Information
              </h2>
            </div>
            <div className="space-y-2.5">
              {course.importantInfo.map((p, i) => (
                <p key={i} className="text-xs text-muted-foreground leading-relaxed">{p}</p>
              ))}
            </div>
            {course.externalReference && (
              <a
                href={course.externalReference.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all"
              >
                {course.externalReference.label} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      )}

      {((course.certificationNote && course.certificationNote.length > 0) || course.examFacts) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <CourseExaminationInfo notes={course.certificationNote || []} facts={course.examFacts} />
        </motion.div>
      )}

      {course.detailSections?.map(section => (
        <div key={section.heading}>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">{section.heading}</h2>
          {section.intro && <p className="text-muted-foreground leading-relaxed mb-4">{section.intro}</p>}
          {section.items && (
            <div className="grid sm:grid-cols-2 gap-3">
              {section.items.map(item => (
                <div key={item} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
          {section.notes && (
            <div className="mt-5 p-4 bg-muted rounded-sm border border-border space-y-2">
              {section.notes.map(note => <p key={note} className="text-sm text-foreground/80 leading-relaxed">{note}</p>)}
            </div>
          )}
        </div>
      ))}

      {course.examOutlines && (
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Examination Outline Update</h2>
          {course.examOutlineNotice && (
            <div className="flex gap-3 p-5 mb-5 bg-accent/10 border border-accent/40 rounded-sm">
              <Info className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80 leading-relaxed">{course.examOutlineNotice}</p>
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-4">
            {course.examOutlines.map(outline => (
              <div key={outline.id} className="p-5 bg-muted rounded-sm border border-border">
                <h3 className="text-sm font-semibold text-foreground">{outline.label}</h3>
                <p className="text-xs text-muted-foreground mt-1 mb-3">
                  Effective from {new Date(`${outline.effectiveFrom}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
                </p>
                <p className="text-sm text-foreground/80 leading-relaxed">{outline.guidance}</p>
              </div>
            ))}
          </div>
          <a
            href={course.examOutlines[0].sourceHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            Source: ISC2 — CISSP Certification Exam Outline <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {course.faqs && (
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="border-t border-border">
            {course.faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-heading text-base text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      {course.corporateTraining && (
        <div className="p-6 md:p-8 bg-muted rounded-sm border border-border">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">{course.corporateTraining.heading}</h2>
          <div className="space-y-3 text-foreground/80 leading-relaxed mb-6">
            {course.corporateTraining.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {course.corporateTraining.options && (
            <div className="mb-6">
              {course.corporateTraining.optionsLabel && <p className="text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-3">{course.corporateTraining.optionsLabel}</p>}
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {course.corporateTraining.options.map(option => (
                  <li key={option} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span>{option}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Button asChild>
            <a href={`https://wa.me/6589866146?text=${encodeURIComponent(course.corporateEnquiryMessage || `Hi, I would like to enquire about corporate training for ${course.title}.`)}`} target="_blank" rel="noopener noreferrer">
              {course.corporateTraining.cta}
            </a>
          </Button>
        </div>
      )}

      {course.trademarkDisclaimer && (
        <p className="text-[11px] leading-relaxed text-muted-foreground/80">{course.trademarkDisclaimer}</p>
      )}
    </>
  );
};

export default CourseContent;
