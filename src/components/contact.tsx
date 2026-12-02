'use client';

import { usePortfolioContent } from '@/components/portfolio-content-context';

export default function Contact({ isActive }: { isActive?: boolean }) {
  const Heading = isActive ? 'h1' : 'h2';
  const { contactAndSeo } = usePortfolioContent();

  return (
    <div className="flex flex-col justify-center gap-2 h-full p-2 text-sm text-wrap">
      <Heading className="sr-only">{contactAndSeo.contactHeading}</Heading>
      {contactAndSeo.phoneDisplay && (
        <p>
          <span className="underline">{contactAndSeo.phoneLabel}:</span>{' '}
          {contactAndSeo.phoneDisplay}
        </p>
      )}
      <p>
        <span className="underline">{contactAndSeo.emailLabel}:</span>{' '}
        <a href={`mailto:${contactAndSeo.email}`}>{contactAndSeo.email}</a>
      </p>
      {contactAndSeo.socialChannels.map((channel) => (
        <p key={`${channel.label}-${channel.href}`}>
          <span className="underline">{channel.label}:</span>{' '}
          <a href={channel.href} target="_blank" rel="noopener noreferrer">
            {channel.displayText}
          </a>
        </p>
      ))}
    </div>
  );
}
