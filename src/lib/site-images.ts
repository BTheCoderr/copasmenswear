/**
 * Central image map for Copa’s Men Wear.
 * Swap Unsplash `photo-*` slugs (or switch to `/images/...` local files) here only.
 *
 * All URLs use images.unsplash.com — stable CDN paths with explicit width + quality.
 */

/** ~6×6 dark block; keeps blur placeholder tiny and on-brand. */
export const EDITORIAL_IMAGE_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAGAAoDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCcADT//9k=";

function unsplash(photoSlug: string, width: number, quality = 85): string {
  return `https://images.unsplash.com/photo-${photoSlug}?auto=format&fit=crop&q=${quality}&w=${width}`;
}

/** Strongest full-bleed editorial — dark, campaign, suited. */
export const heroImages = {
  primary: {
    src: unsplash("1611605698335-8b146981bcd4", 2400, 88),
    alt: "Editorial campaign — tailored black suiting, low key light and cinematic shadow",
  },
} as const;

/** About column portrait — proportion, lapel, restrained luxury. */
export const aboutImages = {
  portrait: {
    src: unsplash("1617137968427-85924c800a22", 1400),
    alt: "Portrait in tailored navy suiting — editorial fit, warm shadow falloff",
  },
} as const;

export const editorialImages = [
  {
    src: unsplash("1507679799987-c73779587ccf", 1400),
    alt: "Full-length tailored silhouette — chiaroscuro menswear portrait",
    caption: "Silhouette study",
    span: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[28rem]",
  },
  {
    src: unsplash("1620012253295-c15cc3e65df4", 1000),
    alt: "Folded shirting stack — muted tones, tactile editorial styling",
    caption: "Shirting discipline",
    span: "lg:col-span-1",
    aspect: "aspect-square sm:aspect-[5/4]",
  },
  {
    src: unsplash("1610652492500-d90349f4b84f", 1000),
    alt: "Polished leather oxford — warm low light on dark surface",
    caption: "The last inch",
    span: "lg:col-span-1",
    aspect: "aspect-square sm:aspect-[5/4]",
  },
] as const;

/** Wedding section mosaic — groom, ceremony, celebration, party. */
export const weddingImages = [
  {
    src: unsplash("1590661910355-ee17a23b5350", 1800),
    alt: "Groom in refined wedding tailoring — soft directional light",
  },
  {
    src: unsplash("1519741497674-611481863552", 1200),
    alt: "Wedding ceremony moment — formal black tie discipline",
  },
  {
    src: unsplash("1606800052052-a08af7148866", 1200),
    alt: "Celebration in timeless formal attire — evening warmth",
  },
  {
    src: unsplash("1469371670808-613ccf69d6de", 1400),
    alt: "Groomsmen in coordinated suiting — editorial wedding party",
  },
] as const;

/** Prom / young formal — confident, modern black-tie energy. */
export const promImages = {
  primary: {
    src: unsplash("1594938298603-c8148c4dae90", 1400),
    alt: "Young formal portrait — sharp black tie, editorial restraint",
  },
} as const;

/** Tailoring / craft — hands, measure, jacket architecture (not retail floor). */
export const craftImages = {
  primary: {
    src: unsplash("1558171813-3c8d70be6b88", 1600),
    alt: "Tailoring in progress — measuring tape and suiting detail in low light",
  },
} as const;

/** Tailoring / occasions card image (distinct from craft hero). */
export const detailsImages = {
  bespokeCard: {
    src: unsplash("1497366814353-421037fb9d76", 1400),
    alt: "Fine suiting cloth and lapel — editorial still life, low light",
  },
} as const;

export type GalleryCategory =
  | "Suits"
  | "Tailoring"
  | "Accessories"
  | "Editorial"
  | "Wedding"
  | "Prom";

export type GalleryTileConfig = {
  category: GalleryCategory;
  tagline: string;
  src: string;
  alt: string;
  layout: string;
};

/**
 * Mosaic — each asset is unique vs hero, about, editorial trio, wedding grid,
 * occasions, and craft (no obvious repeats on the same scroll).
 */
export const galleryImages: readonly GalleryTileConfig[] = [
  {
    category: "Suits",
    tagline: "Editorial structure",
    src: unsplash("1560250097-0b93528c311a", 1800),
    alt: "Man in charcoal suiting adjusting his jacket — low light, editorial frame",
    layout:
      "col-span-2 aspect-[3/4] sm:aspect-[5/4] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[min(32rem,70vh)]",
  },
  {
    category: "Wedding",
    tagline: "Aisle-ready",
    src: unsplash("1511285560585-74b93403a89c", 1400),
    alt: "Couple in wedding attire — formal tailoring, soft evening contrast",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-5 lg:row-span-1 lg:aspect-auto lg:min-h-[15.5rem]",
  },
  {
    category: "Prom",
    tagline: "Sharp young lines",
    src: unsplash("1549420654-710eb49bb6d2", 1400),
    alt: "Young man in black tie — confident posture, cinematic shadow",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-5 lg:row-span-1 lg:aspect-auto lg:min-h-[15.5rem]",
  },
  {
    category: "Tailoring",
    tagline: "The measure of it",
    src: unsplash("1571019613454-5cb4f59d1f82", 1600),
    alt: "Hands fitting a jacket on a client — tailoring session in muted light",
    layout:
      "col-span-2 aspect-[21/11] sm:aspect-[2/1] lg:col-span-4 lg:aspect-auto lg:min-h-[14rem]",
  },
  {
    category: "Accessories",
    tagline: "Finishing fidelity",
    src: unsplash("1549298916-b41d501d3772", 1200),
    alt: "Oxford dress shoes with patina — warm highlight on dark leather",
    layout:
      "col-span-1 aspect-square lg:col-span-4 lg:aspect-auto lg:min-h-[14rem]",
  },
  {
    category: "Editorial",
    tagline: "Campaign stillness",
    src: unsplash("1519075307064-38db76981660", 1400),
    alt: "Formal tailoring portrait — restrained styling, deep shadows",
    layout:
      "col-span-1 aspect-square lg:col-span-4 lg:aspect-auto lg:min-h-[14rem]",
  },
  {
    category: "Suits",
    tagline: "Evening line",
    src: unsplash("1539109136881-3be0616acf4b", 1600),
    alt: "Runway-inspired suiting moment — structured shoulders, moody grade",
    layout:
      "col-span-2 aspect-[3/4] sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[18rem]",
  },
  {
    category: "Wedding",
    tagline: "Party, refined",
    src: unsplash("1520854225137-2b65f84d5ea4", 1400),
    alt: "Groom in black suit outdoors — editorial wedding portrait",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-3 lg:aspect-auto lg:min-h-[18rem]",
  },
  {
    category: "Prom",
    tagline: "Night-of details",
    src: unsplash("1601923996259-08b5b7ae5b43", 1400),
    alt: "Formal evening wear — tailored lines and subdued highlights",
    layout:
      "col-span-1 aspect-[5/6] lg:col-span-3 lg:aspect-auto lg:min-h-[18rem]",
  },
] as const;
