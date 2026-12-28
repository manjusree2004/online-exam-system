import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { dHash } from "@/server/services/evidence/hashes";
import { haversineKm, textbookPartnerExample } from "@/server/services/research/algorithms";

test("one degree of latitude is about 111 km", () => {
  const km = haversineKm({ lat: 0, lon: 0 }, { lat: 1, lon: 0 });
  assert.ok(km > 110 && km < 112);
});

test("TOPSIS textbook example returns a closeness score for every option", () => {
  const result = textbookPartnerExample();
  assert.equal(result.closeness.length, 3);
  assert.deepEqual([...result.rank].sort(), [0, 1, 2]);
  for (const score of result.closeness) assert.ok(score >= 0 && score <= 1);
  assert.ok(result.closeness[result.rank[0]] >= result.closeness[result.rank[1]]);
  assert.ok(result.closeness[result.rank[1]] >= result.closeness[result.rank[2]]);
});

test("dHash is 16 hex characters and matches identical pixels", async () => {
  const image = await sharp({ create: { width: 32, height: 32, channels: 3, background: "#14362b" } }).jpeg().toBuffer();
  const again = await sharp(image).toBuffer();
  const first = await dHash(image);
  const second = await dHash(again);
  assert.equal(first.length, 16);
  assert.equal(first, second);
});
