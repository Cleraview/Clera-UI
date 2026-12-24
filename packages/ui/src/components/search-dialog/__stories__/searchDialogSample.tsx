import { FiBox, FiDroplet, FiFileText, FiGrid, FiHash } from 'react-icons/fi'
import { Badge } from '@/components/badge'
import type { SearchDialogGroup } from '..'

export const sampleGroups: SearchDialogGroup[] = [
  {
    id: 'components',
    label: 'Components',
    total: 7,
    results: [
      {
        id: 'button-sizes',
        icon: <FiBox />,
        title: 'Button',
        titleMatches: [[0, 6]],
        subtitle: 'Sizes',
        subtitleMatches: [[0, 5]],
        excerpt:
          'Set the button size with xs, sm, md, lg or xl to match the controls around it.',
        excerptMatches: [
          [8, 14],
          [15, 19],
        ],
      },
      {
        id: 'button-icon-only',
        icon: <FiBox />,
        title: 'Button',
        titleMatches: [[0, 6]],
        subtitle: 'Icon only',
        excerpt:
          'Icon only buttons need a label and keep the same size as text buttons.',
        excerptMatches: [
          [10, 17],
          [53, 57],
        ],
      },
      {
        id: 'badge-sizes',
        icon: <FiBox />,
        title: 'Badge',
        subtitle: 'Sizes',
        subtitleMatches: [[0, 5]],
        excerpt:
          'Each size has a fixed height so it never stretches with the text around it.',
        excerptMatches: [[5, 9]],
      },
    ],
  },
  {
    id: 'foundations',
    label: 'Foundations',
    total: 2,
    results: [
      {
        id: 'control-sizes',
        icon: <FiGrid />,
        title: 'Control Sizes',
        titleMatches: [[8, 13]],
        excerpt:
          'The shared size scale for button, input and select keeps controls aligned.',
        excerptMatches: [
          [11, 15],
          [26, 32],
        ],
      },
    ],
  },
  {
    id: 'tokens',
    label: 'Tokens',
    results: [
      {
        id: 'design-tokens-sizing',
        icon: <FiDroplet />,
        title: 'Design Tokens',
        subtitle: 'Sizing',
        excerpt:
          'Control heights come from the size tokens, like --size-control-md.',
        excerptMatches: [[29, 33]],
      },
    ],
  },
]

export const popularGroups: SearchDialogGroup[] = [
  {
    id: 'popular',
    label: 'Popular',
    results: [
      { id: 'getting-started', icon: <FiGrid />, title: 'Getting Started' },
      {
        id: 'color',
        icon: <FiDroplet />,
        title: 'Color',
        badge: (
          <Badge variant="info" size="xs">
            Foundations
          </Badge>
        ),
      },
      {
        id: 'bar',
        icon: <FiBox />,
        title: 'Bar',
        badge: (
          <Badge variant="info" size="xs">
            Charts
          </Badge>
        ),
      },
    ],
  },
]

export const nestedGroups: SearchDialogGroup[] = [
  {
    id: 'components',
    label: 'Components',
    results: [
      {
        id: 'button',
        icon: <FiFileText />,
        title: 'Button',
        titleMatches: [[0, 6]],
        excerpt: 'Buttons start actions in every size, variant and state.',
      },
      {
        id: 'button-sizes',
        icon: <FiHash />,
        title: 'Sizes',
        titleMatches: [[0, 4]],
        excerpt:
          'Set the button size with xs, sm, md, lg or xl to match the controls around it.',
        excerptMatches: [
          [8, 14],
          [15, 19],
        ],
        nested: true,
      },
      {
        id: 'button-icon-only',
        icon: <FiHash />,
        title: 'Icon only',
        excerpt:
          'Icon only buttons need a label and keep the same size as text buttons.',
        excerptMatches: [[10, 17]],
        nested: true,
      },
      {
        id: 'badge',
        icon: <FiFileText />,
        title: 'Badge',
      },
      {
        id: 'badge-sizes',
        icon: <FiHash />,
        title: 'Sizes',
        titleMatches: [[0, 4]],
        nested: true,
      },
    ],
  },
]
