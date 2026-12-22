// Each comparison article and the live lab use the same named inputs.
export const comparisonCases = [
  {
    slug: 'bubble-sort-vs-selection-sort',
    algorithms: ['bubble', 'selection'],
    samples: [
      { id: 'in-order', label: 'Already ordered', array: [1, 2, 3, 4, 5, 6] },
      { id: 'reversed', label: 'Reversed', array: [6, 5, 4, 3, 2, 1] }
    ]
  },
  {
    slug: 'insertion-sort-vs-bubble-sort',
    algorithms: ['insertion', 'bubble'],
    samples: [
      { id: 'small-last', label: 'Smallest last', array: [2, 3, 4, 5, 6, 1] },
      { id: 'large-first', label: 'Largest first', array: [6, 1, 2, 3, 4, 5] }
    ]
  },
  {
    slug: 'merge-sort-vs-quick-sort',
    algorithms: ['merge', 'quick'],
    samples: [
      { id: 'eight-distinct', label: 'Distinct keys', array: [1, 2, 3, 4, 5, 6, 7, 8] },
      { id: 'eight-equal', label: 'Equal keys', array: [4, 4, 4, 4, 4, 4, 4, 4] }
    ]
  },
  {
    slug: 'counting-sort-vs-radix-sort',
    algorithms: ['counting', 'radix'],
    samples: [
      { id: 'close-ids', label: 'Nearby IDs', array: [11, 15, 12, 14, 13] },
      { id: 'distant-id', label: 'One distant ID', array: [11, 15, 12, 14, 913] }
    ]
  }
];

export function comparisonPreset(id) {
  for (const { algorithms, samples } of comparisonCases) {
    const sample = samples.find(item => item.id === id);
    if (sample) return { algorithms: [...algorithms], array: [...sample.array] };
  }
  return null;
}
