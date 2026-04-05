/**
 * Parses resume content stored as JSON (versioned). Returns null if not valid JSON resume.
 */
export function parseResumeJson(text) {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim();
  if (!trimmed.startsWith('{')) return null;
  try {
    const data = JSON.parse(trimmed);
    if (!data.contact?.fullName || typeof data.summary !== 'string') return null;
    if (!Array.isArray(data.skills)) data.skills = [];
    if (!Array.isArray(data.experience)) data.experience = [];
    if (!Array.isArray(data.projects)) data.projects = [];
    if (!Array.isArray(data.education)) data.education = [];
    if (!Array.isArray(data.certifications)) data.certifications = [];
    return data;
  } catch {
    return null;
  }
}
