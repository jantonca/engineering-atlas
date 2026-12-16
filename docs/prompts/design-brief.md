# Design brief: sections

The art director writes one brief per guide and saves it as `design-brief.md` in the run folder. The brief fixes what the reader must learn and see. It leaves the drawing and the motion to the builder. Guides 08 (a museum after hours) and 09 (a hotel at night) were built from briefs with these sections.

Open with two short paragraphs: who does what, and the rule that a fact check overrides the brief. If a beat would teach something wrong, the builder changes only that part and says why. `AGENTS.md` and `lesson-pattern.md` win over the brief.

## The world

- A new world that no other guide uses. List the worlds already used, and the objects not to reuse.
- One sentence on the product the reader follows, for example a booking page or a guest app.
- A table of **idea → object**. Each object must map cleanly to one idea, and the mapping must survive the whole guide.

## The case

The fixed numbers, names and values used everywhere: counts, IDs, durations, field lists and the people involved. Check that the numbers agree with each other, and that any example data cannot be real (`example.com` addresses, documentation IP ranges, numbers reserved for fiction). Mark every name as fictional and check that package or product names do not exist.

## Hero

The title (a takeaway with an italic second half), the lede, the drawing and its composition, and a short play sequence that raises the guide's questions without answering them. Add the idle life and say that it stops under reduced motion.

## Decisions

Five decisions, each with:

- its anchor, and a note when other guides link to it
- the prediction: the question and three answers, each with its reason. Never mark wrong an answer that can happen. Give a constraint when an answer is reasonable in some cases (for example a time limit or a large tree).
- the scene: its focal object, then five beats. Each beat states what moves, what the reader should see and whether it shows ✓, ✕ or ⚠.
- the notes: only what the scene cannot show, with the links to other guides
- the `Say` line

Decision 1 also opens with `Reveal` and `Figures`.

## Game

What the reader does, the two builds, what each action records in the found list, what must never happen (for example, the reader's input must never run), and the keyboard rules.

## Art direction

Craft, materials, light in both themes, the palette by role (never colour alone), type, specific motion for each object, the thread that connects sections, and "no stretching".

## Mobile compositions

One portrait composition per scene, as a new arrangement rather than a smaller one. The minimums: 12 px text, 12 px padding inside labels, 32 px travelling objects, drawings at least 45 % of the viewport height, and no empty half.

## Facts and tools to verify

The claims you checked, with their date and source, and the ones you could not confirm, marked as such. List the teaching claims that must stay exact. Tool **Use** labels are only `Standard`, `Growing` or `New`, with the evidence stated.

## Performance, limits and files

The frame budget (p95 ≤ 20 ms at 4× CPU throttling), the SVG budget, the page limits (35 screens at 1512×749, about 1,100 words), the anchors to keep, and the old files to remove in phase 4.

## Report additions

One line per brief part: done, changed (with the reason) or not done. Ask the builder to look at the page at both sizes and quote what it sees before it marks a part done.
