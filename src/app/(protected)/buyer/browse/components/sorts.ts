/** Browse sort options — shared by the server page (URL parsing) and the client browser. */
export const SORTS = {
  default: 'Sort: Default',
  'price-asc': 'Price: Low to high',
  'price-desc': 'Price: High to low',
  rating: 'Top rated',
} as const;
export type SortKey = keyof typeof SORTS;
