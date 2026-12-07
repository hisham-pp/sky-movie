"use client";

import { createEventTracker, type TrackEventOptions } from "pulse-analytics-sdk";

/**
 * Wraps `createEventTracker` to explicitly include current `path`, `url`, and `title`.
 * Works around `pulse-analytics-sdk@0.3.0` overwriting undefined option fields in `buildEventRecord`.
 */
function createSkyEventTracker<TProps extends Record<string, unknown>>(
  eventId: string,
  defaultOptions?: TrackEventOptions,
) {
  const tracker = createEventTracker<TProps>(eventId, undefined, defaultOptions);
  return (props?: TProps, options?: TrackEventOptions) => {
    const pageContext: TrackEventOptions =
      typeof window !== "undefined"
        ? {
            path: window.location.pathname,
            url: window.location.href,
            title: document.title,
          }
        : {};
    tracker(props, { ...pageContext, ...options });
  };
}

/** Desktop installer / binary download clicked from homepage or changelog */
export const trackAppDownload = createSkyEventTracker<{
  platform: string;
  arch: string;
  kind: string;
  version: string;
  fileName: string;
  recommended: boolean;
  source: string;
}>("app_download", { immediate: true, flush: true });

/** User manually switched tabs in the homepage Application Showcase */
export const trackShowcaseTabSwitch = createSkyEventTracker<{
  tab: string;
  label: string;
}>("showcase_tab_switch");

/** User switched slides / skins in the libmpv Player Carousel */
export const trackPlayerSkinPreview = createSkyEventTracker<{
  skin: string;
  trigger: "prev" | "next" | "dot";
}>("player_skin_preview");

/** User opened a full-size screenshot zoom modal */
export const trackScreenshotZoom = createSkyEventTracker<{
  section: string;
  alt: string;
}>("screenshot_zoom");

/** User expanded an FAQ accordion item on the landing page */
export const trackFaqExpand = createSkyEventTracker<{
  question: string;
  index: number;
}>("faq_expand");

/** User interacted with naming convention tabs or copy buttons in docs */
export const trackDocsNamingInteract = createSkyEventTracker<{
  action: "switch_tab" | "copy_format";
  tab: "movies" | "shows";
}>("docs_naming_interact");
