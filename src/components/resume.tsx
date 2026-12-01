'use client';

import { Download } from 'lucide-react';
import { resumeContent } from '@/lib/content/resume';

export default function Resume({ isActive }: { isActive?: boolean }) {
  const Heading = isActive ? 'h1' : 'h2';

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-3 py-2">
        <span className="truncate text-xs font-medium text-gray-500">
          {resumeContent.fileName}
        </span>
        <a
          href={resumeContent.pdfPath}
          download={resumeContent.fileName}
          className="inline-flex items-center gap-1.5 rounded-sm bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-700"
        >
          <Download className="w-2 h-2" />
          <span>Download PDF</span>
        </a>
      </div>

      <article className="sr-only">
        <Heading>{resumeContent.title}</Heading>
        <p>{resumeContent.summary}</p>
        <section>
          <h2>Professional Experience</h2>
          {resumeContent.experience.map((item) => (
            <div key={item.company}>
              <h3>
                {item.company} — {item.role} ({item.period})
              </h3>
              <p>{item.summary}</p>
            </div>
          ))}
        </section>
        <section>
          <h2>Education</h2>
          <p>
            {resumeContent.education.degree} ({resumeContent.education.period}) —{' '}
            {resumeContent.education.honors}.
          </p>
        </section>
        <section>
          <h2>Technical Stack</h2>
          <ul>
            {resumeContent.skills.map((skill) => (
              <li key={skill.group}>
                {skill.group}: {skill.items}
              </li>
            ))}
          </ul>
        </section>
      </article>

      <div className="relative flex-1 overflow-hidden bg-gray-100">
        <iframe
          src={`${resumeContent.pdfPath}#toolbar=0&navpanes=0&view=FitH`}
          title="Sofia Botechia Hernandes Resume"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
