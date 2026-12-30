// Fails when a locale's message files do not have exactly the default locale's keys.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGES_DIR = new URL("../messages/", import.meta.url).pathname;
// Keep in sync with routing.defaultLocale in i18n/routing.js.
const REFERENCE_LOCALE = "en";

// An empty {} or [] is a leaf too, so a missing empty container still counts.
const keyPaths = (value, prefix = "") => {
  const entries =
    value && typeof value === "object" ? Object.entries(value) : [];
  if (entries.length === 0) {
    return prefix ? [prefix] : [];
  }
  return entries.flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
};

const readKeys = (locale, file) =>
  new Set(
    keyPaths(
      JSON.parse(readFileSync(join(MESSAGES_DIR, locale, file), "utf8")),
    ),
  );

const locales = readdirSync(MESSAGES_DIR).filter(
  (name) => name !== REFERENCE_LOCALE,
);
const files = readdirSync(join(MESSAGES_DIR, REFERENCE_LOCALE));
const problems = [];

for (const locale of locales) {
  for (const file of files) {
    const reference = readKeys(REFERENCE_LOCALE, file);
    const keys = readKeys(locale, file);
    for (const key of reference)
      if (!keys.has(key)) problems.push(`${locale}/${file}: missing ${key}`);
    for (const key of keys)
      if (!reference.has(key)) problems.push(`${locale}/${file}: extra ${key}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `Message keys match ${REFERENCE_LOCALE} for: ${locales.join(", ")}`,
);
