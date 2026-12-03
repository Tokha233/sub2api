// Compare literal template attributes and translation keys in both executable distributions.
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const { babelParse, walk } = createRequire(path.resolve("frontend/package.json"))("vue/compiler-sfc");
const names = [
  "AdminPaymentPlansView-B4i-R3So.js", "AdminPaymentDashboardView-dcOhRyGW.js", "LoadingSpinner-QBNI-TwV.js",
];

function literals(root, name) {
  const groups = { classes: new Set(), iconNames: new Set(), translations: new Set() };
  const code = fs.readFileSync(path.join(root, "assets", name), "utf8");
  walk(babelParse(code, { sourceType: "module" }), {
    enter(node) {
      if (node.type === "ObjectProperty" && node.value.type === "StringLiteral") {
        const key = node.key.name || node.key.value;
        if (key === "class") groups.classes.add(node.value.value);
        if (key === "name") groups.iconNames.add(node.value.value);
      }
      if (node.type === "StringLiteral" && /^(admin|payment|groups|common|keys|pagination)\./.test(node.value)) {
        groups.translations.add(node.value);
      }
    },
  });
  return Object.fromEntries(Object.entries(groups).map(([key, values]) => [key, [...values].sort()]));
}

const [reference, build, destination] = process.argv.slice(2);
const result = {};
for (const filename of names) {
  const expected = literals(reference, filename);
  const actual = literals(build, filename);
  if (JSON.stringify(expected) !== JSON.stringify(actual)) {
    for (const key of Object.keys(expected)) {
      const missing = expected[key].filter(value => !actual[key].includes(value));
      const extra = actual[key].filter(value => !expected[key].includes(value));
      if (missing.length || extra.length) console.error(filename, key, { missing, extra });
    }
    process.exitCode = 1;
  }
  result[filename] = expected;
}
fs.writeFileSync(destination, JSON.stringify(result, null, 2) + "\n");
