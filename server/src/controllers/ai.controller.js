import * as aiService from '../services/ai.service.js';
import * as resumeModel from '../models/resume.model.js';
import * as coverLetterModel from '../models/coverLetter.model.js';

function validateBody(body) {
  const {
    name,
    skills,
    experience,
    jobRole,
    jobDescription,
    email,
    phone,
    location,
    website,
    education,
    projects,
  } = body || {};
  const missing = [];
  if (!name?.trim()) missing.push('name');
  if (!skills?.trim()) missing.push('skills');
  if (!experience?.trim()) missing.push('experience');
  if (!jobRole?.trim()) missing.push('jobRole');
  if (!jobDescription?.trim()) missing.push('jobDescription');
  return {
    missing,
    input: {
      name,
      skills,
      experience,
      jobRole,
      jobDescription,
      email: email?.trim() || '',
      phone: phone?.trim() || '',
      location: location?.trim() || '',
      website: website?.trim() || '',
      education: education?.trim() || '',
      projects: projects?.trim() || '',
    },
  };
}

export async function generateResume(req, res) {
  try {
    const { missing, input } = validateBody(req.body);
    if (missing.length) {
      return res.status(400).json({ error: `Missing: ${missing.join(', ')}` });
    }

    const content = await aiService.generateResumeText({
      name: input.name.trim(),
      skills: input.skills.trim(),
      experience: input.experience.trim(),
      jobRole: input.jobRole.trim(),
      jobDescription: input.jobDescription.trim(),
      email: input.email,
      phone: input.phone,
      location: input.location,
      website: input.website,
      education: input.education,
      projects: input.projects,
    });

    const id = await resumeModel.createResume(req.user.id, content);
    return res.json({ content, id });
  } catch (err) {
    console.error('generateResume', err);
    const message = err.message?.includes('API key')
      ? 'AI service configuration error'
      : 'Could not generate resume';
    return res.status(500).json({ error: message });
  }
}

export async function generateCoverLetter(req, res) {
  try {
    const { missing, input } = validateBody(req.body);
    if (missing.length) {
      return res.status(400).json({ error: `Missing: ${missing.join(', ')}` });
    }

    const content = await aiService.generateCoverLetterText({
      name: input.name.trim(),
      skills: input.skills.trim(),
      experience: input.experience.trim(),
      jobRole: input.jobRole.trim(),
      jobDescription: input.jobDescription.trim(),
      email: input.email,
    });

    const id = await coverLetterModel.createCoverLetter(req.user.id, content);
    return res.json({ content, id });
  } catch (err) {
    console.error('generateCoverLetter', err);
    const message = err.message?.includes('API key')
      ? 'AI service configuration error'
      : 'Could not generate cover letter';
    return res.status(500).json({ error: message });
  }
}
