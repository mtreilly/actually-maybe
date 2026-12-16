# Who Keeps the Drone Up? — review and source notes for Actually Maybe

Reviewed 26 September 2026 at commit `0d2745ab2e7a61f4baeb60492797ab10a27437ee`.

This is research material for a post, not a finished post. It distinguishes implementation, documented intentions, historical review evidence, and interpretation. Paths below are relative to the animations repository unless otherwise stated.

## Main assessment

The project is an attempt to make a difficult conceptual progression inhabitable. A reader starts with the familiar experience of an uncooperative shower and ends up reasoning about Laplace transforms, poles, PID controllers, delay, and practical limits. Animation connects physical behaviour to graphs, symbols, and language. Its strongest contribution is the continuity between those representations and between successive chapters.

The question that holds the course together is simple: how does a machine keep itself where it is supposed to be? Each mathematical tool arrives because an earlier way of understanding the problem stops being sufficient. This gives the abstractions a reason to exist.

The strongest blog angle is: **what happens when a conceptual ladder becomes something the reader can manipulate?** The AI development process belongs inside that story: it enabled substantial implementation and iteration, while the quality goals specified what had to remain true.

## What has been built

There are twelve implemented chapters, numbered 0–11, a growing concept map, three recurring learner characters, prediction gates, explanatory quizzes, reusable visualisations, and ten language editions. The application uses Vite and TypeScript without a UI framework. KaTeX renders mathematical notation; Rough.js supports the drawn visual language; simulations and mathematical calculations have their own modules.

| Chapter | Subject | Why it enters the story |
| --- | --- | --- |
| 0 | The shower problem | Feel delayed feedback before naming it. |
| 1 | Open and closed loops | A preplanned thrust schedule cannot correct a disturbance. |
| 2 | Proportional control | Pushing harder reduces droop but brings overshoot and oscillation. |
| 3 | Derivatives, accumulation, time constants | Give movement and change a language. |
| 4 | Exponentials | Construct growth and discover the curve that reproduces its shape under differentiation. |
| 5 | Complex numbers and spinning | Explain oscillation through rotation and real projections. |
| 6 | Second-order response | Connect the drone to a spring and damper; explore speed versus damping. |
| 7 | Laplace transforms | Turn change rules into algebra, with the transform introduced as a probe. |
| 8 | Transfer functions, poles, zeros | Read system behaviour from a map and confront thrust limits. |
| 9 | PID | Accumulated error removes droop; derivative action adds damping but introduces other costs. |
| 10 | Delay and frequency response | Return to the shower with enough tools to explain its behaviour. |
| 11 | A practical drone mission | Combine limits, motor lag, noise, disturbances, and competing goals. |

Evidence: `src/chapters/registry.ts`, English chapter locale files, `docs/course-plan.md`.

## Inspirations and what each contributes

### “Who Is Fourier?”: the shape and voice of learning

The project guide explicitly names *Who Is Fourier?* by the Transnational College of LEX as a quality bar. The borrowing is described as spiritual rather than textual or visual: warmth, a learner's voice, one driving question, and tools developed when the story needs them. The characters and drawings here are original.

Mika, Theo, and June are fellow learners rather than an expert delivering answers. Their recurring tendencies create different routes into understanding: curiosity, scepticism, and building. They make mistakes that the course can actually test. This gives confusion a legitimate place in the story.

Distinguish two Fourier connections in the post: the book inspires the teaching approach, while Chapter 5 contains a short mathematical detour assembling a waveform from spinners. The course itself is primarily about feedback and control.

Local source: `AGENTS.md`, `docs/course-plan.md`, `src/story/characters.ts`.

Bibliographic reference: [Who Is Fourier? — Open Library](https://openlibrary.org/books/OL8526128M/Who_is_Fourier). The book itself was not supplied or read in this review; avoid presenting this report as a close comparison with its contents.

### Bret Victor: prose as an interface to a model

This connection is explicit in `src/story/play.ts`, which describes playable sentences as Bret Victor's reactive documents. A number inside a sentence is an input: dragging it or using keyboard commands changes the calculation around it. Chapter models define the arithmetic; locale files define the wording. Events can also connect that sentence to its widget.

For example, Chapter 4 lets the reader change the number of growth steps and see the percentage per step and final multiplier change. The definition of exponential growth becomes a small experiment inside the explanation.

Victor's [Explorable Explanations](https://worrydream.com/ExplorableExplanations/) presents reactive documents as authored explanations whose assumptions and consequences readers can explore. The implementation here applies that idea directly. A useful interpretation for the post: the reader can ask “what if?” without leaving the sentence that raised the question.

Local source: `src/story/play.ts`, `src/chapters/ch04/plays.ts`, later chapter `plays.ts` files, `src/story/follow-play.test.ts`.

### Visual intuition and physical exploration

The guide also explicitly cites 3Blue1Brown for concrete → picture → symbol, and Bartosz Ciechanowski for physically grounded, explorable explanations with linked representations.

The course gives these commitments concrete form: a rotating arrow casts a real-valued oscillating shadow; an accumulated area reconstructs movement; a pole position changes the response; a delayed temperature curve explains the shower. The visualisation supplies an intermediate representation between the physical event and the equation.

Ciechanowski's [Mechanical Watch](https://ciechanow.ski/mechanical-watch/) is a useful external reference for explaining this kind of stepwise exploration. It exposes individual mechanisms through manipulable diagrams and builds them into an understandable whole. The project guide establishes the influence; resemblance alone would not establish it.

“Pixar-level attention to detail” is another stated quality aspiration. Use it as an aspiration, not a claim that the course achieves a comparable production standard.

### Simone Weil: the quality of attention applied to software

`docs/quality-goals/software-quality-goal.md` explicitly draws on Simone Weil's attention, gravity, grace, necessity, rootedness, limits, and contradiction. This is the project's adaptation of philosophical ideas into a software-review method; it is not evidence that Weil proposed these engineering practices.

| Idea in the prompt | Software meaning |
| --- | --- |
| Attention | Observe the actual domain and behaviour before judging the structure. |
| Gravity | Convenient shared concepts accumulate responsibilities and dependencies. |
| Grace | A small structural change can remove several sources of complexity at once. |
| Necessity | Preserve complexity that belongs to the problem itself. |
| Rootedness | Keep code near the feature or domain that gives it meaning. |
| Limits and contradiction | Recognise tradeoffs and resist a single universal measure of quality. |

The prompt rejects numerical architecture scores, mechanical file-size rules, and abstraction for its own sake. It asks whether a change makes likely future work easier.

The chapter-local organisation is compatible with rootedness; shared simulation, plotting, controls, and page geometry represent stable concepts used across chapters. That is my reading of the implementation, not proof that every boundary was deliberately derived from Weil.

There is a thematic connection to the course: “more” is repeatedly shown to be insufficient advice. More gain, more damping, or a faster response can bring another cost. Similarly, the quality goals resist assuming that more tests, more reuse, or more optimisation automatically mean better software.

## How the animations carry meaning

### Several views of the same event

A drone's height, its height trace, the error from the target, and the control effort are parts of one explanation. The shared colour language makes those roles recognisable across graphs and equations: green target, blue output, red error, orange effort, purple disturbance. Poles and zeros have distinct symbols.

This consistency reduces the effort of translating between representations. It also creates a demanding correctness requirement: a convincing picture must not tell a different story from the numbers.

### Prediction, comparison, and consequences

Prediction gates ask readers to commit to an expectation before the reveal. Previous runs can remain as faint ghost traces, making a changed parameter's consequences comparable. Play/pause/reset/step/speed controls let readers examine time rather than merely watch it pass.

These are learning mechanisms. Their effectiveness still needs learner testing; their presence does not establish improved learning outcomes.

### The page becomes part of the simulated world

The most distinctive animation idea is page-aware physics. A drone can escape its picture, contact surrounding page content, and fall. The rules insist on one object rather than a substitute drawing, shared geometry, swept collision detection, and a contact that affects the simulation. A stalled drone must remain crashed until a genuine reset; an analytic curve must not resurrect it.

The purpose is causal: an open-loop plan cannot notice the ceiling either. A theatrical moment reinforces the chapter's failure mode. The exact reach of the drone depends on page layout, so the implementation also has to keep mobile layouts and status messages honest.

This is a deliberately playful extension of a simplified model, not a claim of realistic aircraft collision physics. Reduced motion disables the page escape while preserving numerical readouts.

Evidence: `docs/page-physics.md`, `src/ui/page-physics.ts`, `src/ui/drone-view.ts`, simulation and chapter page-contact tests.

### Small motion and visual craft

The character CSS includes shared breathing and blinking; the guide specifies short, purposeful UI transitions and immediate keyboard-driven changes. Plotting code deals with label placement, autoscaling, off-scale indicators, theme changes, small screens, and redrawing text after fonts load. Those details matter because a label collision or clipped curve can make the explanation harder to understand.

Saved screenshots inspected during this review show the notebook visual language in a desktop phase-delay widget and a narrow dark-theme shower controller. They support a limited visual assessment, not a fresh whole-course visual audit.

## Accessibility and internationalisation

Accessibility is treated as part of interaction design. The stated target is WCAG 2.2 AA, with keyboard operation, screen-reader information, reduced motion, higher contrast, and forced colours.

Implementation evidence includes native range inputs, keyboard-operated playable numbers and s-plane points, plain-text accessible names for mathematical labels, prediction and quiz feedback announcements, plot descriptions, and delayed sentence announcements after scrubbing. The latter waits 650 ms rather than reading every intermediate numerical change.

Motion preferences change behaviour: simulations avoid automatic start under reduced motion, decorative motion is guarded, and page-flight effects are disabled. Reduced motion does not prohibit the reader from deliberately running a simulation.

The axe script covers fourteen routes: home, map, and twelve chapters. Quick mode checks English/light; default mode checks all languages/light plus English/dark; full mode checks ten languages × two themes, or 280 route/theme/language combinations. `?reveal` exposes gated material for inspection.

The goal prompt makes a crucial distinction: the desired result is practical usability, not simply zero warnings. The guide requires zero axe violations as a baseline and manual interaction checks as well. Those positions complement one another.

Ten locale editions exist. The validator protects structure, equations, placeholders, playable tokens, colour markers, and quiz control fields. Layout and rendering account for Arabic directionality and script-specific fonts. The glossary records terminology guidance and sources.

Passing locale checks establishes structural consistency, not fluent translation or preserved teaching quality. Native-language engineering review remains important. Likewise, a named canvas and a textual status are useful accessibility mechanisms, but do not automatically give a nonvisual reader an equivalent understanding of every graph.

## AI-assisted development: what can be said

Your account is that Claude Opus 5.5 did most of the work, with GPT-Sol 6 used mainly for cross-checking and code-quality review. Attribute the model allocation to your account: this review did not independently establish exact model versions or their share of work from session records.

The repository supports a more specific story about the process. Early commits establish the course outline, tested simulation core, app/story infrastructure, and chapters. Later changes repeatedly improve explanation, mathematics, visual fidelity, accessible naming, mobile layout, and translations. Worktree merges and saved reports indicate parallel agent work occurred during development.

The later-chapter plan preserves detailed review reasoning and points to scratch evidence. Its opening “nothing implemented” status is historical: current code and later commits implement many of its changes. Do not use that header as the current project status, or assume every historical finding remains unresolved.

Representative corrections visible in the history and tests include:

- A ledge experiment that makes an omitted initial condition a visible mistake.
- Status messages revised when their advice disagreed with measured controller behaviour.
- Distinguishing requested thrust, clipped commands, and motor-delivered thrust.
- Checking noisy mission claims across 30 seeds rather than one attractive demonstration.
- Plain-language accessible names replacing raw mathematical notation.
- Plot range and crash-state fixes so the picture does not conceal or undo failure.

This supports describing an iterative process in which generated explanations were challenged against executable behaviour. It does not support saying that one model independently certified another model's work, or that the project is error-free.

## Review result and practical limits

Fresh checks in this review: **390 tests across 32 files passed**, including numerical/simulation and locale tests. **The TypeScript production build passed.**

The test suite includes comparisons with exact solutions, controller stability checks, narrative numerical claims, page collisions, and mission evaluation. These are particularly valuable because a numerical error here can become an incorrect lesson.

The fresh `pnpm a11y --quick` run failed before scanning: ChromeDriver reported that the Chrome instance exited while creating its session. Live browser inspection also failed. Consequently, this report makes no fresh zero-violation, screen-reader, keyboard-journey, or live animation-verification claim. Historical review notes and saved images are identified separately.

The production output has an approximately 337 kB main JavaScript file (105 kB gzip) and 521 kB main CSS file (193 kB gzip), alongside lazy-loaded chapters and many font assets. These are build artefact sizes, not measured page-transfer totals or performance scores. The framework-free implementation should not be described as automatically tiny or proven fast.

The main remaining uncertainty for the blog is educational effectiveness. There is substantial care in the learning design, but no learner study was reviewed. Beginners may still encounter a steep climb in the later chapters. Testing where people get stuck, and whether they can explain a concept after manipulating it, would be a useful next stage.

The physical models intentionally simplify reality: vertical-only drone motion, linear drag, early unlimited thrust, and later limits, motor lag, and sensor noise. Present this as a teaching model that progressively introduces complications, not flight-control software.

## Connection to your existing blog

Your 2022 post, `../actually-maybe/src/content/blog/conceptual-learning-anki-books.md`, describes difficulties with ladder-like knowledge, the loss of relationships between isolated cards, and the potential of games and physical activity to make progression meaningful.

This project can be framed as a practical exploration of that earlier question:

- Recurring systems and the concept map preserve relationships between ideas.
- Manipulation turns reading into an experiment.
- Later chapters revisit earlier experiences with more powerful explanations.
- Characters make misconception and revision part of progression.
- The final mission combines earlier tools into something the reader can attempt.

That connection is stronger and more personal than opening with a list of technologies or models. It gives the project a reason rooted in your own prior thinking.

## Suggested post shape

1. Open with trying to make the shower comfortable, or the drone escaping its frame.
2. Connect that experience to your longstanding difficulty with layered abstract knowledge.
3. Introduce the influences through what you borrowed from each: learner voice, reactive prose, linked visual intuition, attention to actual behaviour.
4. Follow one conceptual chain in detail, such as change → exponentials → rotation → poles.
5. Show two or three concrete interactions and explain what each lets the reader discover.
6. Describe AI generation and checking through one correction that materially improved the lesson.
7. Explain accessibility as a constraint on the medium and acknowledge what still needs verification.
8. Close with what the experiment suggests and what real learners could help you discover next.

Useful working titles: “Making the conceptual ladder playable”; “From a bad shower to Laplace transforms”; “Building a feedback adventure with AI”.

Avoid claiming proven learning improvements, full accessibility compliance, expert-verified translations, realistic flight dynamics, or independent AI certification. The stronger claim is concrete: a substantial, tested, explorable course has been built around a coherent set of teaching and engineering ideas.

## Source map for writing

| Source | Best use |
| --- | --- |
| `AGENTS.md` | Explicit inspirations, pedagogical requirements, visual and accessibility rules. |
| `docs/course-plan.md` | Overall conceptual progression and simplified physical assumptions. |
| `public/locales/en/ch00.json` through `ch11.json` | Actual learner-facing narrative, predictions, quizzes, and examples. |
| `src/story/play.ts` and chapter `plays.ts` files | Bret Victor connection and executable prose. |
| `docs/page-physics.md` | The page-world idea and its causal correctness rules. |
| `docs/quality-goals/software-quality-goal.md` | Weil-inspired attention, gravity, grace, rootedness, and limits. |
| Other `docs/quality-goals/*.md` | Outcome-based accessibility, testing, performance, and localisation goals. |
| `src/sim/sim.test.ts`, chapter tests, `src/chapters/ch11/mission.test.ts` | Concrete checking examples. |
| `scripts/a11y.mjs`, `src/ui/controls.ts`, `src/ui/s-plane.ts` | Accessibility checks and interaction mechanisms. |
| `docs/plans/ch07-11-extension.md` | Historical critique, numerical rechecking, and proposed improvements; verify current state before quoting findings. |
| `scratch/ch07-11-evidence/reports/`, `reviews/`, `after/` | Historical review reports and screenshots; gitignored, so not durable published references. |
| `../actually-maybe/src/content/blog/conceptual-learning-anki-books.md` | Personal continuity with your earlier thinking. |

External references verified for this report: [Victor's Explorable Explanations](https://worrydream.com/ExplorableExplanations/), [Ciechanowski's Mechanical Watch](https://ciechanow.ski/mechanical-watch/), and [the Fourier book bibliographic record](https://openlibrary.org/books/OL8526128M/Who_is_Fourier). Other influence descriptions above are sourced to the project's own guide and prompts.
