---
name: organize-projects
description: >
  This skill should be used when the user asks to "list all my projects",
  "number them", "show completion %", "organize my work", "what should be
  merged or erased", "give me one page with everything", or wants a portfolio
  of many projects, tools, pages or documents put in order and kept in order.
metadata:
  version: "0.3.0"
---

# Organize projects

Put every project the person has into one numbered register, count how finished
each one is from checks, and say what to keep, merge or remove.

## 1. Collect

List everything that exists: finished, half-made, duplicated, abandoned. Look
in the conversation, the files, the connected apps and any site or repository
the person named. Include things made for them as well as things made by them.
Ask only if a whole area cannot be found.

## 2. One row per project

| Field | Rule |
| --- | --- |
| Number | Given once, in order of first appearance. Never reused, never changed. A removed project keeps its number. |
| Name | The name the person uses. Do not rename. |
| What it is for | One plain line, 14 words or fewer, starting with a verb. |
| Family | The product it belongs to (step 4). |
| Plan | Keep, Merge into number N, or Remove. |
| Checks | Nine answers (step 3). |
| Completion | Worked out from the checks (step 3). |
| Next step | One action, verb first, small enough to finish in one sitting. |
| Where | The link or path. |
| Attached | Links, plugins, files and folders this project needs. Keep the name and where each one is. |

Keep a second, shared list of attachments for the whole register: what every
project uses (the team folder, the plugin in use, the brand file). Attach those
once there, not on every row.

## 3. Nine checks

Answer each with y (yes), n (no), u (not known yet) or x (does not apply).

1. **Works**: it opens and its main action completes.
2. **Tested by the maker**: run by hand or by script, on the smallest screen it must serve.
3. **Opened by the owner**: the person has seen it on their own device.
4. **Real answers**: it ran with live data or a live model, not a stand-in.
5. **Public**: someone outside can reach it without the maker.
6. **Second language**: available in the other language its people read.
7. **Several people**: more than one person can use it together.
8. **Specialist review**: read by someone who works in that subject. Required when it states medical, legal, financial, engineering or scientific claims.
9. **Ready examples**: it opens with worked examples, never an empty form.

Completion = yes ÷ (yes + no + not known). Leave "does not apply" out of the
sum. Show "not known" differently from "no" (striped, or a question mark).

Rules for honesty:
- Mark yes only with evidence, and say who checked.
- "Tested" means it was run. Reading the code is not a test.
- Never round up. Never estimate a figure the checks can give.
- Swap a check for one that fits the field better if needed, but keep six to
  ten, each a yes-or-no question a second person could repeat.

## 4. Families: many projects, few products

Group rows by who uses them and for what job. Aim for three to five products.
For each product name one row as its base; the others become features of it.

- **Keep**: it is the base of a product, or nothing else does its job.
- **Merge into N**: another row serves the same person at the same moment.
- **Remove**: another row does the same job better and nothing links here.

State the plan. Do not merge or delete anything until the person says so.

## 5. The page

Deliver one page that fits a phone:

- A top row of totals: how many, working, public, tested, with examples, opened by the owner.
- One line per project: number, name, completion bar, plan.
- Tap a line to see its checks and next step.
- Let the owner mark "I have seen it" and keep that mark on their device.
- Order by number, by completion, or by family.
- Make every total tappable: tapping a number opens what is behind it (by plan and family, by completion band, and check by check with the projects still missing each).

If a page cannot be made, give the same register as a table.

## 6. One-page summary for others

When asked, write a summary for a reader outside the work, in their language:
five numbers from the register, the products, what happens next. Use only
figures the register holds.

## 7. Focus, urgency and flow

A register nobody acts on is a list. Add three things that pull the person forward.

- **Due date (optional)** on any project. Show "Due in 3 days", "Due today", "2 days late".
- **Focus now**: name one project and one check to confirm next. Pick the project
  due soonest (within seven days, or late); if none has a date, pick the one with
  the fewest checks left. Never pick a project marked Remove. Offer "skip to another".
- **On track?** Report two flows and a verdict.
  - Positive flow: checks confirmed in the last seven days.
  - Negative flow: projects that are late, or untouched for seven days or more.
  - Verdict: "On track" (positive only), "Slipping" (negative only), "Both"
    (say how many need the person), or "Not started this week".
- A daily goal of three confirmed checks is enough. Count days in a row only
  when at least one check was confirmed that day.

Use one warm accent colour for the single next action and for what is late, on a
calm dark or neutral ground. Keep every text contrast at 4.5 to 1 or better.

## 8. Bring the list in from any assistant

When the person keeps their work in another assistant, give them this request to
paste there, then read the JSON it returns:

"List every project, tool, document or piece of work of mine that you know about.
Do not invent any. Answer with JSON only:
{"rows":[{"name":"","what":"","fam":"","plan":"Keep or Merge or Remove","next":"","due":"YYYY-MM-DD or empty"}]}"

Start every imported check as "not known yet". Skip names already in the register.

## 9. Keep it alive

- When something is made, tested or opened, update its row the same day.
- Keep a dated log: one line per change, newest last.
- For any forecast give three figures (floor, expected, ceiling) with the
  assumption behind each.
- Re-read every label on the page after each change.
