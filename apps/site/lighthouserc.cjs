const port = process.env.SITE_LH_PORT || '4173'
const base = `http://127.0.0.1:${port}`
const desktop = process.env.SITE_LH_PRESET === 'desktop'

module.exports = {
  ci: {
    collect: {
      startServerCommand: `node scripts/start.mjs out ${port}`,
      startServerReadyPattern: 'Site on',
      url: [`${base}/`, `${base}/components/button/`],
      numberOfRuns: 3,
      settings: {
        ...(desktop ? { preset: 'desktop' } : {}),
        chromeFlags: '--headless=new --no-sandbox',
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 1 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: `.lighthouseci/${desktop ? 'desktop' : 'mobile'}`,
    },
  },
}
