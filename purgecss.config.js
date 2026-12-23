module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  // MathJax and medium-zoom add elements at runtime, so PurgeCSS cannot see them
  safelist: [/^mjx-/, /^medium-zoom/],
  skippedContentGlobs: ["_site/assets/**/*.html"],
};
