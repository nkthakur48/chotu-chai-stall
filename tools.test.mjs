// Node self-check: node tools.test.mjs
import { cricket, weather, calc } from "./tools.js";
for (const [name, fn] of [["cricket()", () => cricket()], ["cricket('India')", () => cricket("India")], ["cricket('Zzzz')", () => cricket("Zzzz")], ["weather('Mumbai')", () => weather("Mumbai")], ["weather('Nowhereville')", () => weather("Nowhereville")], ["calc(3*15+2*20)", () => calc("3*15+2*20")], ["calc(evil)", () => calc("process.exit()")]]) {
  const t = Date.now(); const out = await fn();
  console.log(`\n${name} (${Date.now() - t}ms)\n${out}`);
}
