export type LegacyDecorProduct = {
  id: string;
  name: string;
  priceCents: number;
  image: string;
  category: string;
  description: string;
  division: "legacy-decor";
};

export const legacyDecorProducts: readonly LegacyDecorProduct[] = [
  {
    id: "legacy-versailles-fountain",
    name: "Versailles Travertine Fountain",
    priceCents: 24900,
    image: "legacy-versailles-fountain.jpg",
    category: "Fountains",
    description:
      "A sculptural water feature designed to bring a quiet, refined moment to your dog’s daily routine.",
    division: "legacy-decor",
  },
  {
    id: "legacy-garden-fountain",
    name: "Garden Stone Pet Fountain",
    priceCents: 17900,
    image: "legacy-garden-fountain.jpg",
    category: "Fountains",
    description:
      "A garden-inspired water feature for a considered indoor pet space.",
    division: "legacy-decor",
  },
  {
    id: "legacy-crown-ceramic-bowl",
    name: "Crown Ceramic Water Bowl",
    priceCents: 7800,
    image: "legacy-ceramic-bowl.jpg",
    category: "Bowls & Feeders",
    description: "A refined ceramic bowl for everyday water or mealtime.",
    division: "legacy-decor",
  },
  {
    id: "legacy-elevated-feeder",
    name: "Royal Elevated Feeding Stand with Bowls",
    priceCents: 13900,
    image: "legacy-elevated-feeder.jpg",
    category: "Bowls & Feeders",
    description:
      "A raised double-bowl feeding station designed for an elegant dining corner.",
    division: "legacy-decor",
  },
  {
    id: "legacy-sovereign-velvet-bed",
    name: "Sovereign Velvet Dog Bed",
    priceCents: 18900,
    image: "prince-bed.jpg",
    category: "Beds & Loungers",
    description:
      "A plush resting place designed to feel at home in a carefully styled room.",
    division: "legacy-decor",
  },
  {
    id: "legacy-atelier-boucle-chaise",
    name: "Atelier Bouclé Chaise",
    priceCents: 27900,
    image: "prince-furniture.jpg",
    category: "Beds & Loungers",
    description:
      "A sculptural lounge piece for pets who deserve their own place in the room.",
    division: "legacy-decor",
  },
  {
    id: "legacy-walnut-daybed",
    name: "Prince Legacy Walnut Daybed",
    priceCents: 32900,
    image: "legacy-walnut-daybed.jpg",
    category: "Beds & Loungers",
    description:
      "An heirloom-inspired daybed that gives your dog a handsome place to rest.",
    division: "legacy-decor",
  },
  {
    id: "legacy-quilted-lounge-blanket",
    name: "Heirloom Quilted Lounge Blanket",
    priceCents: 8900,
    image: "legacy-quilted-blanket.jpg",
    category: "Home Accents",
    description: "A soft quilted layer for a pet bed, sofa, or travel spot.",
    division: "legacy-decor",
  },
  {
    id: "legacy-keepsake-basket",
    name: "Crown-Paw Toy & Keepsake Basket",
    priceCents: 7900,
    image: "legacy-keepsake-basket.jpg",
    category: "Home Accents",
    description:
      "A decorative basket for keeping toys and everyday pet accessories close at hand.",
    division: "legacy-decor",
  },
] as const;

export function getLegacyDecorProduct(
  productId: string,
): LegacyDecorProduct | undefined {
  return legacyDecorProducts.find((product) => product.id === productId);
}
