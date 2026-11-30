// Donut Duel: Greek Yogurt Whey Donuts — baked, 1 kg high-protein flour.
// Writes the complete recipe to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `GREEK YOGURT WHEY DONUTS — BAKED (1 kg high-protein flour, 24 donuts)

DOUGH: 1 kg high-protein flour, 14 g instant yeast, 120 g sugar, 120 g vanilla whey, 12 g salt, 4 eggs (200 g), 500 g plain Greek yogurt, 200 ml warm milk (40 C), 80 g melted butter.

1. Mix flour, yeast, sugar, whey and salt. Whisk eggs, yogurt, milk and butter; combine. Knead 10 min until smooth and elastic.
2. First proof: cover, 60 min at 28 C, until doubled.
3. Roll 1.5 cm thick, cut 9 cm rings, rest 30 min until puffy.
4. Bake 12-14 min at 180 C until golden. Or fry 90 sec per side at 175 C.
5. Cool 10 min; glaze.

TOPPINGS: (1) Vanilla protein glaze: 100 g icing sugar + 30 g whey + 2 tbsp milk. (2) Cinnamon sugar: 80 g sugar + 2 tsp cinnamon; toss warm donuts.

PER DONUT: 234 kcal | 13 g protein | 36 g carbs | 5 g fat.

TIPS: (1) Oil at 175 C: cooler soaks in, hotter burns. (2) Do not over-proof; poke test: dough springs back slowly. (3) Rest dough 10 min before rolling so strong flour relaxes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
