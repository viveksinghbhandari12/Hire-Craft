/**
 * ATS-style single-column layout for legacy plain-text resumes.
 */
export default function ResumePlainFallback({ content }) {
  const lines = content.split('\n');
  return (
    <div className="resume-plain text-stone-900 text-[11pt] leading-relaxed font-sans max-w-[210mm] mx-auto bg-white px-10 py-10 min-h-[280px]">
      {lines.map((line, i) => {
        const t = line.trim();
        const isHeading =
          t.length > 0 &&
          t.length < 48 &&
          (t === t.toUpperCase() || /^(PROFESSIONAL SUMMARY|SKILLS|EXPERIENCE|EDUCATION|PROJECTS)/i.test(t));
        if (isHeading && t.length > 2) {
          return (
            <div key={i} className="mt-6 first:mt-0">
              <h2 className="text-xs font-bold tracking-[0.2em] text-stone-900 border-b border-stone-900 pb-1 mb-3">
                {t}
              </h2>
            </div>
          );
        }
        if (!t) return <div key={i} className="h-2" />;
        return (
          <p key={i} className="text-stone-800 mb-1.5">
            {line}
          </p>
        );
      })}
    </div>
  );
}
