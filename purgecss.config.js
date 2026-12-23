module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  // MathJax adds its elements at runtime, so PurgeCSS cannot see them
  safelist: [/^mjx-/],
  skippedContentGlobs: ["_site/assets/**/*.html"],
};
