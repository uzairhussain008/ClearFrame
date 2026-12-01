export const GUIDE_SITE_URL = 'https://clearframe.ai.studio';
export const GUIDE_PUBLISH_DATE = '2026-12-02';

export type GuideRoutePath =
  | '/guides'
  | '/guides/upscale-720p-to-1080p-video'
  | '/guides/upscale-photo-without-uploading'
  | '/guides/remove-logo-from-your-own-video';

export interface GuideLinkItem {
  label: string;
  href: string;
}

export interface GuideRichSegment {
  text: string;
  href?: string;
}

export type GuideSectionBlock =
  | { type: 'paragraph'; segments: GuideRichSegment[] }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

export interface GuideArticleSection {
  heading: string;
  blocks: GuideSectionBlock[];
}

export interface GuideFaqItem {
  question: string;
  answer: string;
}

export interface GuidesIndexData {
  kind: 'index';
  path: '/guides';
  title: string;
  description: string;
  h1: string;
  intro: string;
  guides: Array<{
    title: string;
    href: string;
    summary: string;
  }>;
  tools: GuideLinkItem[];
}

export interface GuideArticleData {
  kind: 'article';
  path: Exclude<GuideRoutePath, '/guides'>;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: GuideArticleSection[];
  faqs: GuideFaqItem[];
  relatedLinks: GuideLinkItem[];
}

export type GuidePageData = GuidesIndexData | GuideArticleData;

export const GUIDES_INDEX_DATA: GuidesIndexData = {
  kind: 'index',
  path: '/guides',
  title: 'ClearFrame Guides: Video and Photo Upscaling Tips',
  description:
    'Practical guides for upscaling video and photos and removing logos from your own videos with ClearFrame, free and without signup.',
  h1: 'ClearFrame Guides',
  intro:
    "Short, practical guides on getting better results from ClearFrame's video and photo tools. Each guide explains what the tool can and cannot do, so you know what to expect before you start.",
  guides: [
    {
      title: 'How to Upscale 720p Video to 1080p (and What to Expect)',
      href: '/guides/upscale-720p-to-1080p-video',
      summary: 'what upscaling really changes and which mode to pick.',
    },
    {
      title: 'How to Upscale a Photo 2x or 4x Without Uploading It',
      href: '/guides/upscale-photo-without-uploading',
      summary: 'enlarge JPG, PNG and WebP photos locally in your browser.',
    },
    {
      title: 'How to Remove a Logo or Text From Your Own Video',
      href: '/guides/remove-logo-from-your-own-video',
      summary: 'pick the right removal mode and avoid common problems.',
    },
  ],
  tools: [
    { label: '4K Video Upscaler', href: '/4k-video-upscaler' },
    { label: 'Video Watermark Remover', href: '/remove-video-watermark' },
    { label: 'Photo Watermark Remover', href: '/remove-photo-watermark' },
    { label: 'AI Photo Upscaler', href: '/photo-upscaler' },
  ],
};

export const GUIDE_ARTICLES: Record<Exclude<GuideRoutePath, '/guides'>, GuideArticleData> = {
  '/guides/upscale-720p-to-1080p-video': {
    kind: 'article',
    path: '/guides/upscale-720p-to-1080p-video',
    title: 'Upscale 720p Video to 1080p: What to Expect',
    description:
      'Learn how to upscale 720p video to 1080p free, what upscaling can and cannot fix, and whether to use CPU or WebGPU AI mode.',
    h1: 'How to Upscale 720p Video to 1080p (and What to Expect)',
    intro:
      "Going from 720p to 1080p raises the pixel count from about 0.9 million to about 2.1 million, which is 2.25 times as many pixels per frame. That is useful when a clip has to fill a Full HD screen or meet a platform's resolution requirement. It is also easy to expect too much from it, so this guide explains what upscaling does, when it helps, and how to run it in ClearFrame.",
    sections: [
      {
        heading: 'What upscaling actually does',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                text: "A 720p video only contains the detail that was recorded at 720p. Upscaling cannot recover fine detail that was never captured. What it can do is create the extra pixels in a smarter way than simply stretching the image. ClearFrame's built-in mode uses edge-directed reconstruction (NNEDI3), Lanczos resampling and balanced sharpening, so diagonal edges look cleaner and the picture looks less blocky and soft than a plain resize.",
              },
            ],
          },
        ],
      },
      {
        heading: 'When it helps and when it does not',
        blocks: [
          {
            type: 'ul',
            items: [
              'It helps when a clip must be 1080p for an editor, a platform or a larger screen.',
              'It helps when the source is clean but small, such as a screen recording or a well-lit camera clip.',
              'It helps less when the source is heavily compressed, noisy or very dark, because the extra pixels copy those flaws.',
              'It will not turn a blurry or out-of-focus clip into a sharp one.',
            ],
          },
        ],
      },
      {
        heading: 'How to upscale a video in ClearFrame',
        blocks: [
          {
            type: 'ol',
            items: [
              'Open the ClearFrame workspace and upload an MP4, MOV, WebM or MKV file up to 300 MB.',
              'Choose 1080p as the target resolution.',
              'Pick a mode: Built-in CPU or AI Upscaler (see below).',
              'Start processing and wait for it to finish.',
              'Use the before and after slider to check edges, text and faces.',
              'Download the finished MP4. Your original audio track is kept.',
            ],
          },
          {
            type: 'paragraph',
            segments: [
              { text: 'You can run these steps now in the free ' },
              { text: '4K Video Upscaler', href: '/4k-video-upscaler' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Built-in CPU mode or AI Upscaler mode',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                text: 'Built-in CPU mode works on every device and handles clips up to 300 MB. AI Upscaler mode uses WebGPU in browsers that support it and suits shorter clips. If your browser does not support WebGPU, use the built-in mode. If you are unsure which looks better, process a short clip both ways and compare them with the slider.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Tips for better results',
        blocks: [
          {
            type: 'ul',
            items: [
              'Start from the best copy you have. Upscaling a copy that was already compressed and re-uploaded several times gives worse results.',
              'Choose 1080p for 720p sources. Jumping straight to 4K makes a much larger file and the picture will still look soft.',
              'Keep your original file. Upscaling is a one-way change.',
              'Test on a short clip first if your file is large.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does upscaling 720p to 1080p make the video sharper?',
        answer:
          'It can look cleaner and less blocky on a larger screen because edges are rebuilt and lightly sharpened, but it cannot add detail that was never recorded.',
      },
      {
        question: 'Should I upscale 720p straight to 4K?',
        answer:
          'Usually 1080p is enough. Going to 4K creates a much larger file and the footage will still look soft, so only do it if a platform or screen requires 4K.',
      },
      {
        question: 'Is the original audio kept?',
        answer:
          'Yes. ClearFrame keeps your original audio track and keeps it in sync with the processed video.',
      },
    ],
    relatedLinks: [
      { label: '4K Video Upscaler', href: '/4k-video-upscaler' },
      { label: 'Video Watermark Remover', href: '/remove-video-watermark' },
      { label: 'AI Photo Upscaler', href: '/photo-upscaler' },
      { label: 'Photo Watermark Remover', href: '/remove-photo-watermark' },
    ],
  },
  '/guides/upscale-photo-without-uploading': {
    kind: 'article',
    path: '/guides/upscale-photo-without-uploading',
    title: 'Upscale a Photo 2x or 4x Without Uploading It',
    description:
      'Enlarge JPG, PNG or WebP photos 2x or 4x in your browser. See how local AI and Lanczos upscaling work and what limits apply.',
    h1: 'How to Upscale a Photo 2x or 4x Without Uploading It',
    intro:
      "Many online photo enlargers send your picture to a server. ClearFrame's Photo Upscaler works differently: your photo is processed inside your browser, so the image itself is never uploaded. This guide explains how it works, how to choose between 2x and 4x, and what limits to expect.",
    sections: [
      {
        heading: 'Why local processing matters',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                text: "Photos can be personal, unreleased or client work. When the processing runs on your own device, there is no upload step and no copy of your image waiting on someone else's server. The trade-off is that speed depends on your device: a recent laptop or phone is fine, an older one will be slower on large images.",
              },
            ],
          },
        ],
      },
      {
        heading: 'AI upscaling and the Lanczos fallback',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                text: 'When your browser supports WebGPU (or WASM), ClearFrame uses an AI super-resolution model to enlarge the photo. The AI model files may be downloaded to your browser once, and the photo itself stays on your device. If WebGPU is not available, ClearFrame automatically falls back to Lanczos-3, a classic resampling method. Lanczos gives a clean, sharp enlargement but does not reconstruct new detail the way an AI model tries to, so results can look different between devices.',
              },
            ],
          },
        ],
      },
      {
        heading: 'How to upscale a photo',
        blocks: [
          {
            type: 'ol',
            items: [
              'Open the Photo Upscaler and choose a JPG, PNG or WebP photo up to 25 MB.',
              'Select 2x or 4x.',
              'Run the upscale and wait for the progress bar to finish.',
              'Drag the before and after slider to check sharpness, skin, text and edges.',
              'Download the result as PNG or JPG.',
            ],
          },
        ],
      },
      {
        heading: 'Choosing between 2x and 4x',
        blocks: [
          {
            type: 'ul',
            items: [
              'Use 2x for print or screen use where a modest size increase is enough. It is faster and usually looks more natural.',
              'Use 4x for small images such as avatars, old scans or thumbnails that need to become much larger.',
              'Very large increases can look over-smoothed or show artifacts, so compare both if the picture matters.',
            ],
          },
        ],
      },
      {
        heading: 'Limits to know about',
        blocks: [
          {
            type: 'ul',
            items: [
              'Photos up to 25 MB per file.',
              'Output is limited to 8,000 px on the longest side. If the result would be larger, ClearFrame shows a message instead of running out of memory.',
              'Supported formats: JPG, PNG and WebP, with PNG or JPG download.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is my photo uploaded to a server?',
        answer:
          'No. The photo is processed in your browser and is not sent to a server. The AI model files may be downloaded to your browser the first time you use the AI mode.',
      },
      {
        question: 'Why do results look different on different devices?',
        answer:
          'Devices that support WebGPU use AI upscaling, while others use the Lanczos-3 fallback. Both are free and local, but the AI mode may reconstruct detail differently.',
      },
      {
        question: 'What is the maximum size?',
        answer: 'Up to 25 MB per photo, with an output limit of 8,000 px on the longest side.',
      },
    ],
    relatedLinks: [
      { label: 'AI Photo Upscaler', href: '/photo-upscaler' },
      { label: 'Photo Watermark Remover', href: '/remove-photo-watermark' },
      { label: '4K Video Upscaler', href: '/4k-video-upscaler' },
      { label: 'Video Watermark Remover', href: '/remove-video-watermark' },
      { label: 'Privacy Policy', href: '/privacy.html' },
    ],
  },
  '/guides/remove-logo-from-your-own-video': {
    kind: 'article',
    path: '/guides/remove-logo-from-your-own-video',
    title: 'Remove a Logo or Text From Your Own Video',
    description:
      'How to remove a logo, timestamp or text overlay from your own video with Smart Inpaint, Soft Blur or Mosaic, and what to expect.',
    h1: 'How to Remove a Logo or Text From Your Own Video',
    intro:
      'Sometimes your own footage ends up with a logo, timestamp or caption you no longer want: an old channel bug, a date stamp from a camera, or a text overlay from a draft. ClearFrame can help you clean it up. This guide covers when it is appropriate, how to pick a mode, and what to expect.',
    sections: [
      {
        heading: 'Use it only on content you have rights to',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                text: "ClearFrame is meant for videos you own, created yourself or have permission to edit. Do not use it to remove watermarks from other people's work. Read the ",
              },
              { text: 'Terms of Use', href: '/terms.html' },
              { text: ' for details.' },
            ],
          },
        ],
      },
      {
        heading: 'The three removal modes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Smart Inpaint reconstructs the covered area from the surrounding pixels. It works best for corner logos and static text on fairly even backgrounds.',
              'Soft Blur smooths the area. It is a safe choice when the background is moving fast.',
              'Mosaic pixelates the area. It is useful when you want to hide something rather than make it vanish.',
            ],
          },
        ],
      },
      {
        heading: 'How to do it step by step',
        blocks: [
          {
            type: 'ol',
            items: [
              'Open the ClearFrame workspace and upload an MP4, MOV, WebM or MKV file up to 300 MB.',
              'Turn on watermark removal.',
              'Draw a selection box around the logo or text. Draw it tight, only slightly larger than the mark.',
              'Choose Smart Inpaint, Soft Blur or Mosaic.',
              'If the mark only appears for part of the clip, set a start and end time in seconds for that box.',
              'Start processing and compare the result with the before and after slider.',
              'Download the finished MP4. Your original audio is kept.',
            ],
          },
          {
            type: 'paragraph',
            segments: [
              { text: 'You can do this now in the free ' },
              { text: 'Video Watermark Remover', href: '/remove-video-watermark' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        heading: 'Why a mark may still be visible',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                text: 'Removal works by guessing what was behind the mark. On a plain wall or sky the guess is usually convincing. On faces, fine patterns or fast movement, you may see smudges or a faint outline. Smaller boxes give better results, so use one box per mark instead of one large box. If Smart Inpaint leaves a smudge, try Soft Blur on that area.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Practical tips',
        blocks: [
          {
            type: 'ul',
            items: [
              'Keep your original file. Processed video cannot be turned back into the original.',
              'Download promptly. Temporary video files on the server are deleted automatically after 15 minutes.',
              'Test on a short clip first if your file is large.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use ClearFrame on any video?',
        answer: 'Only on videos you own or have permission to edit. See the Terms of Use.',
      },
      {
        question: 'Why is there still a smudge where the logo was?',
        answer:
          'The tool reconstructs the area from surrounding pixels, which is harder on moving or detailed backgrounds. Use a tighter box or try Soft Blur.',
      },
      {
        question: 'Can I remove a logo that only appears for a few seconds?',
        answer:
          'Yes. Set a start and end time in seconds for the selection box so removal only runs while the mark is visible.',
      },
    ],
    relatedLinks: [
      { label: 'Video Watermark Remover', href: '/remove-video-watermark' },
      { label: '4K Video Upscaler', href: '/4k-video-upscaler' },
      { label: 'Photo Watermark Remover', href: '/remove-photo-watermark' },
      { label: 'AI Photo Upscaler', href: '/photo-upscaler' },
      { label: 'Terms of Use', href: '/terms.html' },
    ],
  },
};

export function getGuidePageByPath(pathname: string): GuidePageData | null {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (normalized === '/guides') {
    return GUIDES_INDEX_DATA;
  }
  if (
    normalized === '/guides/upscale-720p-to-1080p-video' ||
    normalized === '/guides/upscale-photo-without-uploading' ||
    normalized === '/guides/remove-logo-from-your-own-video'
  ) {
    return GUIDE_ARTICLES[normalized];
  }
  return null;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderSegmentsHtml(segments: GuideRichSegment[]): string {
  return segments
    .map((segment) =>
      segment.href
        ? `<a href="${escapeHtml(segment.href)}">${escapeHtml(segment.text)}</a>`
        : escapeHtml(segment.text)
    )
    .join('');
}

function renderArticleBlockHtml(block: GuideSectionBlock): string {
  if (block.type === 'paragraph') {
    return `<p>${renderSegmentsHtml(block.segments)}</p>`;
  }
  if (block.type === 'ul') {
    return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
  }
  return `<ol>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`;
}

export function renderGuideStaticBody(page: GuidePageData, useH1: boolean): string {
  const headingTag = useH1
    ? `<h1>${escapeHtml(page.h1)}</h1>`
    : `<p><strong>${escapeHtml(page.h1)}</strong></p>`;

  const footerHtml = `<footer>
    <span>ClearFrame — Free video and photo watermark remover and upscaler · Videos up to 300 MB · Photos up to 25 MB</span>
    <nav aria-label="Footer links">
      <a href="/">Home</a> ·
      <a href="/remove-video-watermark">Remove Video Watermark</a> ·
      <a href="/4k-video-upscaler">4K Video Upscaler</a> ·
      <a href="/remove-photo-watermark">Photo Watermark Remover</a> ·
      <a href="/photo-upscaler">Photo Upscaler</a> ·
      <a href="/guides">Guides</a> ·
      <a href="/privacy.html">Privacy</a> ·
      <a href="/terms.html">Terms</a> ·
      <a href="/about.html">About &amp; Contact</a>
    </nav>
  </footer>`;

  const headerHtml = `<header>
    <a href="/"><strong>ClearFrame</strong></a>
    <nav aria-label="Tool navigation">
      <a href="/">Workspace</a> ·
      <a href="/remove-video-watermark">Remove Video Watermark</a> ·
      <a href="/4k-video-upscaler">4K Video Upscaler</a> ·
      <a href="/remove-photo-watermark">Photo Watermark Remover</a> ·
      <a href="/photo-upscaler">Photo Upscaler</a> ·
      <a href="/guides">Guides</a>
    </nav>
  </header>`;

  if (page.kind === 'index') {
    const guidesListHtml = page.guides
      .map(
        (guide) =>
          `<li><a href="${escapeHtml(guide.href)}">${escapeHtml(guide.title)}</a>: ${escapeHtml(guide.summary)}</li>`
      )
      .join('');
    const toolsListHtml = page.tools
      .map((tool) => `<li><a href="${escapeHtml(tool.href)}">${escapeHtml(tool.label)}</a></li>`)
      .join('');

    return `<div class="cf-static">
  ${headerHtml}
  <main>
    <article>
      <section>
        ${headingTag}
        <p>${escapeHtml(page.intro)}</p>
        <ul>${guidesListHtml}</ul>
      </section>
      <section>
        <h2>Tools</h2>
        <ul>${toolsListHtml}</ul>
      </section>
    </article>
  </main>
  ${footerHtml}
</div>`;
  }

  const sectionsHtml = page.sections
    .map(
      (section) => `<section>
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.blocks.map(renderArticleBlockHtml).join('\n      ')}
    </section>`
    )
    .join('\n    ');

  const faqsHtml = page.faqs
    .map(
      (faq) =>
        `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`
    )
    .join('\n      ');

  const relatedHtml = page.relatedLinks
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
    .join('');

  return `<div class="cf-static">
  ${headerHtml}
  <main>
    <article>
      <section>
        ${headingTag}
        <p>${escapeHtml(page.intro)}</p>
      </section>
      ${sectionsHtml}
      <section>
        <h2>Frequently asked questions</h2>
        ${faqsHtml}
      </section>
      <section>
        <h2>Related tools</h2>
        <ul>${relatedHtml}</ul>
      </section>
    </article>
  </main>
  ${footerHtml}
</div>`;
}

export function injectGuidePageSeo(
  htmlTemplate: string,
  page: GuidePageData,
  siteUrl: string = GUIDE_SITE_URL
): string {
  const cleanBase = siteUrl.replace(/\/$/, '');
  const canonicalUrl = `${cleanBase}${page.path}`;
  const ogImageUrl = `${cleanBase}/og-card.png`;
  const escapedTitle = escapeHtml(page.title);
  const escapedDescription = escapeHtml(page.description);
  const escapedCanonical = escapeHtml(canonicalUrl);
  const escapedImage = escapeHtml(ogImageUrl);

  let html = htmlTemplate;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapedDescription}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${escapedCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[^>]*>/i,
    `<meta property="og:type" content="${page.kind === 'article' ? 'article' : 'website'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${escapedCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapedDescription}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[^>]*>/i,
    `<meta property="og:image" content="${escapedImage}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[^>]*>/i,
    '<meta property="og:image:alt" content="ClearFrame free video and photo watermark remover and upscaler" />'
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapedDescription}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[^>]*>/i,
    `<meta name="twitter:image" content="${escapedImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"[^>]*>/i,
    '<meta name="twitter:image:alt" content="ClearFrame free video and photo watermark remover and upscaler" />'
  );

  if (page.kind === 'index') {
    html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '');
  } else {
    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: page.h1,
          description: page.description,
          datePublished: GUIDE_PUBLISH_DATE,
          dateModified: GUIDE_PUBLISH_DATE,
          image: ogImageUrl,
          publisher: {
            '@type': 'Organization',
            name: 'ClearFrame',
            url: `${cleanBase}/`,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    }).replaceAll('<', '\\u003c');

    let replacedJsonLd = false;
    html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, () => {
      if (!replacedJsonLd) {
        replacedJsonLd = true;
        return `<script type="application/ld+json">${jsonLd}</script>\n    `;
      }
      return '';
    });
  }

  const staticReplacement = `<div id="root">${renderGuideStaticBody(page, true)}</div>\n    <noscript>${renderGuideStaticBody(page, false)}</noscript>`;
  if (/<div\s+id="root">[\s\S]*?<\/noscript>/i.test(html)) {
    html = html.replace(/<div\s+id="root">[\s\S]*?<\/noscript>/i, staticReplacement);
  } else {
    html = html.replace(/<div\s+id="root">[\s\S]*?<\/div>/i, staticReplacement);
  }

  return html;
}
