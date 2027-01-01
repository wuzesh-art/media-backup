// Run with Node 24 using node --test tests/media.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { mediaType, isBinary, formatKind, downloadName, dispositionName } from "../src/lib/media.ts";

test("a soundtrack does not turn video into an independent audio format", () => {
  for (const hasAudio of [true, false, undefined]) {
    assert.equal(formatKind({ formatId: "v", mimeType: "video/mp4", hasAudio }), "video");
  }
  assert.equal(formatKind({ formatId: "a", mimeType: "Audio/MPEG; codecs=mp3" }), "audio");
});

test("incomplete or contradictory metadata stays available under Other", () => {
  for (const fields of [
    { hasAudio: true },
    { ext: "mp3" },
    { mimeType: "application/octet-stream" },
    { mimeType: "video/mp4", ext: "mp3" },
    { mimeType: "audio/mpeg", hasVideo: true },
    { mimeType: "audio/mp4", hasAudio: false },
    { mimeType: "video/mp4", hasVideo: false },
  ]) {
    assert.equal(formatKind({ formatId: "test", ...fields }), "other");
  }
});

test("binary response names follow the response MIME", () => {
  for (const [header, suffix] of [
    ["AuDio/MPEG; x=1", "mp3"], ["audio/mp4", "m4a"], ["audio/wav", "wav"],
    ["audio/ogg", "ogg"], ["audio/flac", "flac"], ["VIDEO/MP4", "mp4"],
    ["audio/unknown", "bin"], ["application/octet-stream", "bin"],
  ]) {
    const type = mediaType(header);
    assert.ok(isBinary(type));
    assert.equal(downloadName(type), "download." + suffix);
    assert.equal(downloadName(type, "../file.exe"), "file." + suffix);
  }
  assert.equal(downloadName("application/octet-stream", "clip.mp4"), "clip.mp4");
  for (const type of ["application/json", "text/html", "text/video", "audio/", ""]) {
    assert.equal(isBinary(type), false);
  }
});

test("encoded names take precedence, lose paths and cannot override media extensions", () => {
  const header = "attachment; filename=bad.mp4; filename*=UTF-8''..%2Ftest%20clip.exe";
  assert.equal(downloadName("audio/wav", dispositionName(header)), "test clip.wav");
  assert.equal(dispositionName("attachment; filename*=UTF-8''%ZZ; filename=ok.wav"), "ok.wav");
  assert.equal(downloadName("audio/mpeg", "CON.mp4"), "download.mp3");
});
