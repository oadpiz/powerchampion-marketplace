import { describe, expect, it } from "vitest";
import {
  DEFAULT_FEATURED_TEXT_MODEL_ID,
  FEATURED_TEXT_MODEL_PREFERENCE,
  pickFeaturedTextModel,
} from "../lib/featured-model";
import type { GatewayStatus } from "../lib/gateway-status";

function statusWith(ready: Record<string, boolean>): GatewayStatus {
  return {
    status: "warn",
    summary: "test",
    updated: 0,
    uptime_window_days: 30,
    models: Object.entries(ready).map(([id, isReady]) => ({
      id,
      name: null,
      ready: isReady,
      context_length: null,
      uptime: null,
    })),
  };
}

describe("pickFeaturedTextModel", () => {
  it("prefers glm-5.2-fp8 when it is ready", () => {
    const status = statusWith({ "glm-5.2-fp8": true, "glm-5.3-flash-uncensored": true, "qwen3-vl-30b": true });
    expect(pickFeaturedTextModel(status, FEATURED_TEXT_MODEL_PREFERENCE)).toBe("glm-5.2-fp8");
  });

  it("falls to the second preference when the first is down", () => {
    const status = statusWith({ "glm-5.2-fp8": false, "glm-5.3-flash-uncensored": true, "qwen3-vl-30b": true });
    expect(pickFeaturedTextModel(status, FEATURED_TEXT_MODEL_PREFERENCE)).toBe("glm-5.3-flash-uncensored");
  });

  it("reaches the third preference when only it is ready", () => {
    const status = statusWith({ "glm-5.2-fp8": false, "glm-5.3-flash-uncensored": false, "qwen3-vl-30b": true });
    expect(pickFeaturedTextModel(status)).toBe("qwen3-vl-30b");
  });

  it("returns the first preference, not a blank, when none is ready", () => {
    const status = statusWith({ "glm-5.2-fp8": false, "glm-5.3-flash-uncensored": false, "qwen3-vl-30b": false, "bge-m3": true });
    expect(pickFeaturedTextModel(status, FEATURED_TEXT_MODEL_PREFERENCE)).toBe("glm-5.2-fp8");
    expect(pickFeaturedTextModel(statusWith({}), ["glm-5.3-flash-uncensored", "qwen3-vl-30b"])).toBe("glm-5.3-flash-uncensored");
  });

  it("uses the default model when the status feed is missing", () => {
    expect(DEFAULT_FEATURED_TEXT_MODEL_ID).toBe("glm-5.2-fp8");
    expect(pickFeaturedTextModel(null)).toBe("glm-5.2-fp8");
    expect(pickFeaturedTextModel(undefined, ["glm-5.3-flash-uncensored"])).toBe("glm-5.2-fp8");
    expect(pickFeaturedTextModel({} as GatewayStatus)).toBe("glm-5.2-fp8");
  });
});
