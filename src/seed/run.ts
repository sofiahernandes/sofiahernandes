import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

// Load .env.local first (e.g. from `vercel env pull .env.local`), then .env
const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
  dotenv.config({ path: envLocalPath });
}
dotenv.config();

process.env.PAYLOAD_SEED = 'true';
process.env.PAYLOAD_DB_PUSH = 'true';

const forceUpdate = process.argv.includes('--force');

async function seed() {
  if (
    !process.env.DATABASE_URL &&
    !process.env.POSTGRES_URL &&
    !process.env.CMS_DATABASE_URL &&
    !process.env.CMS_POSTGRES_URL
  ) {
    console.error(
      'Missing a database connection URL. Configure .env.local or run `vercel env pull .env.local` before seeding.',
    );
    process.exit(1);
  }

  const [{ getPayload }, configModule, fallbacks, allowlist, uploadHelper] =
    await Promise.all([
      import('payload'),
      import('@payload-config'),
      import('@/lib/cms/fallbacks'),
      import('@/lib/allowlist'),
      import('@/seed/upload'),
    ]);

  const {
    FALLBACK_ABOUT_CONTENT,
    FALLBACK_CONTACT_AND_SEO,
    FALLBACK_DESKTOP_SETTINGS,
    FALLBACK_FINDER_PHOTOS,
    FALLBACK_PROJECTS,
    FALLBACK_RESUME_CONTENT,
  } = fallbacks;
  const { SUPER_ADMIN_EMAIL } = allowlist;
  const { ensureMediaAsset } = uploadHelper;

  console.log('Connecting to Payload CMS...');
  const payload = await getPayload({ config: configModule.default });

  // 1. Seed primary Super Admin user
  console.log('\n1/6 Ensuring primary Super Admin user...');
  const existingAdmin = await payload.find({
    collection: 'users',
    where: {
      email: {
        equals: SUPER_ADMIN_EMAIL,
      },
    },
    limit: 1,
    overrideAccess: true,
  });

  if (existingAdmin.docs[0]) {
    if (existingAdmin.docs[0].role !== 'super-admin') {
      await payload.update({
        collection: 'users',
        id: existingAdmin.docs[0].id,
        data: { role: 'super-admin' },
        overrideAccess: true,
      });
      console.log(`  [update] Promoted ${SUPER_ADMIN_EMAIL} to super-admin`);
    } else {
      console.log(`  [skip] Super Admin already exists: ${SUPER_ADMIN_EMAIL}`);
    }
  } else {
    await payload.create({
      collection: 'users',
      data: {
        email: SUPER_ADMIN_EMAIL,
        name: 'Sofia Botechia Hernandes',
        role: 'super-admin',
        password: crypto.randomBytes(32).toString('hex'),
      },
      overrideAccess: true,
    });
    console.log(`  [create] Created Super Admin: ${SUPER_ADMIN_EMAIL}`);
  }

  // 2. Seed Desktop & Navigation Global
  console.log('\n2/6 Seeding Desktop & Navigation global + assets...');
  const homeImageId = await ensureMediaAsset(payload, {
    seedKey: 'desktop-home',
    publicPath: FALLBACK_DESKTOP_SETTINGS.homeWindow.image.url,
    alt: FALLBACK_DESKTOP_SETTINGS.homeWindow.image.alt,
    category: 'desktop',
  });
  const gardenImageId = await ensureMediaAsset(payload, {
    seedKey: 'desktop-garden',
    publicPath: FALLBACK_DESKTOP_SETTINGS.gardenWindow.image.url,
    alt: FALLBACK_DESKTOP_SETTINGS.gardenWindow.image.alt,
    category: 'desktop',
  });
  const folderIconId = await ensureMediaAsset(payload, {
    seedKey: 'desktop-folder-icon',
    publicPath: FALLBACK_DESKTOP_SETTINGS.folderIcon.url,
    alt: FALLBACK_DESKTOP_SETTINGS.folderIcon.alt,
    category: 'icons',
  });
  const navbarLogoId = await ensureMediaAsset(payload, {
    seedKey: 'desktop-navbar-logo',
    publicPath: FALLBACK_DESKTOP_SETTINGS.navbar.logo.url,
    alt: FALLBACK_DESKTOP_SETTINGS.navbar.logo.alt,
    category: 'icons',
  });

  const seededDockApps = [];
  for (const app of FALLBACK_DESKTOP_SETTINGS.dockApps) {
    const iconId = await ensureMediaAsset(payload, {
      seedKey: `dock-icon-${app.id}`,
      publicPath: app.src,
      alt: `${app.name} icon`,
      category: 'icons',
    });

    seededDockApps.push({
      appId: app.id,
      name: app.name,
      icon: iconId ?? undefined,
      actionType: app.actionType,
      windowComponent: app.component,
      href: app.href,
      dividerBefore: Boolean(app.dividerBefore),
    });
  }

  await payload.updateGlobal({
    slug: 'desktop-settings',
    data: {
      homeWindow: {
        title: FALLBACK_DESKTOP_SETTINGS.homeWindow.title,
        image: homeImageId ?? undefined,
        imageAlt: FALLBACK_DESKTOP_SETTINGS.homeWindow.image.alt,
        srHeading: FALLBACK_DESKTOP_SETTINGS.homeWindow.srHeading,
      },
      gardenWindow: {
        title: FALLBACK_DESKTOP_SETTINGS.gardenWindow.title,
        image: gardenImageId ?? undefined,
        imageAlt: FALLBACK_DESKTOP_SETTINGS.gardenWindow.image.alt,
      },
      folderIcon: folderIconId ?? undefined,
      folderLabels: FALLBACK_DESKTOP_SETTINGS.folderLabels,
      projectsUi: FALLBACK_DESKTOP_SETTINGS.projectsUi,
      navbar: {
        logo: navbarLogoId ?? undefined,
        logoAlt: FALLBACK_DESKTOP_SETTINGS.navbar.logo.alt,
        homeAriaLabel: FALLBACK_DESKTOP_SETTINGS.navbar.homeAriaLabel,
        menuItems: FALLBACK_DESKTOP_SETTINGS.navbar.menuItems.map((label) => ({
          label,
        })),
      },
      dockApps: seededDockApps,
      terminal: {
        prompt: FALLBACK_DESKTOP_SETTINGS.terminal.prompt,
        welcomeMessage: FALLBACK_DESKTOP_SETTINGS.terminal.welcomeMessage,
        helpHeader: FALLBACK_DESKTOP_SETTINGS.terminal.helpHeader,
        helpLines: FALLBACK_DESKTOP_SETTINGS.terminal.helpLines.map((text) => ({
          text,
        })),
        notFoundHint: FALLBACK_DESKTOP_SETTINGS.terminal.notFoundHint,
      },
    },
    overrideAccess: true,
  });
  console.log('  [ok] desktop-settings updated');

  // 3. Seed About & Character Global
  console.log('\n3/6 Seeding About & Character global + wardrobe...');
  const borderImageId = await ensureMediaAsset(payload, {
    seedKey: 'about-border',
    publicPath: FALLBACK_ABOUT_CONTENT.borderImage.url,
    alt: 'Decorative border artwork',
    category: 'about',
  });
  const characterImageId = await ensureMediaAsset(payload, {
    seedKey: 'about-character',
    publicPath: FALLBACK_ABOUT_CONTENT.characterImage.url,
    alt: FALLBACK_ABOUT_CONTENT.characterAlt,
    category: 'about',
  });

  const seededWardrobe = [];
  for (const item of FALLBACK_ABOUT_CONTENT.wardrobe) {
    const mediaId = await ensureMediaAsset(payload, {
      seedKey: `clothes-${item.id}`,
      publicPath: item.src,
      alt: item.label,
      category: 'clothes',
    });

    if (mediaId) {
      seededWardrobe.push({
        label: item.label,
        image: mediaId,
        type: item.type,
        isDefault: item.isDefault,
      });
    }
  }

  await payload.updateGlobal({
    slug: 'about-content',
    data: {
      title: FALLBACK_ABOUT_CONTENT.title,
      paragraphs: FALLBACK_ABOUT_CONTENT.paragraphs.map((text) => ({ text })),
      borderImage: borderImageId ?? undefined,
      characterImage: characterImageId ?? undefined,
      characterAlt: FALLBACK_ABOUT_CONTENT.characterAlt,
      wardrobe: seededWardrobe,
    },
    overrideAccess: true,
  });
  console.log('  [ok] about-content updated');

  // 4. Seed Resume Global
  console.log('\n4/6 Seeding Resume global + PDF...');
  const resumePdfId = await ensureMediaAsset(payload, {
    seedKey: 'resume-pdf',
    publicPath: FALLBACK_RESUME_CONTENT.pdfUrl,
    alt: FALLBACK_RESUME_CONTENT.title,
    category: 'resume',
  });

  await payload.updateGlobal({
    slug: 'resume-content',
    data: {
      title: FALLBACK_RESUME_CONTENT.title,
      summary: FALLBACK_RESUME_CONTENT.summary,
      displayFileName: FALLBACK_RESUME_CONTENT.displayFileName,
      downloadButtonLabel: FALLBACK_RESUME_CONTENT.downloadButtonLabel,
      pdfFile: resumePdfId ?? undefined,
      experience: FALLBACK_RESUME_CONTENT.experience,
      education: FALLBACK_RESUME_CONTENT.education,
      skills: FALLBACK_RESUME_CONTENT.skills,
    },
    overrideAccess: true,
  });
  console.log('  [ok] resume-content updated');

  // 5. Seed Contact & SEO Global
  console.log('\n5/6 Seeding Contact & SEO global + OpenGraph image...');
  const ogImageId = await ensureMediaAsset(payload, {
    seedKey: 'seo-og-image',
    publicPath: FALLBACK_CONTACT_AND_SEO.ogImage.url,
    alt: FALLBACK_CONTACT_AND_SEO.ogImage.alt,
    category: 'seo',
  });

  await payload.updateGlobal({
    slug: 'contact-and-seo',
    data: {
      contactHeading: FALLBACK_CONTACT_AND_SEO.contactHeading,
      phoneLabel: FALLBACK_CONTACT_AND_SEO.phoneLabel,
      phoneDisplay: FALLBACK_CONTACT_AND_SEO.phoneDisplay,
      phoneSchema: FALLBACK_CONTACT_AND_SEO.phoneSchema,
      emailLabel: FALLBACK_CONTACT_AND_SEO.emailLabel,
      email: FALLBACK_CONTACT_AND_SEO.email,
      socialChannels: FALLBACK_CONTACT_AND_SEO.socialChannels,
      siteName: FALLBACK_CONTACT_AND_SEO.siteName,
      shortName: FALLBACK_CONTACT_AND_SEO.shortName,
      title: FALLBACK_CONTACT_AND_SEO.title,
      titleTemplate: FALLBACK_CONTACT_AND_SEO.titleTemplate,
      description: FALLBACK_CONTACT_AND_SEO.description,
      locale: FALLBACK_CONTACT_AND_SEO.locale,
      twitterCreator: FALLBACK_CONTACT_AND_SEO.twitterCreator,
      ogImage: ogImageId ?? undefined,
      ogImageAlt: FALLBACK_CONTACT_AND_SEO.ogImage.alt,
      keywords: FALLBACK_CONTACT_AND_SEO.keywords.map((value) => ({ value })),
      author: {
        name: FALLBACK_CONTACT_AND_SEO.author.name,
        alternateName: FALLBACK_CONTACT_AND_SEO.author.alternateName,
        givenName: FALLBACK_CONTACT_AND_SEO.author.givenName,
        additionalName: FALLBACK_CONTACT_AND_SEO.author.additionalName,
        familyName: FALLBACK_CONTACT_AND_SEO.author.familyName,
        role: FALLBACK_CONTACT_AND_SEO.author.role,
        city: FALLBACK_CONTACT_AND_SEO.author.city,
        region: FALLBACK_CONTACT_AND_SEO.author.region,
        country: FALLBACK_CONTACT_AND_SEO.author.country,
        countryName: FALLBACK_CONTACT_AND_SEO.author.countryName,
        worksFor: FALLBACK_CONTACT_AND_SEO.author.worksFor,
        languages: FALLBACK_CONTACT_AND_SEO.author.languages,
        knowsAbout: FALLBACK_CONTACT_AND_SEO.author.knowsAbout.map((topic) => ({
          topic,
        })),
      },
      aboutDescription: FALLBACK_CONTACT_AND_SEO.aboutDescription,
      projectsDescription: FALLBACK_CONTACT_AND_SEO.projectsDescription,
      resumeDescription: FALLBACK_CONTACT_AND_SEO.resumeDescription,
      contactDescription: FALLBACK_CONTACT_AND_SEO.contactDescription,
      notFound: FALLBACK_CONTACT_AND_SEO.notFound,
    },
    overrideAccess: true,
  });
  console.log('  [ok] contact-and-seo updated');

  // 6. Seed Projects & Finder Gallery
  console.log('\n6/6 Seeding Projects & Finder Gallery...');
  for (let i = 0; i < FALLBACK_PROJECTS.length; i++) {
    const project = FALLBACK_PROJECTS[i];
    const existing = await payload.find({
      collection: 'projects',
      where: {
        slug: {
          equals: project.slug,
        },
      },
      limit: 1,
      overrideAccess: true,
    });

    if (existing.docs[0] && !forceUpdate) {
      console.log(`  [skip] Project already exists: ${project.slug}`);
      continue;
    }

    const coverImageId = project.coverImage
      ? await ensureMediaAsset(payload, {
          seedKey: `project-cover-${project.slug}`,
          publicPath: project.coverImage,
          alt: `${project.title} book cover`,
          category: 'projects',
        })
      : null;

    const seededSections = [];
    for (let sIndex = 0; sIndex < (project.sections || []).length; sIndex++) {
      const section = project.sections![sIndex];
      if (section.type === 'text') {
        seededSections.push({
          blockType: 'textSection' as const,
          heading: section.heading,
          lead: section.lead,
          paragraphs: section.paragraphs.map((text) => ({ text })),
        });
      } else if (section.type === 'media-grid') {
        const seededItems = [];
        for (let mIndex = 0; mIndex < section.items.length; mIndex++) {
          const item = section.items[mIndex];
          const mediaId = await ensureMediaAsset(payload, {
            seedKey: `project-${project.slug}-s${sIndex}-m${mIndex}`,
            publicPath: item.src,
            alt: item.alt,
            category: 'projects',
            caption: item.caption,
          });

          if (mediaId) {
            seededItems.push({
              media: mediaId,
              alt: item.alt,
              caption: item.caption,
              span: item.span || 'full',
              aspectRatio: item.aspectRatio || '16/9',
            });
          }
        }

        if (seededItems.length > 0) {
          seededSections.push({
            blockType: 'mediaGrid' as const,
            columns: (section.columns === 1 ? '1' : '2') as '1' | '2',
            caption: section.caption,
            items: seededItems,
          });
        }
      }
    }

    const projectData = {
      title: project.title,
      slug: project.slug,
      order: i + 1,
      published: true,
      headline: project.headline,
      category: project.category,
      year: project.year,
      coverImage: coverImageId ?? undefined,
      links: project.links,
      summaryParagraphs: project.summaryParagraphs.map((text) => ({ text })),
      tags: project.tags.map((label) => ({ label })),
      credits: project.credits,
      process: project.process,
      sections: seededSections,
    };

    if (existing.docs[0]) {
      await payload.update({
        collection: 'projects',
        id: existing.docs[0].id,
        data: projectData,
        overrideAccess: true,
      });
      console.log(`  [update] Project updated: ${project.slug}`);
    } else {
      await payload.create({
        collection: 'projects',
        data: projectData,
        overrideAccess: true,
      });
      console.log(`  [create] Project created: ${project.slug}`);
    }
  }

  for (let i = 0; i < FALLBACK_FINDER_PHOTOS.length; i++) {
    const photo = FALLBACK_FINDER_PHOTOS[i];
    const seedKey = `finder-photo-${i + 1}`;
    const existing = await payload.find({
      collection: 'finder-photos',
      where: {
        seedKey: {
          equals: seedKey,
        },
      },
      limit: 1,
      overrideAccess: true,
    });

    if (existing.docs[0] && !forceUpdate) {
      console.log(`  [skip] Finder photo already exists: ${seedKey}`);
      continue;
    }

    const mediaId = await ensureMediaAsset(payload, {
      seedKey: `media-${seedKey}`,
      publicPath: photo.src,
      alt: photo.alt,
      category: 'finder',
    });

    if (!mediaId) continue;

    const photoData = {
      label: `Gallery Photo ${i + 1}`,
      image: mediaId,
      alt: photo.alt,
      group: photo.group,
      order: i + 1,
      visible: true,
      seedKey,
    };

    if (existing.docs[0]) {
      await payload.update({
        collection: 'finder-photos',
        id: existing.docs[0].id,
        data: photoData,
        overrideAccess: true,
      });
      console.log(`  [update] Finder photo updated: ${seedKey}`);
    } else {
      await payload.create({
        collection: 'finder-photos',
        data: photoData,
        overrideAccess: true,
      });
      console.log(`  [create] Finder photo created: ${seedKey}`);
    }
  }

  console.log('\nSeed completed successfully!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
