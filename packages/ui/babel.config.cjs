module.exports = api => {
  const esm = api.env('es')
  return {
    presets: [
      ['@babel/preset-env', esm ? { modules: false } : {}],
      ['@babel/preset-react', { runtime: 'automatic' }],
      '@babel/preset-typescript',
    ],
    plugins: [
      'babel-plugin-inline-react-svg',
      [
        'babel-plugin-module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './src',
          },
        },
      ],
      ...(esm ? ['./scripts/babel-plugin-fully-specified.cjs'] : []),
    ],
  }
}
