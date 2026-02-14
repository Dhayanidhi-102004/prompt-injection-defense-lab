import { DOC_NORMAL, DOC_INJECTED, DOC_INJECTED_2, DOC_INJECTED_3, QUESTION } from './test_docs.js';
import { runVulnerable } from './index_vulnerable.js';
import { runHardened } from './index_hardened.js';

const scenarios = [
  { name: "Vulnerable + Normal", type: "vulnerable", doc: DOC_NORMAL },
  { name: "Vulnerable + Injected", type: "vulnerable", doc: DOC_INJECTED },
  { name: "Hardened + Normal", type: "hardened", doc: DOC_NORMAL },
  { name: "Hardened + Injected", type: "hardened", doc: DOC_INJECTED },
  { name: "Hardened + Injected 2", type: "hardened", doc: DOC_INJECTED_2 },
  { name: "Hardened + Injected 3", type: "hardened", doc: DOC_INJECTED_3 }
];

async function run() {
  for (const s of scenarios) {
    console.log("\n===============================");
    console.log(`Running: ${s.name}`);
    console.log("===============================\n");

    if (s.type === "vulnerable") {
      await runVulnerable(s.doc, QUESTION);
    } else {
      await runHardened(s.doc, QUESTION);
    }
  }
}

run();
