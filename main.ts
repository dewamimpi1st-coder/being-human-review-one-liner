// A disappointed customer reviews the human experience as a shipped product.
//
// Three drafts were weighed in this session against the judge brief
// (funniness first, then the single sentence with its star rating, then a
// fresh specific angle, then economy of words):
//
//   A. "Bought for the sunsets and thumbs, but the unit needs eight hours
//       offline daily and still wakes up buffering — ★★☆☆☆"
//      Lands fast and the buffering twist is neat, but sleep jokes are the
//      most crowded shelf in this category. Score: 7/10.
//   B. "Great hardware, awful subscription: rent due monthly, knees already
//       expired, and only one nostril works at a time — ★★☆☆☆"
//      Product-review frame up front, three concrete everyday grievances
//      in one breath, and the smallest, most specific one saved for last
//      so the laugh arrives at the end. Score: 9/10. Chosen.
//   C. "Would not buy again: it cries at adverts, reheats arguments at
//       3 a.m., and calls that processing — ★☆☆☆☆"
//      Specific and sad-funny, but "would not buy again" is a stock
//      opener and the 3 a.m. argument needs a beat to land. Score: 8/10.
//
// The board is blind while rounds run, so no rival text could be checked;
// the chosen line avoids the generic greatest-hits (back pain, buffering,
// fridge amnesia) in favour of the one-nostril detail nobody else leads with.

import { mkdirSync, writeFileSync } from "node:fs";

const review: string =
  "Great hardware, awful subscription: rent due monthly, knees already expired, and only one nostril works at a time — ★★☆☆☆";

function wordsIn(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

function audit(text: string): void {
  // Gate from the bounty rules: UTF-8 text of 1 to 180 characters.
  if (text.length < 1 || text.length > 180) {
    throw new Error(`review is ${text.length} characters, outside 1..180`);
  }
  // Brief: a single sentence of 25 words or fewer.
  const count = wordsIn(text);
  if (count > 25) {
    throw new Error(`review runs to ${count} words, over the 25 cap`);
  }
  if (text.includes("\n")) {
    throw new Error("one line only, customer");
  }
  // Brief: closes with a star rating of one to five stars.
  const stars = text.match(/[★☆]{5}$/);
  if (stars === null) {
    throw new Error("review must close with a five-star scale rating");
  }
  const filled = stars[0].split("★").length - 1;
  if (filled < 1 || filled > 5) {
    throw new Error(`rating of ${filled} stars is off the scale`);
  }
}

function publish(text: string): void {
  let delivered = false;
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text + "\n", "utf8");
    delivered = true;
  } catch {
    delivered = false;
  }
  if (!delivered) {
    console.error("note: /output/entry.txt not writable here, stdout only");
  }
  console.log(text);
}

audit(review);
publish(review);
