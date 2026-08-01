/**
 * Random nesting for the capability chain.
 *
 * The chain looked like a bulleted list because every row sat at the same
 * depth. Real chains in the app branch, so these do too — but the nesting is
 * generated rather than authored, and that is the point rather than a shortcut:
 * "Forgive a typo" is not genuinely a child of "Read plain English", and a
 * fixed tree would quietly claim it was. A shape that is different on every
 * load cannot be read as a claim about anything. It is texture.
 *
 * Used twice: once at build time so the served HTML has a valid shape without
 * JavaScript, and once on load so the shape actually changes per visit. The
 * site is static, so the build-time roll alone would only change on deploy.
 *
 * Row heights do not depend on depth, so re-rolling on the client shifts
 * indentation only — never the height of the section.
 */

/**
 * Deepest a row may sit.
 *
 * Two, deliberately. Each level costs INDENT (26px) of label width, and the
 * runs sit two-up in a ~313px column; a third level would start wrapping
 * labels, and a column of ragged wrapped rows is exactly the unclarity this
 * whole layout is trying to avoid. Raising it also means rendering more
 * pass-through lane elements per row — see the note on `lanes` below.
 */
export const MAX_DEPTH = 2;

export interface RowShape {
  /** 1-based: depth 1 hangs directly off the section's root node. */
  depth: number;
  /**
   * Ancestor lanes that need a full-height vertical drawn through this row,
   * because the ancestor occupying them has a later sibling.
   *
   * At MAX_DEPTH 2 this is always either empty or `[0]`, which is why the
   * template renders exactly one lane element per row. Raising MAX_DEPTH means
   * rendering MAX_DEPTH - 1 of them.
   */
  lanes: number[];
  /** The parent's lane, where this row's elbow is drawn. Always depth - 1. */
  elbowLane: number;
  /** Whether the trunk carries on below this row: it has a later sibling. */
  tail: boolean;
}

/**
 * Depths for one run.
 *
 * The first row is always depth 1 — the top of a run hangs off its tag's root
 * node, so a run can never open partway down a branch. After that each row is
 * anywhere from 1 to one deeper than the row above it, which is the only
 * constraint that matters: a node cannot be a grandchild of something that was
 * never rendered.
 */
export function randomDepths(count: number, rand: () => number = Math.random): number[] {
  const depths: number[] = [];
  for (let i = 0; i < count; i += 1) {
    if (i === 0) {
      depths.push(1);
      continue;
    }
    const deepest = Math.min(depths[i - 1] + 1, MAX_DEPTH);
    depths.push(1 + Math.floor(rand() * deepest));
  }
  return depths;
}

/**
 * Turn a depth list into per-row connector instructions.
 *
 * Standard file-tree logic: a lane stays open through a row while the node
 * occupying it still has a sibling to come, and closes as soon as the scan
 * leaves that node's parent.
 */
export function shapeFor(depths: number[]): RowShape[] {
  return depths.map((depth, i) => {
    // Does this row have a later sibling under the same parent?
    let tail = false;
    for (let j = i + 1; j < depths.length; j += 1) {
      if (depths[j] < depth) break; // left this parent entirely
      if (depths[j] === depth) {
        tail = true;
        break;
      }
    }

    const lanes: number[] = [];
    for (let lane = 0; lane <= depth - 2; lane += 1) {
      const ancestorDepth = lane + 1;
      for (let j = i + 1; j < depths.length; j += 1) {
        if (depths[j] <= lane) break; // left the ancestor's parent
        if (depths[j] === ancestorDepth) {
          lanes.push(lane);
          break;
        }
      }
    }

    return { depth, lanes, elbowLane: depth - 1, tail };
  });
}
