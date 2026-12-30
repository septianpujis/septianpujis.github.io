import { SITE_URL } from "./content";

export const toAbsoluteUrl = (path) => new URL(path, SITE_URL).href;
