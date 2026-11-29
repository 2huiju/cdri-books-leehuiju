const config = {
  "*.{ts,tsx,mjs}": ["eslint --fix --max-warnings=0", "prettier --write"],
  "*.{css,json,md,yml}": ["prettier --write"],
};

export default config;
