/**
 * Tag to colour mapping, reproduced from the app's `shared/config/tags.ts`.
 *
 * Tags are open-ended, so a colour cannot be assigned per name up front. The
 * app hashes the tag into a fixed six-slot palette with FNV-1a, which means the
 * same tag always gets the same colour. Reproducing the hash exactly (rather
 * than picking colours by hand) is what keeps a tag on this page the same
 * colour it would be in the product.
 *
 * The palette values point at `--lin-tag-*`, defined per theme in global.css.
 */

/** Palette slots a tag can hash into. Order is stable: reordering recolours
 *  every existing tag, so append rather than reorder. */
const TAG_PALETTE = [
  "var(--lin-tag-1)",
  "var(--lin-tag-2)",
  "var(--lin-tag-3)",
  "var(--lin-tag-4)",
  "var(--lin-tag-5)",
  "var(--lin-tag-6)",
];

/** Colour for the untagged section, deliberately outside the palette. */
const UNTAGGED_COLOR = "var(--lin-tag-none)";

/** FNV-1a, 32-bit. Same function the app uses, so the colours agree. */
function hashTag(tag: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < tag.length; i += 1) {
    hash ^= tag.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** Stable colour for a tag; the untagged colour when there is no tag. */
export function tagColor(tag?: string): string {
  return tag ? TAG_PALETTE[hashTag(tag) % TAG_PALETTE.length] : UNTAGGED_COLOR;
}
