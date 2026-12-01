import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  GUIDES_INDEX_DATA,
  GUIDE_ARTICLES,
  GUIDE_PUBLISH_DATE,
  getGuidePageByPath,
  injectGuidePageSeo,
} from './guidePages';

test('guidePages SEO injection renders exact titles, descriptions, canonical, OG/Twitter, single H1, JSON-LD rules, and links', () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const prodLikeHtml = indexHtml.replace(
    /<script type="module" src="\/src\/main\.tsx"><\/script>\s*/i,
    ''
  );

  const allPages = [
    GUIDES_INDEX_DATA,
    GUIDE_ARTICLES['/guides/upscale-720p-to-1080p-video'],
    GUIDE_ARTICLES['/guides/upscale-photo-without-uploading'],
    GUIDE_ARTICLES['/guides/remove-logo-from-your-own-video'],
  ];

  for (const template of [indexHtml, prodLikeHtml]) {
    for (const page of allPages) {
      assert.ok(getGuidePageByPath(page.path));
      assert.ok(getGuidePageByPath(`${page.path}/`));

      const rendered = injectGuidePageSeo(template, page);
      assert.ok(rendered.includes(`<title>${page.title}</title>`));
      assert.ok(rendered.includes(`<meta name="description" content="${page.description}" />`));
      assert.ok(
        rendered.includes(`<link rel="canonical" href="https://clearframe.ai.studio${page.path}" />`)
      );
      assert.ok(
        rendered.includes(`<meta property="og:url" content="https://clearframe.ai.studio${page.path}" />`)
      );
      assert.ok(
        rendered.includes('<meta property="og:image" content="https://clearframe.ai.studio/og-card.png" />')
      );
      assert.ok(
        rendered.includes(
          '<meta property="og:image:alt" content="ClearFrame free video and photo watermark remover and upscaler" />'
        )
      );
      assert.ok(
        rendered.includes(
          '<meta name="twitter:image:alt" content="ClearFrame free video and photo watermark remover and upscaler" />'
        )
      );
      assert.equal((rendered.match(/<h1\b/g) || []).length, 1);
      assert.ok(rendered.includes(`<h1>${page.h1}</h1>`));
      assert.ok(rendered.includes('<noscript>'));
      assert.ok(rendered.includes('href="/guides"'));
      // No leaked home page static sections
      assert.equal(rendered.includes('Free Video Watermark Remover &amp; 4K Upscaler'), false);
      assert.equal(rendered.includes('Is ClearFrame free to use?'), false);
      assert.equal(rendered.toLowerCase().includes('aggregaterating'), false);
      assert.equal(rendered.includes('"@type":"Person"'), false);

      const jsonLdMatches = rendered.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi) || [];
      if (page.kind === 'index') {
        assert.equal(jsonLdMatches.length, 0, '/guides must have no JSON-LD');
        assert.ok(rendered.includes('href="/4k-video-upscaler">4K Video Upscaler</a>'));
        assert.ok(rendered.includes('href="/remove-video-watermark">Video Watermark Remover</a>'));
        assert.ok(rendered.includes('href="/remove-photo-watermark">Photo Watermark Remover</a>'));
        assert.ok(rendered.includes('href="/photo-upscaler">AI Photo Upscaler</a>'));
      } else {
        assert.equal(jsonLdMatches.length, 1, `${page.path} must have exactly 1 JSON-LD block`);
        const rawJson = jsonLdMatches[0].replace(/<\/?script[^>]*>/gi, '').trim();
        assert.equal(rawJson.includes('"author"'), false, 'Article JSON-LD must not include author');
        const parsed = JSON.parse(rawJson) as { '@graph': Array<Record<string, unknown>> };
        assert.equal(parsed['@graph'].length, 2);
        const articleNode = parsed['@graph'][0];
        const faqNode = parsed['@graph'][1];
        assert.equal(articleNode['@type'], 'Article');
        assert.equal(articleNode['headline'], page.h1);
        assert.equal(articleNode['description'], page.description);
        assert.equal(articleNode['datePublished'], GUIDE_PUBLISH_DATE);
        assert.equal(articleNode['dateModified'], GUIDE_PUBLISH_DATE);
        assert.deepEqual(articleNode['publisher'], {
          '@type': 'Organization',
          name: 'ClearFrame',
          url: 'https://clearframe.ai.studio/',
        });
        assert.equal(faqNode['@type'], 'FAQPage');
        const mainEntity = faqNode['mainEntity'] as Array<{
          name: string;
          acceptedAnswer: { text: string };
        }>;
        assert.equal(mainEntity.length, page.faqs.length);
        for (let i = 0; i < page.faqs.length; i++) {
          assert.equal(mainEntity[i].name, page.faqs[i].question);
          assert.equal(mainEntity[i].acceptedAnswer.text, page.faqs[i].answer);
          assert.ok(rendered.includes(page.faqs[i].question));
          assert.ok(rendered.includes(page.faqs[i].answer));
        }
        assert.equal(rendered.includes('<details'), false, 'Guide FAQs must be visible, not collapsed');
      }
    }
  }
});

test('guide articles include required in-body and related tool links and sitemap/llms include all guide URLs', () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const videoGuideHtml = injectGuidePageSeo(
    indexHtml,
    GUIDE_ARTICLES['/guides/upscale-720p-to-1080p-video']
  );
  assert.ok(
    videoGuideHtml.includes(
      'You can run these steps now in the free <a href="/4k-video-upscaler">4K Video Upscaler</a>.'
    )
  );

  const photoGuideHtml = injectGuidePageSeo(
    indexHtml,
    GUIDE_ARTICLES['/guides/upscale-photo-without-uploading']
  );
  assert.ok(photoGuideHtml.includes('href="/privacy.html">Privacy Policy</a>'));

  const logoGuideHtml = injectGuidePageSeo(
    indexHtml,
    GUIDE_ARTICLES['/guides/remove-logo-from-your-own-video']
  );
  assert.ok(
    logoGuideHtml.includes(
      'You can do this now in the free <a href="/remove-video-watermark">Video Watermark Remover</a>.'
    )
  );
  assert.ok(logoGuideHtml.includes('href="/terms.html">Terms of Use</a>'));

  // Home page static HTML contains Our tools and guides + Guides footer link
  assert.ok(indexHtml.includes('<h2>Our tools and guides</h2>'));
  assert.ok(indexHtml.includes('href="/4k-video-upscaler">Free 4K Video Upscaler</a>'));
  assert.ok(indexHtml.includes('href="/remove-video-watermark">Free Video Watermark Remover</a>'));
  assert.ok(indexHtml.includes('href="/remove-photo-watermark">Free Photo Watermark Remover</a>'));
  assert.ok(indexHtml.includes('href="/photo-upscaler">Free AI Photo Upscaler</a>'));
  assert.ok(indexHtml.includes('href="/guides">Guides</a>'));

  // Sitemap contains all 12 URLs with 2026-12-02
  const sitemapXml = fs.readFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), 'utf-8');
  assert.equal((sitemapXml.match(/<url>/g) || []).length, 12);
  assert.equal((sitemapXml.match(/<lastmod>2026-12-02<\/lastmod>/g) || []).length, 12);
  for (const pathItem of [
    '/guides',
    '/guides/upscale-720p-to-1080p-video',
    '/guides/upscale-photo-without-uploading',
    '/guides/remove-logo-from-your-own-video',
  ]) {
    assert.ok(sitemapXml.includes(`<loc>https://clearframe.ai.studio${pathItem}</loc>`));
  }

  // llms.txt includes Guides section without Telea wording
  const llmsTxt = fs.readFileSync(path.resolve(process.cwd(), 'public', 'llms.txt'), 'utf-8');
  assert.ok(llmsTxt.includes('## Guides'));
  assert.ok(llmsTxt.includes('https://clearframe.ai.studio/guides/upscale-720p-to-1080p-video'));
  assert.equal(llmsTxt.toLowerCase().includes('telea'), false);
});
