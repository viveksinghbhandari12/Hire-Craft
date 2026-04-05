import { Globe, Mail, MapPin, Phone } from 'lucide-react';

function splitName(fullName) {
  const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: '', last: '' };
  if (parts.length === 1) return { first: parts[0], last: '' };
  const last = parts.pop();
  return { first: parts.join(' '), last };
}

function SectionRule({ title }) {
  return (
    <div className="mb-3">
      <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-900">{title}</h3>
      <div className="mt-1.5 h-px bg-stone-900/30" />
    </div>
  );
}

function MainSectionRule({ title }) {
  return (
    <div className="mb-3 mt-8 first:mt-0">
      <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-900">{title}</h3>
      <div className="mt-1.5 h-px bg-stone-900" />
    </div>
  );
}

function InitialsAvatar({ name }) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = (parts[0]?.[0] || '').toUpperCase();
  const b = (parts[parts.length - 1]?.[0] || '').toUpperCase();
  const label = (a + b).slice(0, 2) || '?';
  return (
    <div
      className="mx-auto h-[100px] w-[100px] rounded-full border-4 border-white shadow-lg bg-stone-600 text-white flex items-center justify-center text-2xl font-display font-semibold tracking-tight"
      aria-hidden
    >
      {label}
    </div>
  );
}

export default function ResumeTemplateModern({ data }) {
  const { first, last } = splitName(data.contact.fullName);
  const contactRows = [
    { icon: MapPin, text: data.contact.location },
    { icon: Phone, text: data.contact.phone },
    { icon: Mail, text: data.contact.email },
    { icon: Globe, text: data.contact.website },
  ].filter((r) => r.text?.trim());

  const sidebarEducation = (data.education || []).filter(
    (e) => e.degree?.trim() || e.school?.trim()
  );

  const objective =
    data.summary.length > 320 ? `${data.summary.slice(0, 317).trim()}…` : data.summary;

  return (
    <div className="resume-modern text-stone-900 font-sans text-[10.5pt] leading-snug max-w-[210mm] mx-auto bg-white shadow-lg overflow-hidden min-h-[297mm]">
      <div className="grid md:grid-cols-12 min-h-[297mm]">
        <aside
          className="md:col-span-4 px-7 py-8 space-y-7"
          style={{ backgroundColor: '#E8D9CC' }}
        >
          <InitialsAvatar name={data.contact.fullName} />

          <section>
            <SectionRule title="About Me" />
            <ul className="space-y-2.5">
              {contactRows.length === 0 ? (
                <li className="text-[10px] text-stone-600 italic">Add contact details in the form</li>
              ) : (
                contactRows.map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex gap-2.5 text-[10px] text-stone-800 leading-snug">
                    <Icon className="h-3.5 w-3.5 text-stone-600 shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>{text}</span>
                  </li>
                ))
              )}
            </ul>
          </section>

          <section>
            <SectionRule title="Objective" />
            <p className="text-[10px] leading-relaxed text-stone-800">{objective}</p>
          </section>

          {sidebarEducation.length > 0 ? (
            <section>
              <SectionRule title="Education" />
              <ul className="space-y-4">
                {sidebarEducation.map((ed, i) => (
                  <li key={i}>
                    <p className="font-bold text-[11px] text-stone-900 leading-tight">{ed.degree}</p>
                    <p className="text-[10px] text-stone-700 mt-1">{ed.school}</p>
                    {ed.year ? (
                      <p className="text-[9px] text-stone-600 mt-0.5">{ed.year}</p>
                    ) : null}
                    {ed.detail ? (
                      <p className="text-[9px] text-stone-700 mt-1.5 leading-relaxed">{ed.detail}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section>
            <SectionRule title="Reference" />
            <p className="text-[10px] text-stone-700">Available upon request.</p>
          </section>
        </aside>

        <main className="md:col-span-8 px-8 py-8 bg-white">
          <header className="mb-6">
            <h1 className="font-display text-3xl sm:text-[2.1rem] tracking-tight text-stone-900 leading-tight">
              {first && <span className="font-light">{first} </span>}
              <span className="font-bold">{last || first || data.contact.fullName}</span>
            </h1>
            <p className="mt-2 text-sm font-bold text-stone-800">{data.contact.title}</p>
          </header>

          <section>
            <MainSectionRule title="Experience" />
            <div className="space-y-6">
              {(data.experience || []).map((job, i) => (
                <div key={i}>
                  <div className="flex flex-col gap-0.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <p className="font-bold text-[11px] text-stone-900">{job.title}</p>
                      {job.dates ? (
                        <p className="text-[9px] text-stone-500 sm:text-right shrink-0">{job.dates}</p>
                      ) : null}
                    </div>
                    <p className="text-[10px] font-semibold text-stone-800">
                      {job.company}
                      {job.location ? ` · ${job.location}` : ''}
                    </p>
                  </div>
                  <ul className="mt-2 ml-4 list-disc marker:text-stone-400 space-y-1.5 text-[10px] text-stone-800">
                    {(job.bullets || []).map((b, j) => (
                      <li key={j} className="pl-1 leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <MainSectionRule title="Skills" />
            <div className="space-y-2">
              <p className="text-[10px] text-stone-800 leading-relaxed">
                {(data.skills || []).join(' · ')}
              </p>
            </div>
          </section>

          {(data.projects || []).some((p) => p.name?.trim()) ? (
            <section>
              <MainSectionRule title="Projects" />
              <div className="space-y-4">
                {(data.projects || []).map((p, i) => (
                  <div key={i}>
                    <p className="font-bold text-[11px] text-stone-900">{p.name}</p>
                    {p.description ? (
                      <p className="text-[10px] text-stone-600 mt-1 leading-relaxed">{p.description}</p>
                    ) : null}
                    {(p.bullets || []).length > 0 ? (
                      <ul className="mt-1.5 ml-4 list-disc marker:text-stone-400 space-y-1 text-[10px] text-stone-800">
                        {(p.bullets || []).map((b, j) => (
                          <li key={j} className="pl-1 leading-relaxed">
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {(data.certifications || []).some((c) => c.name?.trim()) ? (
            <section>
              <MainSectionRule title="Certifications" />
              <ul className="space-y-2 text-[10px] text-stone-800">
                {(data.certifications || []).map((c, i) => (
                  <li key={i} className="flex justify-between gap-4 border-b border-stone-200 pb-2">
                    <span className="font-semibold">{c.name}</span>
                    {c.year ? <span className="text-stone-500 shrink-0">{c.year}</span> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}
