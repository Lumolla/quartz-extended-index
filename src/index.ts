import type { QuartzTransformerPlugin } from "@quartz-community/types";

export const ExtendedIndex: QuartzTransformerPlugin = () => ({
  name: "ExtendedIndex",

  // Required by the "transformer" category — no-op here.
  markdownPlugins() {
    return [];
  },
  htmlPlugins() {
    return [];
  },

  // The hook that actually does our work.
  extendContentIndex({ fileData }) {
    return {
      variants: fileData.frontmatter?.variants,
      artTags: fileData.frontmatter?.["art-tags"],
      characters: fileData.frontmatter?.characters,
    };
  },
});