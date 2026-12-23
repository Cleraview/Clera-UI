import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const WORKSPACE_ROOT = path.resolve(__dirname, '../..')
const PACKAGES_ROOT = path.join(WORKSPACE_ROOT, 'packages')
const fromRoot = (...parts) => path.join(WORKSPACE_ROOT, ...parts)
const shim = file => path.join(__dirname, 'src/storybook', file)

const findPackageSrc = dir => {
  let current = dir
  while (current && current !== path.dirname(current)) {
    if (
      fs.existsSync(path.join(current, 'package.json')) &&
      fs.existsSync(path.join(current, 'src'))
    ) {
      return path.join(current, 'src')
    }
    current = path.dirname(current)
  }
  return null
}

export default {
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ['ts', 'tsx'],
  transpilePackages: [
    '@clera/ui',
    '@clera/charts',
    '@clera/docs',
    '@clera/tokens',
  ],
  outputFileTracingRoot: WORKSPACE_ROOT,
  experimental: {
    optimizePackageImports: ['@clera/ui', '@clera/charts', '@clera/docs'],
  },
  webpack: (config, { webpack }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@ui': fromRoot('packages/ui/src'),
      '@charts': fromRoot('packages/charts/src'),
      '@tokens': fromRoot('packages/tokens/src'),
      '@clera/docs': fromRoot('packages/docs/src'),
      '@mdx-js/react$': require.resolve('@mdx-js/react'),
      '@storybook/addon-docs/blocks$': shim('blocks.tsx'),
      '@storybook/addon-docs/mdx-react-shim$': require.resolve('@mdx-js/react'),
      'storybook/actions$': shim('actions.ts'),
      'storybook/preview-api$': shim('previewApi.ts'),
    }

    const imageRule = config.module.rules.find(
      rule => rule?.test instanceof RegExp && rule.test.test('.svg')
    )
    if (imageRule) imageRule.exclude = /\.svg$/
    config.module.rules.push({ test: /\.svg$/, use: ['@svgr/webpack'] })

    config.module.rules.push({
      test: /\.mdx$/,
      use: [
        {
          loader: '@mdx-js/loader',
          options: {
            providerImportSource: '@mdx-js/react',
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeSlug],
          },
        },
      ],
    })

    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^@\//, resource => {
        const context = resource.context ?? ''
        if (!context.startsWith(PACKAGES_ROOT)) return
        const src = findPackageSrc(context)
        if (src) resource.request = path.join(src, resource.request.slice(2))
      })
    )

    if (process.env.SITE_DEBUG) config.optimization.minimize = false
    return config
  },
}
