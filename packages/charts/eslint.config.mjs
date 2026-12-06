import baseConfig from '../ui/eslint.config.mjs'

export default [
  ...baseConfig,
  {
    files: [
      'src/components/*/buildOption/**/*.ts',
      'src/components/*/buildOption.ts',
    ],
    rules: {
      'max-lines': [
        'error',
        { max: 300, skipBlankLines: false, skipComments: false },
      ],
    },
  },
]
