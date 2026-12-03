// Compile against the same Vue runtime that is already in the deployed application.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { createRequire, stripTypeScriptTypes } = require("node:module");
const frontend = createRequire(path.join(__dirname, "../frontend/package.json"));
const { parse, compileScript, compileStyle, babelParse, version } = frontend("vue/compiler-sfc");

const imports = {
  vue: ["vendor-vue-mZacBF33.js", {
    defineComponent: "d", onMounted: "o", createBlock: "C", withCtx: "K",
    createElementVNode: "A", createVNode: "l", createElementBlock: "y",
    createCommentVNode: "D", toDisplayString: "E", unref: "u", ref: "r",
    withDirectives: "L", createTextVNode: "G", vModelCheckbox: "a1", vModelText: "M",
    renderList: "P", computed: "c", Fragment: "F", vModelSelect: "a0",
    normalizeClass: "z", openBlock: "B",
  }],
  "vue-i18n": ["vendor-i18n-1r-cM2kS.js", { useI18n: "u" }],
  "@/api/client": ["index-BTWvRt85.js", { apiClient: "f", default: "f" }],
  "@/utils/apiError": ["index-BTWvRt85.js", { extractApiErrorMessage: "j" }],
  "@/components/layout/AppLayout.vue": ["AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js", { default: "_" }],
  "@/views/admin/ops/components/OpsSystemLogTable.vue": ["OpsSystemLogTable.vue_vue_type_script_setup_true_lang-DLg-LDkY.js", { default: "_" }],
  "./AdminAffiliateRecordsTable.vue": ["AdminAffiliateRecordsTable.vue_vue_type_script_setup_true_lang-rS56btwL.js", { default: "_" }],
};

function linkRuntimeImports(code) {
  const { program } = babelParse(code, { sourceType: "module" });
  for (const decl of program.body.slice().reverse()) {
    if (decl.type !== "ImportDeclaration") continue;
    const spec = decl.source.value;
    if (spec.startsWith("./") && spec.endsWith(".js")) continue;
    const target = imports[spec];
    if (!target) throw new Error("Missing deployed module mapping for " + spec);
    const names = decl.specifiers.map((item) => {
      const name = item.type === "ImportDefaultSpecifier" ? "default" : item.imported?.name;
      const exported = target[1][name];
      if (!exported) throw new Error("Missing deployed export mapping for " + spec + "." + name);
      return exported + " as " + item.local.name;
    });
    const source = JSON.stringify("./" + target[0]);
    const mapped = names.length ? "import { " + names.join(", ") + " } from " + source : "import " + source;
    code = code.slice(0, decl.start) + mapped + ";" + code.slice(decl.end);
  }
  return code;
}

function compile(filename) {
  if (version !== "3.5.43") throw new Error("The deployment uses Vue 3.5.43, found " + version);
  const { descriptor, errors } = parse(fs.readFileSync(filename, "utf8"), { filename });
  if (errors.length) throw new Error(errors.join("\n"));
  const blocks = [descriptor.script, descriptor.scriptSetup, descriptor.template, ...descriptor.styles];
  if (blocks.some((block) => block?.src) || descriptor.customBlocks.length) {
    throw new Error("External SFC blocks and custom blocks require a separate loader");
  }
  const id = crypto.createHash("sha256").update(path.basename(filename)).digest("hex").slice(0, 12);
  const scope = "data-v-" + id;
  const scoped = descriptor.styles.some((block) => block.scoped);
  const script = compileScript(descriptor, {
    id, inlineTemplate: true, isProd: true, genDefaultAs: "__recoveredComponent",
    templateOptions: { compilerOptions: { hoistStatic: false } },
  });
  let js = script.content;
  if (script.lang === "ts") js = stripTypeScriptTypes(js, { mode: "transform" });
  js = linkRuntimeImports(js);
  if (scoped) js += "\n__recoveredComponent.__scopeId = " + JSON.stringify(scope) + ";";
  const css = descriptor.styles.map((block) => {
    if (block.module || block.lang && block.lang !== "css") throw new Error("CSS modules and preprocessors require a separate loader");
    const style = compileStyle({ id: scope, filename, source: block.content, scoped: block.scoped, isProd: true });
    if (style.errors.length) throw new Error(style.errors.join("\n"));
    return style.code;
  }).join("\n");
  if (css) js += "\nconst style = document.createElement('style');\nstyle.textContent = " + JSON.stringify(css) + ";\ndocument.head.appendChild(style);";
  return js + "\nexport default __recoveredComponent;\n";
}

const [source, output] = process.argv.slice(2);
fs.writeFileSync(output, compile(source));
