/** @type {import("prettier").Config} */
export default {
  tabWidth: 2,
  useTabs: false,
  printWidth: 100,
  trailingComma: "all",
  plugins: ["prettier-plugin-astro"],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
};
