// PostCSS configuration
// Tailwind CSS v4 introduces a dedicated PostCSS plugin (`@tailwindcss/postcss`).
// The plugin will process your styles and automatically include Tailwind
// directives, so no extra setup is strictly required, but you can still
// register other PostCSS plugins such as autoprefixer.

export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {}
  }
};
