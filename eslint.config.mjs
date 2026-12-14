import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  // Standalone design examples bundled with the skill are outside the app.
  globalIgnores([".agents/skills/design-taste-frontend/assets/**"]),
  ...next,
]);
