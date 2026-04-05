import OpenAI from 'openai';

const RESUME_JSON_SCHEMA = `{
  "version": 1,
  "contact": {
    "fullName": "string",
    "title": "string (target job title)",
    "email": "string",
    "phone": "string",
    "location": "string",
    "website": "string or empty"
  },
  "summary": "2-3 sentence professional summary, confident tone, no emojis",
  "skills": ["group related skills as short phrases; 8-16 items"],
  "experience": [
    {
      "title": "job title",
      "company": "company name",
      "location": "City, ST or Remote",
      "dates": "MMM YYYY – MMM YYYY or Present",
      "bullets": ["Start with strong action verbs; include metrics when plausible from input"]
    }
  ],
  "projects": [
    { "name": "project name", "description": "one line context", "bullets": ["impact-focused bullets"] }
  ],
  "education": [
    { "degree": "Degree Name", "school": "School", "year": "YYYY", "detail": "honors or focus, or empty" }
  ],
  "certifications": [{ "name": "Name", "year": "YYYY or empty" }]
}`;

function buildResumeJson(input) {
  const {
    name,
    email,
    phone,
    location,
    website,
    skills,
    experience,
    education,
    projects,
    jobRole,
    jobDescription,
  } = input;

  const skillList = skills
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 16);

  const expBullets = experience
    .split(/\n/)
    .map((l) => l.trim().replace(/^[-•*]\s*/, ''))
    .filter(Boolean)
    .slice(0, 8)
    .map((t) => (t.length > 8 && !/^[A-Z][a-z]+ed\s/i.test(t) ? `Delivered ${t}` : t));

  const eduLines = education
    ? education
        .split(/\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  const projLines = projects
    ? projects
        .split(/\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];

  const data = {
    version: 1,
    contact: {
      fullName: name || 'Your Name',
      title: jobRole || 'Professional',
      email: email || '',
      phone: phone || '',
      location: location || '',
      website: website || '',
    },
    summary: `Focused professional pursuing ${jobRole || 'impactful roles'}. ${experience.slice(0, 220)}${experience.length > 220 ? '…' : ''} Aligns with role needs drawn from the target description.`,
    skills: skillList.length ? skillList : ['Communication', 'Problem solving', 'Collaboration'],
    experience: [
      {
        title: jobRole || 'Professional Experience',
        company: 'See detailed background below',
        location: location || '',
        dates: 'Recent',
        bullets:
          expBullets.length > 0
            ? expBullets
            : [experience.slice(0, 280) || 'Add role-specific accomplishments with metrics.'],
      },
    ],
    projects: projLines.length
      ? projLines.map((line, i) => ({
          name: `Project ${i + 1}`,
          description: line.slice(0, 90),
          bullets: [line],
        }))
      : [],
    education: eduLines.length
      ? eduLines.map((line) => ({
          degree: line,
          school: '',
          year: '',
          detail: '',
        }))
      : [],
    certifications: [],
  };

  return JSON.stringify(data);
}

function mockResume(input) {
  return buildResumeJson(input);
}

export async function generateResumeText(input) {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) {
    return mockResume(input);
  }

  const client = new OpenAI({ apiKey: key });
  const userBlock = `
Candidate name: ${input.name}
Email: ${input.email || 'not provided'}
Phone: ${input.phone || 'not provided'}
Location: ${input.location || 'not provided'}
Website/LinkedIn: ${input.website || 'not provided'}
Skills (raw): ${input.skills}
Experience (raw): ${input.experience}
Education (raw): ${input.education || 'not provided'}
Projects (raw): ${input.projects || 'not provided'}
Target job title: ${input.jobRole}
Job description (for tailoring): ${input.jobDescription}
`.trim();

  const prompt = `You are an expert resume writer. Output a single valid JSON object only (no markdown, no code fences) matching this shape:
${RESUME_JSON_SCHEMA}

Rules:
- Use only facts from the user content; you may reorganize and professionalize wording.
- Split experience into multiple roles if the raw text clearly contains more than one job; otherwise one strong entry with 4-6 bullets.
- Bullets: start with action verbs (Led, Built, Developed, Optimized, Designed); include metrics when present in input.
- skills: flat list of strings, ATS-friendly (no special symbols).
- If education or projects are missing, use empty arrays [] for those sections (do not invent schools).
- contact.fullName must match the candidate name. contact.title should be the target job title.
- certifications: [] if none mentioned.

${userBlock}`;

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content:
          'You reply with valid JSON only. No prose before or after. Ensure double quotes for all JSON strings.',
      },
      { role: 'user', content: prompt },
    ],
    temperature: 0.45,
    max_tokens: 3500,
  });

  let text = completion.choices[0]?.message?.content?.trim() || '';
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  try {
    const parsed = JSON.parse(text);
    if (!parsed.contact || !parsed.summary) throw new Error('Invalid shape');
    return JSON.stringify(parsed);
  } catch {
    return buildResumeJson(input);
  }
}

function mockCoverLetter(input) {
  return [
    `${input.name}`,
    '',
    `Re: ${input.jobRole}`,
    '',
    'Dear Hiring Manager,',
    '',
    `I am writing to express my strong interest in the ${input.jobRole} position. With a solid foundation in ${input.skills.split(/[,;]/)[0]?.trim() || 'relevant skills'}, I am excited about the opportunity to contribute to your team.`,
    '',
    `In my experience, I have ${input.experience.slice(0, 280)}${input.experience.length > 280 ? '…' : ''}`,
    '',
    `Your job description highlights needs that align closely with my background—particularly around ${input.jobDescription.slice(0, 200)}${input.jobDescription.length > 200 ? '…' : ''}`,
    '',
    'I would welcome the chance to discuss how my skills and experience can support your goals. Thank you for your consideration.',
    '',
    'Sincerely,',
    input.name,
    '',
    '—',
    '[Demo mode] Set OPENAI_API_KEY on the server for AI-generated content.',
  ].join('\n');
}

export async function generateCoverLetterText(input) {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) {
    return mockCoverLetter(input);
  }

  const client = new OpenAI({ apiKey: key });
  const prompt = `Write a concise, professional cover letter in plain text (no markdown), 3–4 short paragraphs, addressed "Dear Hiring Manager,".
Incorporate the job title and 1–2 specifics from the job description. Tone: confident and authentic.

Candidate name: ${input.name}
Email: ${input.email || ''}
Skills: ${input.skills}
Experience highlights: ${input.experience}
Applied role: ${input.jobRole}
Job description: ${input.jobDescription}`;

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Output plain text only, no placeholders like [Company].' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.6,
    max_tokens: 1200,
  });

  const text = completion.choices[0]?.message?.content?.trim();
  if (!text) throw new Error('Empty AI response');
  return text;
}
