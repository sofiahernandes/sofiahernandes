'use client';

import { Download } from 'lucide-react';
import { usePortfolioContent } from '@/components/portfolio-content-context';

export default function Resume({ isActive }: { isActive?: boolean }) {
  const Heading = isActive ? 'h1' : 'h2';
  const { resume } = usePortfolioContent();

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-3 py-2">
        <span className="truncate text-xs font-medium text-gray-500">
          {resume.displayFileName}
        </span>
        <a
          href={resume.pdfUrl}
          download={resume.displayFileName}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-sm bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-700"
        >
          <Download className="w-2 h-2" />
          <span>{resume.downloadButtonLabel}</span>
        </a>
      </div>

      <article className="sr-only">
        <Heading>{resume.title}</Heading>
        <p>{resume.summary}</p>
        <section>
          <h2>Professional Experience</h2>
          {resume.experience.map((item) => (
            <div key={`${item.company}-${item.period}`}>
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
            {resume.education.degree} ({resume.education.period})
            {resume.education.honors ? ` — ${resume.education.honors}.` : '.'}
          </p>
        </section>
        <section>
          <h2>Technical Stack</h2>
          <ul>
            {resume.skills.map((skill) => (
              <li key={skill.group}>
                {skill.group}: {skill.items}
              </li>
            ))}
          </ul>
        </section>
      </article>

      <div className="relative flex-1 overflow-hidden bg-gray-100">
        <iframe
          src={`${resume.pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
          title={resume.title}
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
