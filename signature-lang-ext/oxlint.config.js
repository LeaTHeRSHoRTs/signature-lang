import { defineConfig } from 'oxlint';
export default defineConfig({
    plugins: [
        "typescript",
        "unicorn",
        "oxc"
    ],
    categories: {
        "correctness": "error"
    },
    rules: {},
    env: {
        builtin: true
    }
});
//# sourceMappingURL=oxlint.config.js.map