/**
 * The theme switch's wave.
 *
 * Geometry only. The colours live in `global.css` with the rest of the theme
 * tokens, and the wiring is in `Header.astro`.
 *
 * WHAT IS BEING DRAWN. A view transition gives us two stacked snapshots of
 * the page, the outgoing theme and the incoming one, and lets each be clipped
 * independently. This module generates the two clips, frame by frame:
 *
 *   incoming  an undulating disc opening from the toggle button
 *   outgoing  the whole viewport, with that same disc punched out of it, plus
 *             a handful of thin undulating rings punched out ahead of it
 *
 * Where neither snapshot paints, you see straight through to the background
 * of `::view-transition` itself, which is a violet-to-white gradient. So the
 * rings read as bands of light racing out in front of the new theme and the
 * old theme closing behind them. That is the whole trick: nothing is drawn on
 * top of anything, the wave is a hole.
 *
 * WHY KEYFRAMES RATHER THAN TWO ENDPOINTS. `clip-path: path()` only
 * interpolates between paths with identical command sequences, and even then
 * it would interpolate point to point in a straight line, which turns an
 * expanding wobble into a stretching stamp. Emitting the shape at a series of
 * instants lets the wobble's phase travel as the wave grows, which is the
 * difference between a ripple and a rubber band. The browser still eases
 * between the frames, so STEPS only has to be dense enough that the eye reads
 * it as continuous.
 *
 * COST. The strings are the cost: STEPS x (1 + 2 x rings) outlines x POINTS
 * points, which at the numbers below is about 20,000 coordinate pairs and
 * some 180KB of string per switch. All of it is built once, synchronously,
 * inside the click, and is garbage a moment later; the whole handler,
 * building plus starting the transition, measured a median of 12ms.
 *
 * Raising POINTS or the ring count is the thing to watch, and not because of
 * the strings. Animating `clip-path` is not a compositor operation: every
 * frame is a real repaint of a viewport-sized layer with this path as the
 * clip, and that is the budget a phone runs out of first.
 */

/** Samples per outline. Twelve per lobe, which is where the wobble stops
 *  looking faceted; the circle itself is smooth long before that. */
const POINTS = 84;

/** Shapes emitted across the animation. The browser eases between them. */
const STEPS = 16;

/** Waves around the circumference. Seven reads as a ripple; three reads as a
 *  blob, and a dozen reads as a gear. */
const LOBES = 7;

/** Wobble depth as a fraction of the radius. A second, faster harmonic at
 *  55% of this rides on top so the outline never looks like a clean sine. */
const AMPLITUDE = 0.065;

/** How far the phase rotates over the whole animation, in radians. This is
 *  what makes the edge travel rather than simply scale. */
const SWIRL = 2.6;

/**
 * Final radius as a multiple of the distance to the furthest corner.
 *
 * Must clear 1 / (1 - total amplitude), or the troughs of the wobble leave a
 * sliver of the old theme in the far corner on the last frame. Total
 * amplitude is AMPLITUDE x 1.55, so the floor is about 1.11; 1.18 is that
 * with room to spare.
 */
const REACH = 1.18;

/**
 * The rings, each `[radius as a multiple of the front, thickness as a
 * fraction of its own radius]`. Ordered outward, thinning as they go, so the
 * group decays the way a struck surface does instead of reading as five
 * copies of one ring. All of them are past the far corner by the last frame,
 * so they leave the screen rather than winking out.
 */
const RINGS: ReadonlyArray<readonly [number, number]> = [
  [1.09, 0.016],
  [1.16, 0.013],
  [1.23, 0.011],
  [1.3, 0.009],
  [1.37, 0.007],
  [1.44, 0.005],
];

export interface WavePoint {
  x: number;
  y: number;
}

export interface WaveClips {
  /** For `::view-transition-new(root)`: the advancing front. */
  incoming: Keyframe[];
  /** For `::view-transition-old(root)`: everything else, minus the rings. */
  outgoing: Keyframe[];
}

/**
 * Distance from `origin` to the furthest corner of a `width` x `height` box.
 * The furthest, not the nearest: a front that stops short leaves a wedge of
 * the old theme standing in one corner, which is the one artefact people
 * notice.
 */
function reachFrom(origin: WavePoint, width: number, height: number): number {
  return Math.hypot(
    Math.max(origin.x, width - origin.x),
    Math.max(origin.y, height - origin.y),
  );
}

/**
 * Both clip tracks for one switch.
 *
 * `evenodd` is doing real work on the outgoing path. Every subpath is a
 * closed outline, so a point is painted when an odd number of them enclose
 * it: inside the front, the viewport rectangle plus the front plus both
 * outlines of every ring come to an even count and the old theme is gone;
 * within a ring's band only that ring's outer outline encloses the point, so
 * it is even once more and the band is a hole too. No subtraction needed, and
 * adding a ring cannot break the ones around it.
 */
export function waveClips(
  origin: WavePoint,
  width: number,
  height: number,
): WaveClips {
  const far = reachFrom(origin, width, height);

  // The unit circle, sampled once. Every outline in every frame is this,
  // scaled, so the trig runs POINTS times per frame rather than per outline.
  const cos: number[] = [];
  const sin: number[] = [];
  for (let i = 0; i < POINTS; i++) {
    const angle = (i / POINTS) * Math.PI * 2;
    cos.push(Math.cos(angle));
    sin.push(Math.sin(angle));
  }

  /** The radial wobble at a given phase, as a multiplier per sample. */
  const wobbleAt = (phase: number): number[] => {
    const out: number[] = [];
    for (let i = 0; i < POINTS; i++) {
      const angle = (i / POINTS) * Math.PI * 2;
      out.push(
        1 +
          AMPLITUDE * Math.sin(LOBES * angle + phase) +
          AMPLITUDE * 0.55 * Math.sin(LOBES * 1.7 * angle - phase * 1.3),
      );
    }
    return out;
  };

  /** One closed outline. Integer coordinates: at these radii the rounding is
   *  far below the wobble, and it is a fifth of the string. */
  const outline = (radius: number, wobble: number[]): string => {
    let d = "";
    for (let i = 0; i < POINTS; i++) {
      const r = radius * wobble[i];
      d += (i === 0 ? "M" : "L");
      d += Math.round(origin.x + cos[i] * r);
      d += " ";
      d += Math.round(origin.y + sin[i] * r);
    }
    return d + "Z";
  };

  const incoming: Keyframe[] = [];
  const outgoing: Keyframe[] = [];
  const viewport = `M0 0H${Math.ceil(width)}V${Math.ceil(height)}H0Z`;

  for (let step = 0; step <= STEPS; step++) {
    const offset = step / STEPS;
    const radius = far * REACH * offset;
    const phase = offset * SWIRL;

    // The rings run a little behind the front's phase, so the group looks
    // like one wave passing rather than several in lockstep.
    const frontWobble = wobbleAt(phase);
    const ringWobble = wobbleAt(phase + 0.3);

    const front = outline(radius, frontWobble);

    let bands = "";
    for (const [multiple, thickness] of RINGS) {
      const outer = radius * multiple;
      const inner = outer * (1 - thickness);
      // Skip a ring thinner than a pixel: in the first frames it is a
      // degenerate pair of outlines that can only produce speckle.
      if (outer - inner < 1) continue;
      bands += outline(outer, ringWobble);
      bands += outline(inner, ringWobble);
    }

    incoming.push({ clipPath: `path("${front}")`, offset });
    outgoing.push({
      clipPath: `path(evenodd, "${viewport}${front}${bands}")`,
      offset,
    });
  }

  return { incoming, outgoing };
}
