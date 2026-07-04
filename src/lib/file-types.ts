const EDITABLE_EXTENSIONS = new Set([
  "json",
  "yaml",
  "yml",
  "toml",
  "md",
  "txt",
  "log",
  "xml",
  "html",
  "css",
  "js",
  "jsx",
  "ts",
  "tsx",
  "rs",
  "go",
  "py",
  "sh",
  "sql",
  "csv",
  "ini",
  "conf",
  "env",
]);

const EDITABLE_BASENAMES = new Set(["dockerfile", "makefile", ".gitignore"]);

const PREVIEWABLE_EXTENSIONS = new Set([
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
  "mp4",
  "webm",
  "mov",
  "mkv",
  "pdf",
]);

function baseName(key: string): string {
  const trimmed = key.replace(/\/$/, "");
  const slash = trimmed.lastIndexOf("/");
  return (slash >= 0 ? trimmed.slice(slash + 1) : trimmed).toLowerCase();
}

function extension(key: string): string {
  const name = baseName(key);
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1) : "";
}

/** Whether an object key looks like a text-based file safe to open in Monaco and save back to S3. */
export function isEditableFile(key: string): boolean {
  const name = baseName(key);
  if (EDITABLE_BASENAMES.has(name)) return true;
  return EDITABLE_EXTENSIONS.has(extension(key));
}

/** Whether an object key looks like an image/video/PDF eligible for the "View" preview action. */
export function isPreviewableFile(key: string): boolean {
  return PREVIEWABLE_EXTENSIONS.has(extension(key));
}
