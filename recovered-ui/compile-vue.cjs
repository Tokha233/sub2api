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
    normalizeClass: "z", openBlock: "B", createSlots: "O", renderSlot: "I",
    watch: "w", reactive: "p", withModifiers: "W",
  }],
  "vue-router": ["vendor-vue-mZacBF33.js", { useRouter: "_" }],
  "@/stores": ["index-BTWvRt85.js", { useAppStore: "a" }],
  "@/stores/app": ["index-BTWvRt85.js", { useAppStore: "a" }],
  "@/api/payment": ["payment-8kxkFfNf.js", { paymentAPI: "p" }],
  "@/api/admin/payment": ["index-BTWvRt85.js", { adminPaymentAPI: "aq" }],
  "@/components/common/BaseDialog.vue": ["index-BTWvRt85.js", { default: "m" }],
  "@/components/icons/Icon.vue": ["index-BTWvRt85.js", { default: "_" }],
  "@/components/common/Pagination.vue": ["Pagination-DZro0usr.js", { default: "P" }],
  "@/components/common/Select.vue": ["Select-Cc9QzODT.js", { default: "S" }],
  "@/components/common/DataTable.vue": ["DataTable-CubB2AM0.js", { default: "D" }],
  "@/components/payment/OrderTable.vue": ["OrderTable.vue_vue_type_script_setup_true_lang-CtM9qGfA.js", { default: "_" }],
  "@/components/payment/OrderStatusBadge.vue": ["OrderStatusBadge.vue_vue_type_script_setup_true_lang-bSMQ0Ado.js", { default: "_" }],
  "@/components/payment/currency": ["currency-DpW1WrYL.js", { currencySymbol: "c" }],
  "vue-i18n": ["vendor-i18n-1r-cM2kS.js", { useI18n: "u" }],
  "@/api/client": ["index-BTWvRt85.js", { apiClient: "f", default: "f" }],
  "@/utils/apiError": ["index-BTWvRt85.js", { extractApiErrorMessage: "j", extractI18nErrorMessage: "H" }],
  "@/components/layout/AppLayout.vue": ["AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js", { default: "_" }],
  "@/views/admin/ops/components/OpsSystemLogTable.vue": ["OpsSystemLogTable.vue_vue_type_script_setup_true_lang-DLg-LDkY.js", { default: "_" }],
  "./AdminAffiliateRecordsTable.vue": ["AdminAffiliateRecordsTable.vue_vue_type_script_setup_true_lang-rS56btwL.js", { default: "_" }],
};

function linkRuntimeImports(code, localFiles) {
  const { program } = babelParse(code, { sourceType: "module" });
  for (const decl of program.body.slice().reverse()) {
    if (decl.type !== "ImportDeclaration") continue;
    const spec = decl.source.value;
    if (Object.hasOwn(localFiles, spec)) continue;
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

function compile(filename, localFiles, exportName = "default") {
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
  js = linkRuntimeImports(js, localFiles);
  if (scoped) js += "\n__recoveredComponent.__scopeId = " + JSON.stringify(scope) + ";";
  const css = descriptor.styles.map((block) => {
    if (block.module || block.lang && block.lang !== "css") throw new Error("CSS modules and preprocessors require a separate loader");
    const style = compileStyle({ id: scope, filename, source: block.content, scoped: block.scoped, isProd: true });
    if (style.errors.length) throw new Error(style.errors.join("\n"));
    return style.code;
  }).join("\n");
  if (css) js += "\nconst style = document.createElement('style');\nstyle.textContent = " + JSON.stringify(css) + ";\ndocument.head.appendChild(style);";
  return js + (exportName === "default"
    ? "\nexport default __recoveredComponent;\n"
    : "\nexport { __recoveredComponent as " + exportName + " };\n");
}

// Some deployed chunks contain both a page and its local components. Rollup
// combines those sources while leaving imports of existing release chunks intact.
async function build(source, output, entry) {
  const localFiles = entry.vue_dependencies || {};
  if (!Object.keys(localFiles).length) {
    fs.writeFileSync(output, compile(source, localFiles, entry.vue_export));
    return;
  }
  // Use the Rollup installed for Vite under pnpm's isolated dependency layout.
  // A standalone compiler installation can supply the same pinned package.
  let requireBuildTool = frontend;
  try {
    requireBuildTool = createRequire(frontend.resolve("vite/package.json"));
  } catch (error) {
    if (error.code !== "MODULE_NOT_FOUND") throw error;
  }
  const rollup = requireBuildTool("rollup");
  if (rollup.VERSION !== "4.54.0") throw new Error("The deployment lockfile specifies Rollup 4.54.0, found " + rollup.VERSION);
  const bundle = await rollup.rollup({
    input: source,
    plugins: [{
      name: "deployed-components",
      resolveId(id) {
        if (id === source) return id;
        if (Object.hasOwn(localFiles, id)) return path.resolve(__dirname, "..", localFiles[id].source);
        if (id.startsWith("./") && id.endsWith(".js")) return { id, external: true };
        throw new Error("Unknown local dependency: " + id);
      },
      load(id) {
        if (id.endsWith(".vue")) return compile(id, localFiles, id === source ? entry.vue_export : "default");
        if (id.endsWith(".ts")) return linkRuntimeImports(stripTypeScriptTypes(fs.readFileSync(id, "utf8"), { mode: "transform" }), localFiles);
        throw new Error("Unsupported file in component bundle: " + id);
      },
    }],
  });
  try {
    const { output: chunks } = await bundle.generate({ format: "es" });
    if (chunks.length !== 1) throw new Error("Expected one deployed module for " + source);
    fs.writeFileSync(output, chunks[0].code);
  } finally {
    await bundle.close();
  }
}

const [source, output, options] = process.argv.slice(2);
build(source, output, options ? JSON.parse(options) : {}).catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});
