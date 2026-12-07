export type PulseEventPropValue = string | number | boolean;

export interface PulseAttrOptions {
  immediate?: boolean;
  once?: boolean;
}

/**
 * Build declarative `data-pulse-*` attributes for Server Components and static links.
 * Returns attribute props consumed by `pulse-analytics-sdk` click delegation.
 */
export function pulseEventAttrs(
  eventName: string,
  props?: Record<string, PulseEventPropValue>,
  options?: PulseAttrOptions,
): Record<`data-pulse-${string}`, string | undefined> {
  const attrs: Record<`data-pulse-${string}`, string | undefined> = {
    "data-pulse-event": eventName,
  };
  if (props && Object.keys(props).length > 0) {
    attrs["data-pulse-props"] = JSON.stringify(props);
  }
  if (options?.immediate) {
    attrs["data-pulse-immediate"] = "";
  }
  if (options?.once) {
    attrs["data-pulse-once"] = "";
  }
  return attrs;
}
