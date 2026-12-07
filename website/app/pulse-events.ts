"use client";

import { createEventTracker } from "pulse-analytics-sdk";

/** Desktop installer / binary download clicked from homepage or changelog */
export const trackAppDownload = createEventTracker<{
  platform: string;
  arch: string;
  kind: string;
  version: string;
  fileName: string;
  recommended: boolean;
  source: string;
}>("app_download", undefined, { immediate: true, flush: true });

/** User manually switched tabs in the homepage Application Showcase */
export const trackShowcaseTabSwitch = createEventTracker<{
  tab: string;
  label: string;
}>("showcase_tab_switch");

/** User switched slides / skins in the libmpv Player Carousel */
export const trackPlayerSkinPreview = createEventTracker<{
  skin: string;
  trigger: "prev" | "next" | "dot";
}>("player_skin_preview");

/** User opened a full-size screenshot zoom modal */
export const trackScreenshotZoom = createEventTracker<{
  section: string;
  alt: string;
}>("screenshot_zoom");

/** User expanded an FAQ accordion item on the landing page */
export const trackFaqExpand = createEventTracker<{
  question: string;
  index: number;
}>("faq_expand");

/** User interacted with naming convention tabs or copy buttons in docs */
export const trackDocsNamingInteract = createEventTracker<{
  action: "switch_tab" | "copy_format";
  tab: "movies" | "shows";
}>("docs_naming_interact");
