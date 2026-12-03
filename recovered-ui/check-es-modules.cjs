// Link the production modules to catch missing imports and renamed exports without executing application code.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { fileURLToPath, pathToFileURL } = require("node:url");

async function main() {
  const directory = fs.realpathSync(process.argv[2]);
  const root = pathToFileURL(directory + path.sep).href;
  const context = vm.createContext({});
  const modules = new Map();
  for (const name of fs.readdirSync(directory).filter((item) => item.endsWith(".js"))) {
    const url = new URL(name, root).href;
    const code = fs.readFileSync(fileURLToPath(url), "utf8");
    modules.set(url, new vm.SourceTextModule(code, { context, identifier: url }));
  }
  function resolve(specifier, parent) {
    const url = new URL(specifier, parent.identifier);
    const target = modules.get(url.href);
    if (!target) throw new Error(`Missing import ${specifier} in ${path.basename(parent.identifier)}`);
    return target;
  }
  for (const mod of modules.values()) {
    if (mod.status === "unlinked") await mod.link(resolve);
  }
  process.stdout.write(JSON.stringify({ linked: modules.size }) + "\n");
}
main().catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});

