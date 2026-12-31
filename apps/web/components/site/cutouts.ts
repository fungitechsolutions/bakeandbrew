// Cut-out photos on transparent squares, for LiquidReveal. They all sit on
// the same circle (centre 50%, radius 41.67% of the square); a new one has to
// keep that circle or it won't line up with the others.
//
// All CC0, from the WordPress photo directory (wordpress.org/photos/photo/…):
// cup 20865b807e, pie 349675e113, cocktail 479698dcbd, beans 766958710a,
// berries 4806b17fd2, oranges 4726a0e970.

export const cutouts = {
  cup: "/assets/cutouts/cup.webp",
  pie: "/assets/cutouts/pie.webp",
  cocktail: "/assets/cutouts/cocktail.webp",
  beans: "/assets/cutouts/beans.webp",
  berries: "/assets/cutouts/berries.webp",
  oranges: "/assets/cutouts/oranges.webp",
} as const;

export type CutoutPair = { base: string; reveal: string; label: string };

/** What each course makes, and what it's made from. Keyed by course slug. */
export const courseCutouts: Record<string, CutoutPair> = {
  barista: {
    base: cutouts.cup,
    reveal: cutouts.beans,
    label: "A cappuccino with latte art",
  },
  bakery: {
    base: cutouts.pie,
    reveal: cutouts.berries,
    label: "A lattice-topped fruit pie",
  },
  bartending: {
    base: cutouts.cocktail,
    reveal: cutouts.oranges,
    label: "A cocktail with a slice of orange",
  },
};
