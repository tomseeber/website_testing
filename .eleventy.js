module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");

  // Set HTML escaping to false
  eleventyConfig.setLiquidOptions({
    htmlEscape: false
  });

  // Set Nunjucks options
  eleventyConfig.setNunjucksEnvironmentOptions({
    autoescape: false
  });

  // Add collections for blog posts
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/posts/*.md").sort(function(a, b) {
      return b.date - a.date;
    });
  });

  // Add date filter
  eleventyConfig.addFilter("date", function(date) {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  // Add safe filter for Nunjucks
  eleventyConfig.addFilter("safe", function(content) {
    return content;
  });

  // Add html filter to prevent double escaping
  eleventyConfig.addFilter("html", function(content) {
    return content;
  });

  // Add head filter to get first N items
  eleventyConfig.addFilter("head", function(array, n) {
    return array.slice(0, n);
  });

  // Add truncate filter
  eleventyConfig.addFilter("truncate", function(str, length) {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
};
