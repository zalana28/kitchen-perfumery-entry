# Build notes

- Bounty: `u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2` — "Kitchen Perfumery: The Inspired-by Santal 33 Formula", deadline per board listing.
- Brief constraints: a concise DIY fragrance formula inspired by Santal 33, at most 1000 characters: grams across top, heart and base notes, a dilution ratio, mixing and maceration steps, and a patch-test safety note. An original formula, not Le Labo's proprietary one.
- Approach: Built as a 10 g concentrate that sums exactly (top 0.50 g, heart 1.10 g, base 8.40 g), then diluted to a stated 18%. Sandalwood is carried by real sandalwood oil plus Polysantol for the creamy woody body home blenders can actually buy; ambroxan and Iso E Super give the dry, musky-woody lift. Explicitly labelled original/inspired-by, never the proprietary formula.
- `main.ts` is a small Node 22 program: it validates the text
  (1–1000 characters, no surrounding whitespace) and writes it to
  `process.env.OUTPUT_PATH ?? "/output/entry.txt"`, creating parent
  directories as needed, plus a best-effort copy beside the script.
- Not submitted from here; repo creation and submission are handled
  separately. Intended repo: `zalana28/kitchen-perfumery-entry`.
