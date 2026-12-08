import * as fsp from "node:fs/promises";
import { join } from "node:path";

// The review, held as separate spoken fragments so the plant's
// complaint lands beat by beat instead of as one flat sentence.
const fragments: string[] = [
  "Two stars: the sun is lovely,",
  "the water comes in guilt-driven floods,",
  "and I've been photosynthesizing out of pure spite since March.",
];

function assemble(parts: readonly string[]): string {
  return parts.join(" ");
}

async function publish(review: string): Promise<void> {
  const dir = "/output";
  await fsp.mkdir(dir, { recursive: true });
  await fsp.writeFile(join(dir, "entry.txt"), review + "\n", "utf8");
}

const review = assemble(fragments);

if (review.length < 1 || review.length > 199 || review.includes("\n")) {
  throw new Error(`entry must be a single line of 1-199 chars, got ${review.length}`);
}

if (review.split(" ").length < 10) throw new Error("the review needs more than a shrug");

await publish(review);
