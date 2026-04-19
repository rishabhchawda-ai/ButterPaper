import { BASE_URL } from "@butterpaper/config";

export const HOSTED_ButterPaper_URL = "https://app.ButterPaper.ButterPaper.com";
export const LLAMATRACE_URL = "https://llamatrace.com";

export const HOSTED_BASE_URLS = [HOSTED_ButterPaper_URL, LLAMATRACE_URL];

export const IS_HOSTED_DEPLOYMENT = HOSTED_BASE_URLS.includes(BASE_URL);
