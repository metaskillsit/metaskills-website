const examHeading = /^([A-Z][A-Z &0-9,+%–—-]+(?:\([^\n)]*\))?)(?::\s*|\n)/;

const formatHeading = (label: string) => label.toLowerCase().replace(/\b\w/g, letter => letter.toUpperCase()).replace(/Cncf/g, "CNCF");

const CourseExaminationInfo = ({ notes, facts }: { notes: string[]; facts?: { label: string; value: string }[] }) => {
  if (notes.length === 0 && !facts?.length) return null;
  const sections = notes.flatMap(note => note.split(/\n(?=[A-Z][A-Z &0-9,+%–—-]+(?:\([^\n)]*\))?(?::|\n))/)).map(text => {
    const match = text.match(examHeading);
    return match ? { heading: formatHeading(match[1]), body: text.slice(match[0].length) } : { heading: undefined, body: text };
  });

  return (
    <section>
      <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Certification and Examination Information</h2>
      {facts && facts.length > 0 && (
        <dl className="mb-5 border border-border rounded-sm divide-y divide-border">
          {facts.map(fact => (
            <div key={fact.label} className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 gap-y-1 px-5 sm:px-6 py-3 text-sm">
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="font-semibold text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="bg-muted rounded-sm border border-border px-5 sm:px-6 divide-y divide-border">
        {sections.map((section, index) => (
          <div key={index} className="py-5">
            {section.heading && <h3 className="text-sm font-semibold text-foreground mb-2">{section.heading}</h3>}
            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">{section.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseExaminationInfo;