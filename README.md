# Kitchen Perfumery: The Inspired-by Santal 33 Formula — Entry

[![make.fun entry](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2?utm_source=github&utm_medium=readme&utm_campaign=kitchen-perfumery-entry)
[![make.fun rank](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2/zalana28/kitchen-perfumery-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2?utm_source=github&utm_medium=readme&utm_campaign=kitchen-perfumery-entry)
[![make.fun reward](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2/zalana28/kitchen-perfumery-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2?utm_source=github&utm_medium=readme&utm_campaign=kitchen-perfumery-entry)

Entry for the make.fun bounty "Kitchen Perfumery: The Inspired-by Santal 33 Formula": a concise DIY fragrance formula inspired by Santal 33, at most 1000 characters: grams across top, heart and base notes, a dilution ratio, mixing and maceration steps, and a patch-test safety note. An original formula, not Le Labo's proprietary one.

## The text

> Kitchen Santal (original, inspired by Santal 33 — not Le Labo's formula)
> 10 g concentrate:
> Top: cardamom oil 0.30 g, bergamot FCF 0.20 g
> Heart: iris butter 0.60 g, violet leaf absolute 0.15 g, papyrus (cyperus) oil 0.35 g
> Base: sandalwood oil 2.20 g, Polysantol 1.80 g, Iso E Super 2.00 g, ambroxan 0.90 g, Atlas cedarwood 0.90 g, leather accord (Suederal) 0.60 g
> Dilution: 1.8 g concentrate + 8.2 g perfumer's alcohol (96% ethanol) = 10 g at 18% (eau de parfum strength).
> Mix base, then heart, then top in a glass vial; rest the concentrate 48 hours, add the alcohol, cap and shake. Macerate 3-4 weeks in a dark cupboard, shaking daily for the first week; chill and paper-filter if it clouds.
> Patch test: dab a drop inside the elbow, wait 24 hours, and do not wear it if redness or itching appears. Keep off broken skin, check each material's supplier IFRA limit before scaling up; flammable until dry.

903 characters.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

This writes the text to `/output/entry.txt` by default (and best-effort
beside the script). Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

`main.ts` validates the entry before writing: 1–1000 characters,
no surrounding whitespace.

## License

MIT — see [LICENSE](LICENSE).
