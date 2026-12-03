// Compare literal template attributes and translation keys in both executable distributions.
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const { babelParse, walk } = createRequire(path.resolve("frontend/package.json"))("vue/compiler-sfc");
const names = [
  "RedeemView-BbGVZMkV.js", "RedeemView-BmaGg9Iu.js",
  "GroupBadge.vue_vue_type_script_setup_true_lang-BJq8Sd5I.js", "GroupOptionItem-DjYE2got.js",
  "ConfirmDialog.vue_vue_type_script_setup_true_lang-CCJ_15pR.js",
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
      if (node.type === "StringLiteral" && /^(admin|redeem|groups|common|keys|pagination)\./.test(node.value)) {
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
  if (JSON.stringify(expected) !== JSON.stringify(actual)) throw new Error("Template mismatch in " + filename);
  result[filename] = expected;
}
fs.writeFileSync(destination, JSON.stringify(result, null, 2) + "\n");
