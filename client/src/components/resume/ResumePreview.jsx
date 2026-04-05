import { useMemo } from 'react';
import { parseResumeJson } from '../../utils/parseResumeJson.js';
import ResumePlainFallback from './ResumePlainFallback.jsx';
import ResumeTemplateModern from './ResumeTemplateModern.jsx';

export default function ResumePreview({ content }) {
  const data = useMemo(() => parseResumeJson(content), [content]);

  if (data) {
    return <ResumeTemplateModern data={data} />;
  }

  return <ResumePlainFallback content={content} />;
}
