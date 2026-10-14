# Ambition With Models

Working notes for a possible post responding to Felix Rieseberg's [How to be more ambitious: a tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) (13 October 2026).

---

## My starting thought

- Felix splits ambition into four kinds: speed, altitude, depth, and range. It reads like an aircraft metaphor: how fast you move, how high you climb the abstraction ladder, how deep the quality goes, and how many fields you cover.
- Raising ambition is a massive leverage point with LLMs. You get much more out of them when you ask for more.
- Part of the problem: it is now hard to know when a project is hard. The old estimates no longer line up.
  - Spinning up a new web platform used to be a known quantity of effort.
  - Now it might be a trivial one-shot prompt.
  - Or it might be the thing the model finds tricky, and I end up iterating to work out why.
- So difficulty is no longer predictable from the shape of the task. Effort has decoupled from scope.
- That suggests a developing engineering practice: getting guarantees, or at least stability, out of a probabilistic lottery machine.
- Links to the [epistemic engineering notes](./epistemic-engineering.md): deciding what to believe about a result, and when that belief is sufficient to act on.

---

## Notes from the article

**Framing**

- Model capabilities don't grow uniformly. Felix quotes Terence Tao: models are "astounding in some directions, while inadequate in others".
- The flight imagery is explicit. Some people "pilot the astounding capabilities and seem to be flying". Others are "still struggling to get their new wings to work". The post's image is Goya's *Modo de volar* (A Way of Flying).
- Most people are stuck at "What is the capital of France" or "Can you make this email sound less angry".

**Speed**

- The same work in less time. Felix calls it the bread and butter of AI's economic value, and skips it as well established.

**Altitude**

- Go up in abstraction and consider the outcome rather than the individual task.
- The key question: "what do you want to happen next? What's the goal beyond the goal?"
- His example: he went from asking Claude to fix individual crashes to asking it "to simply keep our apps crash-free".
- That needed workflow changes first: fetching crash reports, mapping app versions to git commits, and Windows, macOS, and Linux machines so it could "independently reproduce and verify fixes".
- Altitude is where durable workflows that take the human out of the loop come from.
- Limits: "Claude, go make money" doesn't work for most businesses in 2026. It also works less well for creative work.
- Tell: if you are going to have meetings about the work, altitude is probably worth trying.

**Depth**

- Do the task the way a field-leading expert would, touching the underlying data, tools, and problems.
- Models "switch vocabulary without actually switching methods" when told to act like a professional. Insist on real instruments: databases and statistical models, not markdown tables.
- Pick unreasonable goals and say they are reasonable. Need 5s load times? Ask for 200ms.
- Challenge assumptions against raw data: "We believe churn is an onboarding problem. Try to reproduce that from the raw data."
- Produce new knowledge: simulate customers from logs, find an unknown early churn signal, and show it predicts on unseen data.
- **Use an outside judge.** "Do not ask the model to judge itself." Ideally a tool the model can run for immediate feedback.
- His prompt opens with "I want a deeper version of this task, not a bigger one." It then asks what a top professional would do, the rawest starting material, the specific methods, and what other than the model or the user would show the result is right.

**Range**

- Bring in more fields than would have been economical in the past. Heist-movie crew assembly.
- Replace nouns with verbs (from *The Art of Innovation*). A QBR isn't "a deck", it's "getting busy people to believe a story about cause and effect, and to decide under uncertainty, in 30 minutes".
- Assemble the crew: analyst, journalist, editor, motion designer, plus a red team of a short seller and a forensic accountant.
- Avoid role play. "Don't ask the model to write a short seller, ask it to do what a short seller does."
- His own example: he only thought of 3D environments for his homepage after seeing a colleague render interiors with Blender.

**Why ambition is hard: self-efficacy**

- People who believe in their own abilities accomplish more. Locke and Latham: specific hard goals beat "try your best".
- Dantzig solved two unsolved statistics problems thinking they were homework.
- Bannister's four-minute mile was matched within 46 days. Seeing it done makes it possible.
- Permission to fail: *The Inner Game of Tennis*; Linux as "just a hobby".
- All four kinds of ambition need the model to have a computer, software installs, and data access.

---

## Where my angle differs

- Felix's answer to unpredictability is psychological: believe it is possible, push past "impossible", set hard goals.
- My angle is the engineering one. If difficulty can't be estimated up front, what replaces estimation?
  - Outside judges and runnable checks (his depth advice) are the start of that practice.
  - His crash-free workflow is really an investment in verification infrastructure before ambition pays off.
- Possible thesis: ambition is cheap to express and expensive to verify. The practice that matters is making verification cheap enough that ambition becomes safe.

---

## Open questions

- How do you estimate a task when the old effort signals are gone? Try a one-shot first and treat the result as the estimate?
- What is the minimum harness (tests, judges, reproductions) that turns a lottery into something repeatable?
- Is "hard for the model" learnable as its own intuition, separate from "hard for a human"?
- Does raising ambition increase the cost of a wrong answer faster than it increases the value of a right one?
