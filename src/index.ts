import type { QuartzTransformerPlugin } from "@quartz-community/types";

export const ExtendedIndex: QuartzTransformerPlugin = () => ({
  name: "ExtendedIndex",
  extendContentIndex({ fileData }) {
    return {
      variants: fileData.frontmatter?.variants,
      artTags: fileData.frontmatter?.["art-tags"],
      characters: fileData.frontmatter?.characters,
    };
  },
});