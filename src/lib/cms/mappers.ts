import type {
  AboutContent as PayloadAboutContent,
  ContactAndSeo as PayloadContactAndSeo,
  DesktopSetting as PayloadDesktopSetting,
  FinderPhoto as PayloadFinderPhoto,
  Media as PayloadMedia,
  Project as PayloadProject,
  ResumeContent as PayloadResumeContent,
} from '@/payload-types';
import {
  FALLBACK_ABOUT_CONTENT,
  FALLBACK_CONTACT_AND_SEO,
  FALLBACK_DESKTOP_SETTINGS,
  FALLBACK_RESUME_CONTENT,
} from '@/lib/cms/fallbacks';
import type {
  AboutContentData,
  CmsMedia,
  ContactAndSeoData,
  DesktopSettingsData,
  FinderPhotoData,
  PortfolioProject,
  ProjectCaseStudySection,
  ProjectMediaItem,
  ResumeContentData,
} from '@/lib/cms/types';

function isMediaDoc(value: unknown): value is PayloadMedia {
  return Boolean(
    value && typeof value === 'object' && 'url' in value && typeof (value as PayloadMedia).url === 'string',
  );
}

export function resolveMedia(
  value: unknown,
  fallback: CmsMedia,
  altOverride?: string | null,
): CmsMedia {
  if (!isMediaDoc(value) || !value.url) {
    return {
      ...fallback,
      alt: altOverride || fallback.alt,
    };
  }

  return {
    url: value.url,
    alt: altOverride || value.alt || fallback.alt,
    width: value.width ?? fallback.width,
    height: value.height ?? fallback.height,
    mimeType: value.mimeType ?? fallback.mimeType,
    filename: value.filename ?? fallback.filename,
  };
}

export function mapDesktopSettings(
  doc?: PayloadDesktopSetting | null,
): DesktopSettingsData {
  if (!doc) return FALLBACK_DESKTOP_SETTINGS;

  const fallback = FALLBACK_DESKTOP_SETTINGS;
  const menuItems =
    doc.navbar?.menuItems?.map((item) => item.label).filter(Boolean) ?? [];

  const dockApps =
    doc.dockApps && doc.dockApps.length > 0
      ? doc.dockApps.map((app, index) => {
          const fallbackApp =
            fallback.dockApps.find((f) => f.id === app.appId) ??
            fallback.dockApps[index];
          const resolvedIcon = resolveMedia(app.icon, {
            url: fallbackApp?.src || '/images/finder.png',
            alt: `${app.name} icon`,
          });

          return {
            id: app.appId,
            name: app.name,
            src: resolvedIcon.url,
            actionType: app.actionType === 'external' ? 'external' : 'window',
            component:
              app.windowComponent === 'Terminal'
                ? 'Terminal'
                : app.windowComponent === 'Finder'
                  ? 'Finder'
                  : undefined,
            href: app.href || undefined,
            dividerBefore: Boolean(app.dividerBefore),
          } as DesktopSettingsData['dockApps'][number];
        })
      : fallback.dockApps;

  const helpLines =
    doc.terminal?.helpLines?.map((line) => line.text).filter(Boolean) ?? [];

  return {
    homeWindow: {
      title: doc.homeWindow?.title || fallback.homeWindow.title,
      image: resolveMedia(
        doc.homeWindow?.image,
        fallback.homeWindow.image,
        doc.homeWindow?.imageAlt,
      ),
      srHeading: doc.homeWindow?.srHeading || fallback.homeWindow.srHeading,
    },
    gardenWindow: {
      title: doc.gardenWindow?.title || fallback.gardenWindow.title,
      image: resolveMedia(
        doc.gardenWindow?.image,
        fallback.gardenWindow.image,
        doc.gardenWindow?.imageAlt,
      ),
    },
    folderIcon: resolveMedia(doc.folderIcon, fallback.folderIcon),
    folderLabels: {
      projects: doc.folderLabels?.projects || fallback.folderLabels.projects,
      about: doc.folderLabels?.about || fallback.folderLabels.about,
      resume: doc.folderLabels?.resume || fallback.folderLabels.resume,
      contact: doc.folderLabels?.contact || fallback.folderLabels.contact,
    },
    projectsUi: {
      shelfTitle: doc.projectsUi?.shelfTitle || fallback.projectsUi.shelfTitle,
      capabilitiesLabel:
        doc.projectsUi?.capabilitiesLabel ||
        fallback.projectsUi.capabilitiesLabel,
      processLabel:
        doc.projectsUi?.processLabel || fallback.projectsUi.processLabel,
      detailsLabel:
        doc.projectsUi?.detailsLabel || fallback.projectsUi.detailsLabel,
    },
    navbar: {
      logo: resolveMedia(
        doc.navbar?.logo,
        fallback.navbar.logo,
        doc.navbar?.logoAlt,
      ),
      homeAriaLabel:
        doc.navbar?.homeAriaLabel || fallback.navbar.homeAriaLabel,
      menuItems: menuItems.length > 0 ? menuItems : fallback.navbar.menuItems,
    },
    dockApps,
    terminal: {
      prompt: doc.terminal?.prompt || fallback.terminal.prompt,
      welcomeMessage:
        doc.terminal?.welcomeMessage || fallback.terminal.welcomeMessage,
      helpHeader: doc.terminal?.helpHeader || fallback.terminal.helpHeader,
      helpLines: helpLines.length > 0 ? helpLines : fallback.terminal.helpLines,
      notFoundHint:
        doc.terminal?.notFoundHint || fallback.terminal.notFoundHint,
    },
  };
}

export function mapAboutContent(
  doc?: PayloadAboutContent | null,
): AboutContentData {
  if (!doc) return FALLBACK_ABOUT_CONTENT;

  const fallback = FALLBACK_ABOUT_CONTENT;
  const paragraphs =
    doc.paragraphs?.map((p) => p.text).filter(Boolean) ?? [];
  const finalParagraphs =
    paragraphs.length > 0 ? paragraphs : fallback.paragraphs;

  const wardrobe =
    doc.wardrobe && doc.wardrobe.length > 0
      ? doc.wardrobe
          .map((item, index) => {
            const media = isMediaDoc(item.image) ? item.image : null;
            if (!media?.url) return null;

            return {
              id: item.id || `wardrobe-${index}`,
              label: item.label || media.alt || 'Clothing item',
              src: media.url,
              type: (item.type === 'bottom' ? 'bottom' : 'top') as
                | 'top'
                | 'bottom',
              width: media.width || 300,
              height: media.height || 400,
              isDefault: Boolean(item.isDefault),
            };
          })
          .filter((item): item is NonNullable<typeof item> => Boolean(item))
      : fallback.wardrobe;

  return {
    title: doc.title || fallback.title,
    paragraphs: finalParagraphs,
    content: finalParagraphs.join('\n\n'),
    borderImage: resolveMedia(doc.borderImage, fallback.borderImage, ''),
    characterImage: resolveMedia(
      doc.characterImage,
      fallback.characterImage,
      doc.characterAlt,
    ),
    characterAlt: doc.characterAlt || fallback.characterAlt,
    wardrobe: wardrobe.length > 0 ? wardrobe : fallback.wardrobe,
  };
}

export function mapResumeContent(
  doc?: PayloadResumeContent | null,
): ResumeContentData {
  if (!doc) return FALLBACK_RESUME_CONTENT;

  const fallback = FALLBACK_RESUME_CONTENT;
  const pdfMedia = isMediaDoc(doc.pdfFile) ? doc.pdfFile : null;

  return {
    title: doc.title || fallback.title,
    summary: doc.summary || fallback.summary,
    displayFileName: doc.displayFileName || fallback.displayFileName,
    downloadButtonLabel:
      doc.downloadButtonLabel || fallback.downloadButtonLabel,
    pdfUrl: pdfMedia?.url || fallback.pdfUrl,
    experience:
      doc.experience && doc.experience.length > 0
        ? doc.experience.map((item) => ({
            company: item.company,
            role: item.role,
            period: item.period,
            summary: item.summary,
          }))
        : fallback.experience,
    education: {
      degree: doc.education?.degree || fallback.education.degree,
      period: doc.education?.period || fallback.education.period,
      honors: doc.education?.honors || fallback.education.honors,
      coursework: doc.education?.coursework || fallback.education.coursework,
    },
    skills:
      doc.skills && doc.skills.length > 0
        ? doc.skills.map((item) => ({
            group: item.group,
            items: item.items,
          }))
        : fallback.skills,
  };
}

export function mapContactAndSeo(
  doc?: PayloadContactAndSeo | null,
): ContactAndSeoData {
  if (!doc) return FALLBACK_CONTACT_AND_SEO;

  const fallback = FALLBACK_CONTACT_AND_SEO;
  const ogMedia = isMediaDoc(doc.ogImage) ? doc.ogImage : null;
  const keywords =
    doc.keywords?.map((k) => k.value).filter(Boolean) ?? [];
  const socialChannels =
    doc.socialChannels && doc.socialChannels.length > 0
      ? doc.socialChannels.map((c) => ({
          label: c.label,
          displayText: c.displayText,
          href: c.href,
          includeInJsonLd: c.includeInJsonLd !== false,
        }))
      : fallback.socialChannels;
  const languages =
    doc.author?.languages && doc.author.languages.length > 0
      ? doc.author.languages.map((lang) => ({
          name: lang.name,
          code: lang.code,
          proficiency: lang.proficiency || '',
        }))
      : fallback.author.languages;
  const knowsAbout =
    doc.author?.knowsAbout?.map((item) => item.topic).filter(Boolean) ?? [];

  return {
    contactHeading: doc.contactHeading || fallback.contactHeading,
    phoneLabel: doc.phoneLabel || fallback.phoneLabel,
    phoneDisplay: doc.phoneDisplay || fallback.phoneDisplay,
    phoneSchema: doc.phoneSchema || fallback.phoneSchema,
    emailLabel: doc.emailLabel || fallback.emailLabel,
    email: doc.email || fallback.email,
    socialChannels,
    siteName: doc.siteName || fallback.siteName,
    shortName: doc.shortName || fallback.shortName,
    title: doc.title || fallback.title,
    titleTemplate: doc.titleTemplate || fallback.titleTemplate,
    description: doc.description || fallback.description,
    locale: doc.locale || fallback.locale,
    alternateLocales: fallback.alternateLocales,
    twitterCreator: doc.twitterCreator || fallback.twitterCreator,
    ogImage: {
      url: ogMedia?.url || fallback.ogImage.url,
      alt: doc.ogImageAlt || ogMedia?.alt || fallback.ogImage.alt,
      width: ogMedia?.width || fallback.ogImage.width,
      height: ogMedia?.height || fallback.ogImage.height,
      type: ogMedia?.mimeType || fallback.ogImage.type,
    },
    keywords: keywords.length > 0 ? keywords : fallback.keywords,
    author: {
      name: doc.author?.name || fallback.author.name,
      alternateName: doc.author?.alternateName || fallback.author.alternateName,
      givenName: doc.author?.givenName || fallback.author.givenName,
      additionalName:
        doc.author?.additionalName || fallback.author.additionalName,
      familyName: doc.author?.familyName || fallback.author.familyName,
      role: doc.author?.role || fallback.author.role,
      city: doc.author?.city || fallback.author.city,
      region: doc.author?.region || fallback.author.region,
      country: doc.author?.country || fallback.author.country,
      countryName: doc.author?.countryName || fallback.author.countryName,
      worksFor: doc.author?.worksFor || fallback.author.worksFor,
      languages,
      knowsAbout:
        knowsAbout.length > 0 ? knowsAbout : fallback.author.knowsAbout,
    },
    aboutDescription: doc.aboutDescription || fallback.aboutDescription,
    projectsDescription:
      doc.projectsDescription || fallback.projectsDescription,
    resumeDescription: doc.resumeDescription || fallback.resumeDescription,
    contactDescription: doc.contactDescription || fallback.contactDescription,
    notFound: {
      heading: doc.notFound?.heading || fallback.notFound.heading,
      description: doc.notFound?.description || fallback.notFound.description,
      ctaLabel: doc.notFound?.ctaLabel || fallback.notFound.ctaLabel,
    },
  };
}

export function mapProject(doc: PayloadProject): PortfolioProject {
  const coverMedia = isMediaDoc(doc.coverImage) ? doc.coverImage : null;

  const sections: ProjectCaseStudySection[] = [];
  for (const block of doc.sections || []) {
    if (block.blockType === 'textSection') {
      sections.push({
        type: 'text',
        heading: block.heading,
        lead: block.lead || undefined,
        paragraphs: (block.paragraphs || [])
          .map((p) => p.text)
          .filter(Boolean),
      });
    } else if (block.blockType === 'mediaGrid') {
      const items: ProjectMediaItem[] = [];
      for (const item of block.items || []) {
        const media = isMediaDoc(item.media) ? item.media : null;
        if (!media?.url) continue;

        const isVideo =
          media.mimeType?.startsWith('video/') ||
          /\.(mp4|webm|mov)$/i.test(media.url);

        items.push({
          type: isVideo ? 'video' : 'image',
          src: media.url,
          alt: item.alt || media.alt || doc.title,
          caption: item.caption || undefined,
          span: item.span === 'half' ? 'half' : 'full',
          aspectRatio:
            item.aspectRatio === '4/3' || item.aspectRatio === 'auto'
              ? item.aspectRatio
              : '16/9',
        });
      }

      if (items.length > 0) {
        sections.push({
          type: 'media-grid',
          columns: block.columns === '1' ? 1 : 2,
          caption: block.caption || undefined,
          items,
        });
      }
    }
  }

  return {
    id: String(doc.id),
    slug: doc.slug,
    title: doc.title,
    headline: doc.headline || undefined,
    category: doc.category,
    year: doc.year,
    coverImage: coverMedia?.url || '/images/placeholder.svg',
    links: (doc.links || []).map((link) => ({
      label: link.label,
      href: link.href,
    })),
    summaryParagraphs: (doc.summaryParagraphs || [])
      .map((p) => p.text)
      .filter(Boolean),
    tags: (doc.tags || []).map((t) => t.label).filter(Boolean),
    credits: (doc.credits || []).map((c) => ({
      label: c.label,
      value: c.value,
    })),
    process: doc.process,
    sections: sections.length > 0 ? sections : undefined,
  };
}

export function mapFinderPhoto(doc: PayloadFinderPhoto): FinderPhotoData | null {
  const media = isMediaDoc(doc.image) ? doc.image : null;
  if (!media?.url) return null;

  return {
    id: String(doc.id),
    src: media.url,
    alt: doc.alt || media.alt || doc.label || 'Gallery photo',
    width: media.width || 1200,
    height: media.height || 900,
    group:
      doc.group === 'new' || doc.group === 'featured' ? doc.group : 'old',
  };
}
