/**
 * Organizations and projects shown in the logo strips of the three members'
 * portfolios, merged and de-duplicated (Code Talent and QualiTEC appear on
 * two of them). Image files were copied from those portfolios into
 * `public/logos/`; Dylan's portfolio lists its organizations as text, so
 * those render as wordmarks rather than invented logos.
 *
 * - aina-fandresena.aura-plus.site — Code Talent, ICPP Conformité, Vita'Now,
 *   OffRec, QualiTEC, Infinilight
 * - herizo-niaina.aura-plus.site — Code Talent, QualiTEC, Web Makis
 * - dylanrakotonarivo.com — MIEL, JK Glow, Association Gazela,
 *   ADES Madagascar, Tao Fy, ONG Habaka
 */
export interface Partner {
  name: string;
  /** Logo under /public; omitted for text-only wordmarks. */
  logo?: string;
  /** Wide logos already contain the name, so the label is not repeated. */
  wide?: boolean;
  /** The artwork has light text, so it sits on a dark chip in both themes. */
  onDark?: boolean;
}

export const PARTNERS: Partner[] = [
  { name: "Code Talent", logo: "/logos/code-talent.webp" },
  { name: "ICPP Conformité", logo: "/logos/icpp.svg", wide: true, onDark: true },
  { name: "MIEL" },
  { name: "Vita'Now", logo: "/logos/vita-now.webp" },
  { name: "JK Glow" },
  { name: "OffRec", logo: "/logos/offrec.svg" },
  { name: "Association Gazela" },
  { name: "QualiTEC", logo: "/logos/qualitec.webp", wide: true },
  { name: "ADES Madagascar" },
  { name: "Infinilight", logo: "/logos/infinilight.webp" },
  { name: "Tao Fy" },
  { name: "Web Makis", logo: "/logos/webmaki.webp" },
  { name: "ONG Habaka" },
];
