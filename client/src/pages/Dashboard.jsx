import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import client from '../api/client.js';
import Spinner from '../components/Spinner.jsx';
import ResumePreview from '../components/resume/ResumePreview.jsx';
import { downloadElementAsPdf } from '../utils/pdf.js';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  skills: '',
  experience: '',
  education: '',
  projects: '',
  jobRole: '',
  jobDescription: '',
};

export default function Dashboard() {
  const [form, setForm] = useState(initialForm);
  const [resumeContent, setResumeContent] = useState('');
  const [coverContent, setCoverContent] = useState('');
  const [previewTab, setPreviewTab] = useState('resume');
  const [generating, setGenerating] = useState(null);
  const [error, setError] = useState('');
  const resumePdfRef = useRef(null);
  const coverPdfRef = useRef(null);

  const update = useCallback((key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  }, []);

  const payload = useCallback(
    () => ({
      name: form.name,
      email: form.email,
      phone: form.phone,
      location: form.location,
      website: form.website,
      skills: form.skills,
      experience: form.experience,
      education: form.education,
      projects: form.projects,
      jobRole: form.jobRole,
      jobDescription: form.jobDescription,
    }),
    [form]
  );

  async function handleGenerateResume() {
    setError('');
    setGenerating('resume');
    try {
      const { data } = await client.post('/generate-resume', payload());
      setResumeContent(data.content);
      setPreviewTab('resume');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate resume.');
    } finally {
      setGenerating(null);
    }
  }

  async function handleGenerateCoverLetter() {
    setError('');
    setGenerating('cover');
    try {
      const { data } = await client.post('/generate-cover-letter', payload());
      setCoverContent(data.content);
      setPreviewTab('cover');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate cover letter.');
    } finally {
      setGenerating(null);
    }
  }

  async function handleDownloadPdf() {
    const isResume = previewTab === 'resume';
    const ref = isResume ? resumePdfRef : coverPdfRef;
    const name = isResume ? 'resume.pdf' : 'cover-letter.pdf';
    if (!ref.current) return;
    try {
      await downloadElementAsPdf(ref.current, name);
    } catch {
      setError('Could not create PDF. Try again.');
    }
  }

  const activeContent = previewTab === 'resume' ? resumeContent : coverContent;

  return (
    <div className="min-h-screen bg-hero-gradient pt-28 pb-16 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Dashboard</h1>
          <p className="mt-2 text-slate-400 max-w-2xl">
            Fill in your details and the role you are applying for. The resume preview uses a modern
            two-column layout (print-ready PDF). Add contact, education, and projects for a richer
            result.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <motion.section
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-strong p-6 sm:p-8 space-y-5"
          >
            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm px-4 py-3">
                {error}
              </div>
            )}

            <Field
              label="Name"
              value={form.name}
              onChange={(v) => update('name', v)}
              placeholder="Your full name"
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Email"
                value={form.email}
                onChange={(v) => update('email', v)}
                placeholder="you@email.com"
              />
              <Field
                label="Phone"
                value={form.phone}
                onChange={(v) => update('phone', v)}
                placeholder="+1 555 123 4567"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Location"
                value={form.location}
                onChange={(v) => update('location', v)}
                placeholder="City, State"
              />
              <Field
                label="Website / LinkedIn"
                value={form.website}
                onChange={(v) => update('website', v)}
                placeholder="https://…"
              />
            </div>
            <Field
              label="Skills"
              value={form.skills}
              onChange={(v) => update('skills', v)}
              placeholder="e.g. React, Node.js, SQL, leadership"
              textarea
            />
            <Field
              label="Experience"
              value={form.experience}
              onChange={(v) => update('experience', v)}
              placeholder="Roles, impact, metrics, years of experience…"
              textarea
              rows={5}
            />
            <Field
              label="Education"
              value={form.education}
              onChange={(v) => update('education', v)}
              placeholder="Degree, school, year — one per line"
              textarea
              rows={3}
            />
            <Field
              label="Projects"
              value={form.projects}
              onChange={(v) => update('projects', v)}
              placeholder="Project name + tech + outcome — one per line or short paragraphs"
              textarea
              rows={3}
            />
            <Field
              label="Job role"
              value={form.jobRole}
              onChange={(v) => update('jobRole', v)}
              placeholder="e.g. Senior Frontend Engineer"
            />
            <Field
              label="Job description"
              value={form.jobDescription}
              onChange={(v) => update('jobDescription', v)}
              placeholder="Paste the job posting or key requirements"
              textarea
              rows={5}
            />

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleGenerateResume}
                disabled={!!generating}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-glow disabled:opacity-50 text-white font-semibold py-3.5 text-sm transition-colors"
              >
                {generating === 'resume' ? <Spinner size="sm" /> : null}
                Generate Resume
              </button>
              <button
                type="button"
                onClick={handleGenerateCoverLetter}
                disabled={!!generating}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl glass hover:bg-white/10 disabled:opacity-50 text-white font-semibold py-3.5 text-sm transition-colors"
              >
                {generating === 'cover' ? <Spinner size="sm" /> : null}
                Generate Cover Letter
              </button>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong p-6 sm:p-8 flex flex-col min-h-[480px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex rounded-xl bg-white/5 p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => setPreviewTab('resume')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    previewTab === 'resume' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('cover')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    previewTab === 'cover' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Cover letter
                </button>
              </div>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={!activeContent || !!generating}
                className="text-sm font-semibold rounded-xl border border-white/20 px-4 py-2 text-white hover:bg-white/10 disabled:opacity-40 transition-colors"
              >
                Download as PDF
              </button>
            </div>

            <div className="relative flex-1 min-h-[320px] rounded-xl border border-white/10 bg-ink-900/50 overflow-hidden">
              {generating && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-ink-950/70 backdrop-blur-sm">
                  <Spinner />
                  <p className="mt-4 text-sm text-slate-400">Generating with AI…</p>
                </div>
              )}
              <div className="h-full overflow-y-auto p-4 sm:p-6">
                {!activeContent ? (
                  <p className="text-slate-500 text-sm text-center py-16">
                    Generated text will appear here. Use the buttons on the left to create your resume
                    or cover letter.
                  </p>
                ) : previewTab === 'resume' ? (
                  <div
                    ref={resumePdfRef}
                    className="pdf-source rounded-lg overflow-hidden min-h-[280px] shadow-lg ring-1 ring-black/5"
                  >
                    <ResumePreview content={resumeContent} />
                  </div>
                ) : (
                  <div
                    ref={coverPdfRef}
                    className="pdf-source bg-white text-slate-900 rounded-lg p-8 min-h-[280px] shadow-lg"
                  >
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                      {coverContent}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, textarea, rows = 3 }) {
  const shared =
    'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-accent/50';
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5">{label}</label>
      {textarea ? (
        <textarea
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={shared}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={shared}
        />
      )}
    </div>
  );
}
