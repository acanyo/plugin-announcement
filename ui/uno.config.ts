import presetHaloDesignTokens from "@halo-dev/design-tokens/unocss";
import { defineConfig, presetWind4, transformerCompileClass } from "unocss";

const haloDesignTokens = presetHaloDesignTokens({ preset: "wind4" });

export default defineConfig({
  presets: [
    presetWind4({
      dark: {
        dark: '[data-theme="dark"]',
      },
      preflights: {
        reset: false,
        theme: false,
        property: false,
      },
      variablePrefix: "announcement-",
    }),
    {
      ...haloDesignTokens,
      preflights: [],
    },
  ],
  transformers: [transformerCompileClass({ classPrefix: "announcement-" })],
  outputToCssLayers: {
    cssLayerName: (layer) =>
      layer === "default"
        ? "halo-plugins.announcement"
        : `halo-plugins.announcement.${layer}`,
  },
});
