export default {
  pages: ['Components/Button'],
  nav: {
    top: ['Overview', 'Getting Started', 'Changelog'],
    sections: [
      { title: 'Foundations', overview: undefined },
      { title: 'Components', overview: 'Components' },
      { title: 'Hooks', overview: 'Hooks Index' },
      { title: 'Charts', overview: 'Charts/Overview' },
      { title: 'Guides', overview: undefined },
    ],
    hidden: ['Not Found', 'Partials/'],
    order: {
      Foundations: [
        'Accessibility',
        'Border',
        'Color',
        'Elevation',
        'Radius',
        'Sizing',
        'Spacing',
        'Tokens',
        'Typography',
      ],
      'Foundations/Border': ['Border Width', 'Dividers'],
      'Foundations/Elevation': ['Surfaces', 'Shadows', 'Layering'],
      'Foundations/Radius': ['Radius Scale', 'Nested Radius', 'Shapes'],
      'Foundations/Sizing': [
        'Control Sizes',
        'Icon Sizes',
        'Target Size',
        'Density',
      ],
      'Foundations/Spacing': ['Spacing Scale', 'Component Spacing', 'Layout'],
      'Foundations/Typography': ['Fonts', 'Type Scale', 'Text Styles', 'Code'],
    },
  },
}
