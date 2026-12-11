import { createRequire } from 'module';

createRequire(import.meta.url);

// src/index.ts
var ExtendedIndex = () => ({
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
      characters: fileData.frontmatter?.characters
    };
  }
});

export { ExtendedIndex };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map