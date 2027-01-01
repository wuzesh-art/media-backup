export interface MediaFormat {
  formatId: string;
  quality?: string;
  mimeType?: string;
  hasAudio?: boolean;
  fileSizeApprox?: string;
  isProgressive?: boolean;
  ext?: string;
  hasVideo?: boolean;
}

export function mediaType(value?: string | null) {
  return typeof value === "string" ? value.split(";")[0].trim().toLowerCase() : "";
}

export function isBinary(type: string) {
  return /^(audio|video)\/[\w.+-]+$/.test(type) || type === "application/octet-stream";
}

const extensions = new Map([
  ["audio/mpeg", "mp3"], ["audio/mp3", "mp3"], ["audio/mp4", "m4a"],
  ["audio/aac", "aac"], ["audio/ogg", "ogg"], ["audio/opus", "opus"],
  ["audio/wav", "wav"], ["audio/x-wav", "wav"], ["audio/flac", "flac"],
  ["audio/webm", "webm"], ["video/mp4", "mp4"], ["video/webm", "webm"],
  ["video/quicktime", "mov"], ["video/x-matroska", "mkv"], ["video/mpeg", "mpg"],
]);

export function formatKind(format: MediaFormat) {
  const type = mediaType(format.mimeType);
  const ext = typeof format.ext === "string" ? format.ext.toLowerCase().replace(/^\./, "") : "";
  const expected = extensions.get(type);
  // Optional metadata may contradict a MIME, but cannot establish a type alone.
  if (ext && ext !== expected && !(type === "audio/mp4" && ext === "mp4")) return "other";
  if (!isBinary(type)) return "other";
  if (type.startsWith("video/") && format.hasVideo !== false) return "video";
  if (type.startsWith("audio/") && format.hasVideo !== true && format.hasAudio !== false) return "audio";
  return "other";
}

export function dispositionName(header: string | null) {
  const encoded = header?.match(/;\s*filename\*\s*=\s*UTF-8'[^']*'([^;]+)/i);
  if (encoded) {
    try {
      return decodeURIComponent(encoded[1].trim());
    } catch {
      // Fall back to a plain filename when the encoded value is malformed.
    }
  }
  const match = header?.match(/;\s*filename\s*=\s*(?:"([^"]*)"|([^;]+))/i);
  return match?.[1] || match?.[2]?.trim() || "";
}

export function downloadName(type: string, name = "") {
  const leaf = name.split(/[\\/]/).pop() || "";
  const suffix = leaf.split(".").pop()?.toLowerCase();
  const generic = !type || type === "application/octet-stream";
  const knownSuffix = leaf.includes(".") && suffix && Array.from(extensions.values()).includes(suffix);
  const ext = extensions.get(type) || (generic && knownSuffix ? suffix : "bin");
  const stem = leaf.replace(/\.[^.]*$/, "").normalize("NFKC")
    .replace(new RegExp("[^\\p{L}\\p{N} _()-]", "gu"), "_").trim()
    .slice(0, 100).replace(/[\uD800-\uDBFF]$/, "");
  const safe = !stem || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(stem) ? "download" : stem;
  return safe + "." + ext;
}
