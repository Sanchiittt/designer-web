export type Project = {
  slug: string;
  title: string;
  images: string[];
  description: string;
  furniture: string[];
  photographer: string;
  stylist: string;
};

export const projects: Project[] = [
  {
    slug: "st-james-park-apartment",
    title: "ST JAMES'S PARK APARTMENT",
    images: [
      "/images/projects/stjames/1.jpg",
      "/images/projects/stjames/2.jpg",
      "/images/projects/stjames/3.jpg",
      "/images/projects/stjames/4.jpg",
      "/images/projects/stjames/5.jpg",
      "/images/projects/stjames/6.jpg",
      "/images/projects/stjames/7.jpg",
      "/images/projects/stjames/8.jpg",
      "/images/projects/stjames/9.jpg",
      "/images/projects/stjames/10.jpg",
      "/images/projects/stjames/11.jpg",
      "/images/projects/stjames/12.jpg",
      "/images/projects/stjames/13.jpg",
    ],
    description:
      "On the 14th floor in the heart of St James’s, this layered home was designed as a pied-à-terre for a young family...",
    furniture: [
      "The Kreef Stool",
      "The Waves Rug",
      "Patch in Cerulean",
      "Afua in Walnut",
    ],
    photographer: "Kensington Leverne",
    stylist: "Anna Sheridan",
  },

  // ➜ ADD 17 MORE PROJECTS SAME WAY


{
  slug: "belgravia-jewel-box",
  title: "BELGRAVIA JEWEL BOX",
  images: [
    "/images/projects/belgravia/1.jpg",
    "/images/projects/belgravia/2.jpg",
    "/images/projects/belgravia/3.jpg",
    "/images/projects/belgravia/4.jpg",
    "/images/projects/belgravia/5.jpg",
    "/images/projects/belgravia/6.jpg",
    "/images/projects/belgravia/7.jpg",
    "/images/projects/belgravia/8.jpg",
    "/images/projects/belgravia/9.jpg",
    "/images/projects/belgravia/10.jpg",
    "/images/projects/belgravia/11.jpg",
    "/images/projects/belgravia/12.jpg",
    "/images/projects/belgravia/13.jpg",
  ],
  description:
    "A refined London residence designed with a layered, collected approach...",
  furniture: [
    "Custom Sofa",
    "Oak Dining Table",
    "Studio Ashby Armchair",
  ],
  photographer: "James McDonald",
  stylist: "Anna Sheridan",
},



{
  slug: "villa-robert-graves",
  title: "Villa Robert Graves, La Residencia Belmond",
  images: [
    "/images/projects/villarobert/1.jpg",
    "/images/projects/villarobert/2.jpg",
    "/images/projects/villarobert/3.jpg",
    "/images/projects/villarobert/4.jpg",
    "/images/projects/villarobert/5.jpg",
    "/images/projects/villarobert/6.jpg",
    "/images/projects/villarobert/7.jpg",
    "/images/projects/villarobert/8.jpg",
    "/images/projects/villarobert/9.jpg",
    "/images/projects/villarobert/10.jpg",
    "/images/projects/villarobert/11.jpg",
    "/images/projects/villarobert/12.jpg",
    "/images/projects/villarobert/13.jpg",
  ],
  description:
    "We brought our soulful, eclectic approach to Villa Robert Graves through a thoughtful renovation that celebrates Mallorca’s rich artistic heritage and natural beauty. Embracing the villa’s original charm, we curated antique pieces from the estate alongside Spanish artifacts, working closely with local artisans to incorporate Mallorcan linens, blown glass lamps, and expressive ceramics. The villa is adorned with pieces from La Residencia’s celebrated art collection, curated by the Sheridan family since 1984, reflecting Belmond’s ongoing commitment to regional culture. With interiors that echo the surrounding UNESCO-listed Tramuntana mountains, we layered oak, green-stained timber, terracotta, and forged iron with dynamic patterns, expressive rugs, and characterful antiques to create a warm, vibrant, and immersive indoor-outdoor living experience.",
  furniture: [
    "Custom Sofa",
    "Oak Dining Table",
    "Studio Ashby Armchair",
  ],
  photographer: "James McDonald",
  stylist: "Anna Sheridan",
},




];




export const PROJECTS = [
  {
    slug: "st-james-park-apartment",
    title: "ST JAMES'S PARK APARTMENT",
    src: "/images/projects/1.jpg",
  },
  {
    slug: "villa-robert-graves",
    title: "VILLA ROBERT GRAVES, LA RESIDENCIA BELMOND",
    src: "/images/projects/2.jpg",
  },
  {
    slug: "st-germain-grand-apartment",
    title: "ST GERMAIN GRAND APARTMENT",
    src: "/images/projects/3.jpg",
  },
  {
    slug: "parkside-family-home",
    title: "PARKSIDE FAMILY HOME",
    src: "/images/projects/4.jpg",
  },
  {
    slug: "san-francisco-apartment",
    title: "SAN FRANCISCO APARTMENT",
    src: "/images/projects/5.jpg",
  },
  {
    slug: "belgravia-jewel-box",
    title: "BELGRAVIA JEWEL BOX",
    src: "/images/projects/6.jpg",
  },
  {
    slug: "mayfair-pied-a-terre",
    title: "MAYFAIR PIED-À-TERRE",
    src: "/images/projects/7.jpg",
  },
  {
    slug: "brighton-beach-house",
    title: "BRIGHTON BEACH HOUSE",
    src: "/images/projects/8.jpg",
  },
  {
    slug: "parisian-bolthole",
    title: "PARISIAN BOLTHOLE",
    src: "/images/projects/9.jpg",
  },
  {
    slug: "kensington-pied-a-terre",
    title: "KENSINGTON PIED-À-TERRE",
    src: "/images/projects/10.jpg",
  },
  {
    slug: "holland-park-townhouse",
    title: "HOLLAND PARK TOWNHOUSE",
    src: "/images/projects/11.jpg",
  },
  {
    slug: "the-blewcoat-school",
    title: "THE BLEWCOAT SCHOOL",
    src: "/images/projects/12.jpg",
  },
  {
    slug: "kensington-villa",
    title: "KENSINGTON VILLA",
    src: "/images/projects/13.jpg",
  },
  {
    slug: "sophies-family-home",
    title: "SOPHIE'S FAMILY HOME",
    src: "/images/projects/14.jpg",
  },
  {
    slug: "kensington-family-townhouse",
    title: "KENSINGTON FAMILY TOWNHOUSE",
    src: "/images/projects/15.jpg",
  },
  {
    slug: "peter-pan-house",
    title: "PETER PAN HOUSE",
    src: "/images/projects/16.jpg",
  },
  {
    slug: "covent-garden-penthouse",
    title: "COVENT GARDEN PENTHOUSE",
    src: "/images/projects/17.jpg",
  },
  {
    slug: "riverside-penthouse",
    title: "RIVERSIDE PENTHOUSE",
    src: "/images/projects/18.jpg",
  },
];
