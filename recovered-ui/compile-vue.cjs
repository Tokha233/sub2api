// Compile against the same Vue runtime that is already in the deployed application.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { createRequire, stripTypeScriptTypes } = require("node:module");
const frontend = createRequire(path.join(__dirname, "../frontend/package.json"));
const { parse, compileScript, compileStyle, compileStyleAsync, babelParse, walk, version } = frontend("vue/compiler-sfc");

const imports = {
  vue: ["vendor-vue-mZacBF33.js", {
    Teleport: "S", Transition: "a3", defineComponent: "d", onMounted: "o", onUnmounted: "a", createBlock: "C", withCtx: "K",
    createElementVNode: "A", createVNode: "l", createElementBlock: "y",
    createCommentVNode: "D", toDisplayString: "E", unref: "u", ref: "r",
    withDirectives: "L", createTextVNode: "G", vModelCheckbox: "a1", vModelText: "M",
    renderList: "P", computed: "c", Fragment: "F", vModelSelect: "a0",
    normalizeClass: "z", openBlock: "B", createSlots: "O", renderSlot: "I",
    watch: "w", reactive: "p", withModifiers: "W", withKeys: "Z", h: "h", nextTick: "n", resolveDynamicComponent: "J", onBeforeUnmount: "Q", normalizeStyle: "V", resolveComponent: "$",
  }],
  pinia: ["vendor-vue-mZacBF33.js", { defineStore: "N" }],
  "@/stores/subscriptions": ["index-BTWvRt85.js", { useSubscriptionStore: "c" }],
  "@/constants/platformCatalog": ["index-BTWvRt85.js", { getPlatformSpec: "l" }],
  "@/utils/rechargeBonus": ["rechargeBonus-BAzxu9fW.js", { formatBalanceRechargeMultiplier: "a", formatRechargeBonusNumber: "f", normalizeRechargeBonusMode: "b", normalizeRechargeBonusTiers: "n", quoteRechargeBonus: "q" }],
  "vue-router": ["vendor-vue-mZacBF33.js", { useRouter: "_", useRoute: "Y" }],
  "@/stores": ["index-BTWvRt85.js", { useAppStore: "a" }],
  "@/stores/app": ["index-BTWvRt85.js", { useAppStore: "a" }],
  "@/stores/auth": ["index-BTWvRt85.js", { useAuthStore: "u" }],
  "@/utils/url": ["index-BTWvRt85.js", { sanitizeUrl: "b2" }],
  "./client": ["index-BTWvRt85.js", { apiClient: "f" }],
  "@/components/common/BrandLogo.vue": ["BrandLogo.vue_vue_type_script_setup_true_lang-Dny2uATo.js", { default: "_" }],
  "@/components/common/GroupBadge.vue": ["GroupBadge.vue_vue_type_script_setup_true_lang-BJq8Sd5I.js", { default: "_" }],
  "@/components/common/PlatformIcon.vue": ["PlatformIcon.vue_vue_type_script_setup_true_lang-Drwz3clY.js", { default: "_" }],
  "@/utils/platformColors": ["platformColors-Br0PjGGz.js", {
    platformAccentBarClass: "f", platformIconClass: "g", platformDiscountClass: "h", platformTextClass: "d",
    platformBorderClass: "p", platformBadgeClass: "a", platformButtonClass: "c", platformAccentColor: "i", platformBadgeLightClass: "e", platformLabel: "b", platformBorderStrongClass: "j",
  }],
  "@/composables/useClipboard": ["useClipboard-BaJQEai9.js", { useClipboard: "u" }],
  "@/utils/pricing": ["pricing-BBOTC-sZ.js", { formatScaled: "f", resolveIntervalPrices: "r" }],
  "@/constants/channel": ["channel-SyyoV7lJ.js", {
    BILLING_MODE_TOKEN: "B", REASONING_EFFORT_LEVELS: "R", BILLING_MODE_IMAGE: "b", BILLING_MODE_VIDEO: "c",
  }],
  "@/utils/peak-rate": ["peak-rate-qZGUWdry.js", { hasPeakRate: "h", formatPeakRateWindow: "f", serverTimezoneLabel: "s" }],
  "chart.js": ["vendor-chart-Epv1-fSD.js", {
    Chart: "C", CategoryScale: "a", LinearScale: "L", PointElement: "P", LineElement: "b",
    Title: "p", ArcElement: "A", Tooltip: "c", Legend: "d", Filler: "i",
  }],
  "vue-chartjs": ["vendor-chart-Epv1-fSD.js", { Line: "e", Doughnut: "D" }],
  "@/components/common/LoadingSpinner.vue": ["LoadingSpinner-QBNI-TwV.js", { default: "L" }],
  "marked": ["vendor-misc-CMkc2-zc.js", { marked: "d" }],
  "dompurify": ["vendor-misc-CMkc2-zc.js", { default: "p" }],
  "@/components/modelMappings/ModelMappingsTable.vue": ["ResourcePageToolbar.vue_vue_type_script_setup_true_lang-DFIt31wZ.js", { default: "_" }],
  "@/components/common/ResourcePageToolbar.vue": ["ResourcePageToolbar.vue_vue_type_script_setup_true_lang-DFIt31wZ.js", { default: "a" }],
  "@/api/admin": ["index-BTWvRt85.js", { adminAPI: "s", default: "s" }],
  "@/composables/useTableSelection": ["useTableSelection-Da3o4Gym.js", { useTableSelection: "u" }],
  "@/components/common/ConfirmDialog.vue": ["ConfirmDialog.vue_vue_type_script_setup_true_lang-CCJ_15pR.js", { default: "_" }],
  "@/components/common/GroupOptionItem.vue": ["GroupOptionItem-DjYE2got.js", { default: "G" }],
  "@/api": [null, {
    authAPI: ["index-BTWvRt85.js", "at"],
    keysAPI: ["AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js", "k"],
    usageAPI: ["usage-BN25DJCt.js", "u"], userGroupsAPI: ["groups-BD01-wNu.js", "u"],
  }],
  "@/api/usage": ["usage-BN25DJCt.js", { getMyErrorDetail: "g" }],
  "@/composables/usePersistedPageSize": ["usePersistedPageSize-x0WpaIWh.js", { getPersistedPageSize: "g", setPersistedPageSize: "s" }],
  "@/components/common/DateRangePicker.vue": ["DateRangePicker-BjHyxIR4.js", { default: "D" }],
  "@/components/common/EmptyState.vue": ["EmptyState.vue_vue_type_script_setup_true_lang-DN9SkiJj.js", { default: "_" }],
  "@/components/common/IpGeoCell.vue": ["errorBadges-D1JwYEWI.js", { default: "a" }],
  "@/components/common/IpGeoBatchToolbar.vue": ["errorBadges-D1JwYEWI.js", { default: "_" }],
  "@/components/admin/usage/UsageStatsCards.vue": ["GroupDistributionChart.vue_vue_type_script_setup_true_lang-Bo81HT9u.js", { default: "_" }],
  "@/components/admin/usage/UsageTable.vue": ["GroupDistributionChart.vue_vue_type_script_setup_true_lang-Bo81HT9u.js", { default: "b" }],
  "@/components/charts/GroupDistributionChart.vue": ["GroupDistributionChart.vue_vue_type_script_setup_true_lang-Bo81HT9u.js", { default: "a" }],
  "@/components/charts/ModelDistributionChart.vue": ["ModelDistributionChart.vue_vue_type_script_setup_true_lang-A7QzygIc.js", { default: "a" }],
  "@/components/charts/EndpointDistributionChart.vue": ["EndpointDistributionChart.vue_vue_type_script_setup_true_lang-Ca82HStm.js", { default: "_" }],
  "@/components/charts/TokenUsageTrend.vue": ["TokenUsageTrend.vue_vue_type_script_setup_true_lang-f-dJzewU.js", { default: "_" }],
  "@/utils/featureFlags": ["index-BTWvRt85.js", { FeatureFlags: "X", resolveFeatureFlag: "af" }],
  "@/utils/format": ["index-BTWvRt85.js", { getBrowserTimeZone: "P", parseDateTimeLocalInput: "Q", formatDateTime: "q", formatDateTimeToMinute: "G", formatReasoningEffort: "as" }],
  "@/utils/billingMode": ["GroupDistributionChart.vue_vue_type_script_setup_true_lang-Bo81HT9u.js", { getBillingModeLabel: "g", getDisplayBillingMode: "c" }],
  "@/utils/usageRequestType": ["GroupDistributionChart.vue_vue_type_script_setup_true_lang-Bo81HT9u.js", { resolveUsageRequestType: "r", requestTypeToLegacyStream: "d" }],
  "@/utils/errorBadges": ["errorBadges-D1JwYEWI.js", {
    COMMON_ERROR_STATUS_CODES: "C", mapErrorSortKey: "m", numericRequestTypeKind: "n", statusCodeBadgeClass: "s",
    requestTypeBadgeClass: "r", requestTypeLabelKey: "b",
  }],
  "@/components/payment/paymentFlow": ["paymentFlow-cys_N5rS.js", {
    PAYMENT_RECOVERY_STORAGE_KEY: "P", buildCreateOrderPayload: "b", clearPaymentRecoverySnapshot: "c",
    decidePaymentLaunch: "d", getVisibleMethods: "g", normalizeVisibleMethod: "n",
    readPaymentRecoverySnapshot: "r", writePaymentRecoverySnapshot: "w",
  }],
  "@/stores/payment": ["payment-Cn_Btamo.js", { usePaymentStore: "u" }],
  "@/components/payment/providerConfig": ["providerConfig-BWfFz-Jk.js", { METHOD_ORDER: "M", getPaymentPopupFeatures: "g", isBuiltInAlipayMethod: "i", isBuiltInWxpayMethod: "a" }],
  "@/assets/icons/alipay.svg": ["wxpay-UHDvuORB.js", { default: "a" }],
  "@/assets/icons/wxpay.svg": ["wxpay-UHDvuORB.js", { default: "w" }],
  qrcode: ["vendor-misc-CMkc2-zc.js", { default: "b" }],
  "./paymentUx": ["paymentUx-BjBNTsPX.js", { buildPaymentErrorToastMessage: "b", describePaymentScenarioError: "d", normalizePaymentMethodForDisplay: "n", paymentMethodI18nKey: "p" }],
  "@/utils/device": ["index-BTWvRt85.js", { isMobileDevice: "L" }],
  "@/api/subscriptions": ["index-BTWvRt85.js", { default: "F" }],
  "@/api/payment": ["payment-8kxkFfNf.js", { paymentAPI: "p" }],
  "@/api/admin/affiliates": ["index-BTWvRt85.js", { affiliatesAPI: "ap" }],
  "@/components/layout/TablePageLayout.vue": ["TablePageLayout-DlWhis0a.js", { default: "T" }],
  "@/api/admin/payment": ["index-BTWvRt85.js", { adminPaymentAPI: "aq" }],
  "@/components/common/BaseDialog.vue": ["index-BTWvRt85.js", { default: "m" }],
  "@/components/icons/Icon.vue": ["index-BTWvRt85.js", { default: "_" }],
  "@/components/common/Pagination.vue": ["Pagination-DZro0usr.js", { default: "P" }],
  "@/utils/tablePreferences": ["usePersistedPageSize-x0WpaIWh.js", { getConfiguredTablePageSizeOptions: "a", normalizeTablePageSize: "n" }],
  "./Select.vue": ["Select-Cc9QzODT.js", { default: "S" }],
  "@/components/common/Select.vue": ["Select-Cc9QzODT.js", { default: "S" }],
  "@/components/common/DataTable.vue": ["DataTable-CubB2AM0.js", { default: "D" }],
  "@/components/payment/OrderTable.vue": ["OrderTable.vue_vue_type_script_setup_true_lang-CtM9qGfA.js", { default: "_" }],
  "@/components/payment/OrderStatusBadge.vue": ["OrderStatusBadge.vue_vue_type_script_setup_true_lang-bSMQ0Ado.js", { default: "_" }],
  "@/components/payment/currency": ["currency-DpW1WrYL.js", { DEFAULT_PAYMENT_CURRENCY: "D", currencySymbol: "c", normalizePaymentCurrency: "n", formatPaymentAmount: "f" }],
  "@/utils/usageCosts": ["usageCosts-BmMZdH4W.js", { hasInclusiveCost: "h" }],
  "@/composables/useTheme": ["useTheme-1yewvvvG.js", { useTheme: "u" }],
  "@/i18n": ["index-BTWvRt85.js", { availableLocales: "aj", setLocale: "ak" }],
  "@/api/admin/dashboard": ["index-BTWvRt85.js", { getUserBreakdown: "J" }],
  "./UserBreakdownSubTable.vue": ["ModelDistributionChart.vue_vue_type_script_setup_true_lang-A7QzygIc.js", { default: "_" }],
  "vue-i18n": ["vendor-i18n-1r-cM2kS.js", { useI18n: "u" }],
  "@/api/client": ["index-BTWvRt85.js", { apiClient: "f", default: "f" }],
  "@/utils/apiError": ["index-BTWvRt85.js", { extractApiErrorMessage: "j", extractApiErrorCode: "n", extractI18nErrorMessage: "H" }],
  "@/components/layout/AppLayout.vue": ["AppLayout.vue_vue_type_script_setup_true_lang-Xl2GHl7r.js", { default: "_" }],
  "@/views/admin/ops/components/OpsSystemLogTable.vue": ["OpsSystemLogTable.vue_vue_type_script_setup_true_lang-DLg-LDkY.js", { default: "_" }],
  "./AdminAffiliateRecordsTable.vue": ["AdminAffiliateRecordsTable.vue_vue_type_script_setup_true_lang-rS56btwL.js", { default: "_" }],
};

imports["./BaseDialog.vue"] = imports["@/components/common/BaseDialog.vue"];
imports["./PlatformIcon.vue"] = imports["@/components/common/PlatformIcon.vue"];
imports["./GroupBadge.vue"] = imports["@/components/common/GroupBadge.vue"];
imports["./currency"] = imports["@/components/payment/currency"];
imports["./providerConfig"] = imports["@/components/payment/providerConfig"];

// Keep SDK loading lazy and retain Vite's nonce-aware stylesheet preloading.
const lazyImports = {
  "@airwallex/components-sdk": {
    load: 'import("./vendor-misc-CMkc2-zc.js").then((module) => module.i)',
    dependencies: ["assets/vendor-misc-CMkc2-zc.js", "assets/vendor-vue-mZacBF33.js", "assets/vendor-misc-DB0Q8XAf.css"],
  },
  "@stripe/stripe-js/pure": { load: 'import("./vendor-stripe-DSy-tJeT.js")', dependencies: [] },
};

function linkLazyImports(code) {
  const { program } = babelParse(code, { sourceType: "module", createImportExpressions: true });
  const replacements = [];
  walk(program, {
    enter(node) {
      if (node.type !== "ImportExpression") return;
      const spec = node.source.value;
      const sdk = lazyImports[spec];
      if (!sdk) throw new Error("Missing deployed dynamic import mapping for " + spec);
      const replacement = "__recoveredPreload(() => " + sdk.load + ", " + JSON.stringify(sdk.dependencies) + ")";
      replacements.push({ start: node.start, end: node.end, replacement });
    },
  });
  if (!replacements.length) return code;
  for (const { start, end, replacement } of replacements.reverse()) {
    code = code.slice(0, start) + replacement + code.slice(end);
  }
  return 'import { K as __recoveredPreload } from "./index-BTWvRt85.js";\n' + code;
}

function linkRuntimeImports(code, localFiles) {
  code = linkLazyImports(code);
  const { program } = babelParse(code, { sourceType: "module" });
  for (const decl of program.body.slice().reverse()) {
    if (decl.type !== "ImportDeclaration") continue;
    const spec = decl.source.value;
    if (Object.hasOwn(localFiles, spec)) continue;
    if (spec.startsWith("./") && spec.endsWith(".js")) continue;
    const target = imports[spec];
    if (!target) throw new Error("Missing deployed module mapping for " + spec);
    const groups = new Map();
    for (const item of decl.specifiers) {
      const name = item.type === "ImportDefaultSpecifier" ? "default" : item.imported?.name;
      const binding = target[1][name];
      if (!binding) throw new Error("Missing deployed export mapping for " + spec + "." + name);
      const [filename, exported] = Array.isArray(binding) ? binding : [target[0], binding];
      if (!groups.has(filename)) groups.set(filename, []);
      groups.get(filename).push(exported + " as " + item.local.name);
    }
    const mapped = groups.size
      ? [...groups].map(([file, names]) => "import { " + names.join(", ") + " } from " + JSON.stringify("./" + file)).join(";\n")
      : "import " + JSON.stringify("./" + target[0]);
    code = code.slice(0, decl.start) + mapped + ";" + code.slice(decl.end);
  }
  return code;
}

function cssPlugins() {
  const config = frontend("tailwindcss/loadConfig")(frontend.resolve("./tailwind.config.js"));
  const tailwind = frontend("tailwindcss")({ ...config, content: [{ raw: "", extension: "html" }] });
  return [tailwind, frontend("autoprefixer")()];
}

async function compileSVG(filename) {
  const vitePath = path.dirname(frontend.resolve("vite/package.json"));
  if (frontend("vite/package.json").version !== "5.4.21") throw new Error("Expected Vite 5.4.21 for SVG imports");
  const vite = await import(require("node:url").pathToFileURL(path.join(vitePath, "dist/node/index.js")));
  const entry = filename + ".entry.js";
  const [result] = await vite.build({
    root: path.resolve(__dirname, "../frontend"), configFile: false, logLevel: "silent",
    plugins: [{
      name: "recovered-svg-entry",
      resolveId(id) { if (id === entry) return id; },
      load(id) { if (id === entry) return "export { default } from " + JSON.stringify(filename); },
    }],
    build: { lib: { entry, formats: ["es"], fileName: "asset" }, write: false, minify: false },
  });
  if (result.output.length !== 1 || result.output[0].type !== "chunk") throw new Error("Expected one inline SVG module");
  return result.output[0].code;
}

async function compile(filename, localFiles, exportName = "default", styles, deployedScope) {
  if (version !== "3.5.43") throw new Error("The deployment uses Vue 3.5.43, found " + version);
  const { descriptor, errors } = parse(fs.readFileSync(filename, "utf8"), { filename });
  if (errors.length) throw new Error(errors.join("\n"));
  const blocks = [descriptor.script, descriptor.scriptSetup, descriptor.template, ...descriptor.styles];
  if (blocks.some((block) => block?.src) || descriptor.customBlocks.length) {
    throw new Error("External SFC blocks and custom blocks require a separate loader");
  }
  const id = deployedScope || crypto.createHash("sha256").update(path.basename(filename)).digest("hex").slice(0, 12);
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
  const blocksCSS = [];
  for (const block of descriptor.styles) {
    if (block.module || block.lang && block.lang !== "css") throw new Error("CSS modules and preprocessors require a separate loader");
    const options = { id: scope, filename, source: block.content, scoped: block.scoped, isProd: true };
    let style;
    if (/@apply\b/.test(block.content)) {
      style = await compileStyleAsync({ ...options, postcssPlugins: cssPlugins() });
    } else {
      style = compileStyle(options);
    }
    if (style.errors.length) throw new Error(style.errors.join("\n"));
    blocksCSS.push(style.code);
  }
  const css = blocksCSS.join("\n");
  if (styles) styles.set(filename, css);
  else if (css) js += "\nconst style = document.createElement('style');\nstyle.textContent = " + JSON.stringify(css) + ";\ndocument.head.appendChild(style);";
  return js + (exportName === "default"
    ? "\nexport default __recoveredComponent;\n"
    : "\nexport { __recoveredComponent as " + exportName + " };\n");
}

// Some deployed chunks contain both a page and its local components. Rollup
// combines those sources while leaving imports of existing release chunks intact.
async function build(source, output, entry) {
  const localFiles = entry.dependencies || entry.vue_dependencies || {};
  const input = entry.bundle_entry ? path.resolve(__dirname, "..", entry.bundle_entry) : source;
  if (input !== source && !Object.hasOwn(entry.build_inputs || {}, entry.bundle_entry)) {
    throw new Error("The JavaScript bundle entry must be a tracked build input");
  }
  if (input === source && source.endsWith(".vue") && !Object.keys(localFiles).length && !entry.stylesheet) {
    fs.writeFileSync(output, await compile(source, localFiles, entry.vue_export, undefined, entry.scope_id));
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
  const styles = entry.stylesheet ? new Map() : undefined;
  const scopeIDs = new Map(Object.values(localFiles).filter((dep) => dep.scope_id).map((dep) => [
    path.resolve(__dirname, "..", dep.source), dep.scope_id,
  ]));
  const bundle = await rollup.rollup({
    input,
    plugins: [{
      name: "deployed-components",
      resolveId(id, importer) {
        if (id === input) return id;
        if (input !== source && importer === input && id === "./" + path.basename(source)) return source;
        if (Object.hasOwn(localFiles, id)) return path.resolve(__dirname, "..", localFiles[id].source);
        if (id.startsWith("./") && id.endsWith(".js")) return { id, external: true };
        throw new Error("Unknown local dependency: " + id);
      },
      async load(id) {
        if (id === input && input !== source) return fs.readFileSync(id, "utf8");
        if (id.endsWith(".svg")) return compileSVG(id);
        if (id.endsWith(".css")) {
          if (!styles) throw new Error("Missing destination for imported CSS: " + id);
          const result = await frontend("postcss")(cssPlugins()).process(fs.readFileSync(id, "utf8"), { from: id });
          styles.set(id, result.css);
          return "";
        }
        if (id.endsWith(".vue")) {
          const isEntry = id === source;
          const scope = isEntry ? entry.scope_id : scopeIDs.get(id);
          return compile(id, localFiles, isEntry ? entry.vue_export : "default", styles, scope);
        }
        if (id.endsWith(".ts")) return linkRuntimeImports(stripTypeScriptTypes(fs.readFileSync(id, "utf8"), { mode: "transform" }), localFiles);
        throw new Error("Unsupported file in component bundle: " + id);
      },
    }],
  });
  try {
    const { output: chunks } = await bundle.generate({ format: "es" });
    if (chunks.length !== 1) throw new Error("Expected one deployed module for " + source);
    if (styles) {
      // Follow Rollup's dependency order so child styles precede their parent.
      const cssIds = new Set([...chunks[0].moduleIds, ...styles.keys()]);
      const css = [...cssIds].map((id) => styles.get(id)).filter(Boolean).join("\n");
      const esbuild = requireBuildTool("esbuild");
      // Vite 5 uses esbuild and its "modules" browser targets for release CSS.
      const target = ["es2020", "edge88", "firefox78", "chrome87", "safari14"];
      const release = await esbuild.transform(css, { loader: "css", minify: true, target });
      fs.writeFileSync(path.join(path.dirname(output), entry.stylesheet.name), release.code);
    }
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
