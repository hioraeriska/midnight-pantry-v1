import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "1:12 A.M. MISO BUTTER BEANS ON TOAST (1 serving, 9 min)",
  "Need: 240g drained white beans (save 60ml tin liquid), 15g butter, 18g white miso, 5g garlic, 1g chilli flakes, 5ml vinegar, 1 egg, 70g bread, pepper. Beans:butter:miso = 16:1:1.2; no added salt.",
  "1. Egg in boiling water 6 min 30 sec; cold water 60 sec. Toast bread deep gold.",
  "2. Butter medium-low; garlic + chilli 30 sec, never brown. Beans + 45ml tin liquid, simmer 3 min, mashing 60g beans in-pan.",
  "3. Off heat: loosen miso in 15ml hot liquid, fold in vinegar + pepper, below 80C so miso stays savoury.",
  "4. Beans on toast, halved jammy egg on top; yolk is the second sauce.",
  "Rescue: salty, tin liquid 15ml at a time; split, whisk 10ml cold water off heat; soggy, drain beans 60 sec first.",
  "Pro tip: mashing 1/4 of the beans gives body without cream. No miso: 10ml soy + 3g sugar + 10g extra butter. No egg: 20g toasted crumbs.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
