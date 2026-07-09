# Technical Product Designer — Practical Interview Guide

**Role:** Technical Product Designer (Contract, Prototyping Focus)
**Format:** Live, hands-on working session
**Total duration:** ~2 hours (can be split into two 60-min sessions if needed)
**Stack context:** Angular, Git, Yarn/npm/pnpm, Figma, coding agents (Cursor / Antigravity / Copilot)

---

## 0. Before the Interview (send 24–48 hrs ahead)

Send the candidate:
1. A read-only Figma link to a small design system (components, tokens, a couple of screens).
2. Access to a starter Angular repo (GitHub) with a basic component library already wired to the design system tokens, and yarn.lock/package.json in place.
3. A one-paragraph business scenario (see Segment 1) so they can think about it, but ask them not to pre-build anything — the point is to watch live process, not polished output.
4. Confirm they'll have their coding agent of choice (Cursor, Antigravity, Copilot) installed and authenticated before the call, so setup time doesn't eat into the interview.

This mirrors real working conditions — he'll always be picking up context, not starting from a blank page — and lets you spend live time watching judgment and process, not typing speed.

---

## 1. Business Process Discovery & Requirements (20 min)

**Goal:** Test the BA muscle — can he turn a messy business problem into structured, actionable requirements?

**Exercise:**
Give a short, realistic scenario, e.g.:
> "Our support team manually re-enters customer refund requests from email into our internal tool, taking ~15 minutes each. We want to explore a self-serve refund flow. Walk me through how you'd approach this."

**What to watch for (live, out loud):**
- Does he ask clarifying questions before jumping to solutions? (who are the users, what's the current process, what are the constraints/edge cases)
- Can he sketch or narrate a simple current-state vs. future-state process map?
- Does he translate the problem into 3–5 crisp user stories ("As a customer, I want to submit a refund request without contacting support, so that...")?
- Does he flag risks/edge cases (fraud, partial refunds, approval thresholds) unprompted?

**Deliverable to capture:** A rough process map or user story list (even hand-drawn/whiteboard is fine) — this becomes an input to Segment 3.

---

## 2. Design System & Asset Handling in Figma (15 min)

**Goal:** Confirm real fluency, not just familiarity — can he work *inside* an existing system rather than freelancing his own styles?

**Exercise:**
Using the design system sent beforehand, ask him to:
- Duplicate an existing screen and adapt it to a new use case (e.g., turn an "order confirmation" screen into a "refund confirmation" screen) using existing components/tokens only.
- Export or hand off the relevant assets (icons, images) the way he'd hand them to a coding agent — screen recording of his workflow is useful here.

**What to watch for:**
- Does he reuse existing components/auto-layout instead of rebuilding from scratch?
- Does he respect the type scale, spacing tokens, and color variables already defined?
- Does he name layers/frames sensibly (this matters a lot once a coding agent is reading the file)?
- Speed and confidence navigating Figma's component library and variants panel.

---

## 3. Live Build with a Coding Agent (40 min) — Core Segment

**Goal:** This is the heart of the role. Watch him go from design + requirements to a working, committed prototype.

**Setup:** Candidate shares screen. Starter Angular repo already cloned locally (cloning live wastes time, but confirm he *can* clone/pull if repo access was only just granted).

**Exercise, in sequence:**

1. **Git workflow (5 min):** Ask him to pull latest `main`, create a feature branch (`feature/refund-flow`), and confirm his understanding of when he'd rebase vs. merge, and how he'd handle a conflict if two people touched the same component file.
2. **Package manager check (2 min):** Ask him to install a new dependency using the project's package manager (confirm he checks `package.json`/lockfile to know whether it's yarn/npm/pnpm rather than assuming) and briefly explain why matching the existing lockfile matters.
3. **Prompting the coding agent (20 min):** Using the user stories from Segment 1 and the Figma screen from Segment 2, ask him to prompt his coding agent (Cursor/Antigravity/Copilot) to scaffold the new refund screen as an Angular component, wired into the existing design system components.
   - Watch *how* he prompts: does he give the agent structured context (component names, design tokens, acceptance criteria) or vague instructions?
   - Does he review the generated code before accepting it, or blindly accept?
   - When something breaks (it usually will), does he debug by reading the actual error/HTML/CSS/JS, or just re-prompt blindly hoping it fixes itself?
4. **Basic technical literacy check (8 min):** Ask him to manually tweak one thing without the agent — e.g., fix a spacing issue in the generated CSS/SCSS, or adjust a conditional in the component's TypeScript — to confirm he can read and edit code directly, not just orchestrate an agent.
5. **Commit & handoff (5 min):** Ask him to stage and commit his changes with a clear commit message, push the branch, and briefly narrate what he'd write in the PR description for the engineering team to pick up API integration.

**What to watch for overall:**
- Comfort and speed with Git (not just knowing commands, but judgment about when to branch/commit).
- Quality of prompts to the coding agent — specific, context-rich, iterative.
- Whether he treats the agent's output as a first draft to be reviewed, not a finished product.
- Whether he can "drop into the code" when needed rather than being fully dependent on the agent.

---

## 4. Comparing Prototype Variants with the Product Team (15 min)

**Goal:** Simulate the real moment where he presents design/prototype options to a product lead and has to reason about trade-offs, not just taste.

**Exercise:**
Show him two pre-built variants of a similar flow (you prepare these in advance — e.g., a single-step refund form vs. a multi-step guided flow). Role-play as the Head of Product and ask:
- "Talk me through the trade-offs between these two."
- "If we only have two days of engineering time next sprint, which would you recommend and why?"
- "What would you want to test with users before committing to either?"

**What to watch for:**
- Does he reason in terms of effort vs. impact, not just visual preference?
- Does he bring in user empathy (friction, cognitive load, error recovery) alongside business goals (speed to ship, engineering cost)?
- Can he make a clear recommendation and defend it, while staying open to pushback?

---

## 5. Wrap-Up Conversation (10 min)

Quick behavioral/fit questions:
- "Tell me about a time you had to challenge a design decision using data or process insight rather than opinion."
- "How do you decide when a coding agent is the right tool vs. when to write something by hand?"
- "What's your personal workflow when a coding agent gives you code you don't fully understand?"

---

## Scoring Matrix

Score each category 1–5 (1 = major gaps, 3 = solid/hireable baseline, 5 = exceptional). Weighted total out of 100.

| Category | Weight | What "5" looks like |
|---|---|---|
| **Business Process & Requirements** | 15% | Independently structures a messy problem into clear process maps and user stories; asks sharp clarifying questions unprompted |
| **UX & Design System Fluency (Figma)** | 15% | Works fluently inside existing components/tokens; fast, clean, well-organized asset handoff |
| **Coding Agent Proficiency** | 20% | Gives structured, context-rich prompts; iterates efficiently; treats output as draft, reviews critically |
| **Technical Literacy (HTML/CSS/JS/Angular)** | 15% | Reads and fixes generated code confidently without leaning on the agent |
| **Git & Version Control** | 10% | Confident branch/commit/push discipline; understands merge vs. rebase and conflict handling |
| **Package Manager / Tooling Fluency** | 5% | Correctly identifies and uses yarn/npm/pnpm per project convention without prompting |
| **Effort vs. Impact Judgment** | 10% | Recommends and defends a build option with clear reasoning tying user needs to business constraints |
| **Communication & Collaboration** | 10% | Clear, confident narration throughout; comfortable being challenged; speaks to both design and engineering audiences |

**Suggested thresholds:**
- **80–100:** Strong hire — genuinely fits the unique hybrid profile.
- **65–79:** Conditional hire — likely fine if one specific gap (e.g., Git or Angular literacy) can be ramped up quickly with support.
- **Below 65:** Not a fit for this specific hybrid role, regardless of strength in any single category — the role depends on the *combination*, not excellence in one area alone.

---

## Practical Notes for Running This

- Have the two prototype variants and the Figma design system ready **before** the call — don't build them live, or you'll eat into evaluation time.
- Record the screen-share (with consent) so you can review prompting technique and code-reading behavior afterward — this is easy to misjudge in the moment.
- Keep the "Head of Product" role-play in Segment 4 genuinely adversarial (push back at least once) — this is where you'll see whether he defends decisions with reasoning or just agrees to avoid conflict.
