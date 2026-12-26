import site from '@ui/config/site'
import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from '~/config/seo'

export const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: absoluteUrl('/'),
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
    },
    {
      '@type': 'SoftwareSourceCode',
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: absoluteUrl('/'),
      codeRepository: site.repoUrl,
      programmingLanguage: ['TypeScript', 'React'],
      license: 'https://opensource.org/licenses/MIT',
      author: { '@type': 'Person', name: AUTHOR.name },
    },
  ],
}
