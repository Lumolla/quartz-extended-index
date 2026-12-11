import { createRequire } from 'module';

createRequire(import.meta.url);

// src/index.ts
var ExtendedIndex = () => ({
  name: "ExtendedIndex",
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