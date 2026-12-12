# ESUR Project State

> **SINGLE AUTHORITATIVE PROJECT STATE**
> Canonical location: `KnoxiCoke/Esur22` → `main` → `PROJECT_STATE.md`.
> Branch copies, chat history, memories, local worktrees and handoff artifacts are secondary and must not override this file without live GitHub verification.

## HARD START RULE — mandatory for every ESUR task

Before **any** ESUR work — analysis, source review, Medical review, Regulatory work, design, coding, GitHub writes, testing, prompt handoff or implementation — every agent (ChatGPT, Work, Grok, Codex or another tool/agent) must:

1. Read the current `PROJECT_STATE.md` from `Esur22/main`.
2. Verify the live GitHub state of every affected branch / PR / commit before relying on recorded SHAs.
3. If live GitHub conflicts with this file, **STOP implementation**, report the conflict, reconcile the state, and update this file first.
4. Respect all scope, Medical, Regulatory, test, merge and release boundaries recorded here.
5. After every verified milestone that changes project state — e.g. merge, new/updated PR, Medical decision, RA decision, verified CI result, new preview integration state, accepted design milestone, release/status change — update this file on `main`.
6. Do not treat a chat summary or memory as a substitute for reading this file.

GitHub remote state is authoritative for code and refs. This file is the authoritative human/AI project-status interpretation of that verified remote state.

- **Governance repair (2026-09-29):** live commit `3e0d0a7b59dae8db3fa96a21119168132135420c` unexpectedly replaced the authoritative `PROJECT_STATE.md` with the literal text `PLACEHOLDER` while carrying a POSTER-related commit message. This conflicted with the last intact authoritative state and with the Product Owner's explicit instruction to accept **DOC-01 V2 only**. The intact state from `01ea9f9aec02623b7dc39b63374a802189bf852f` was restored, DOC-01 V2 acceptance was recorded, and no POSTER-01/02 project-state entry was accepted from that conflicting commit.

Last remote verification: 2026-12-12 (UX Package B exact Esur2 Preview integration and Pages deployment; Esur22/main and Draft PRs #21–23 verified; independent deployed browser QA remains pending)

## Current verified baseline

- Repository: `KnoxiCoke/Esur22`
- Main state-consolidation parent verified before this documentation update: `ae4bb66aeefddbeda659e3c71a914c0cb7fa8ab5`. The current application/code baseline on `main` remains `1ebbe97b555673dd59c5c708532d39040291c303`, which includes merged card PRs `#14`–`#19` and provenance-only PR `#20`. Subsequent commits that only maintain `PROJECT_STATE.md` / `AGENTS.md` do not change that application/code baseline.
- Refactor branch: `refactor/modularize-script` (Draft PR `#12`, open, not merged). Current docs-only branch HEAD after marking its PROJECT_STATE copy non-authoritative: `155ccd40dbfef5bd062a704d4806bd3780f10ed8`. PR `#12` is behind the current application baseline after `#16`–`#20` and requires reconciliation plus renewed verification before any merge.
- Independently verified Medical integration code commit: `0cba0542fef7b590bcbf5fa588088728bc78dc1b`; verified code tree: `615ef4a303f614c80321862e487cd57aa2661e37`.
- At that code milestone, GitHub's virtual merge of `main` and PR `#12` was `77a8f135b6e3bd78ed26e236de27e70bdda2004f` with the same code tree. This is historical verification, not a current virtual merge reference.
- Code-milestone CI: run `35919339082`, successful, `94/94 passed`. Subsequent documentation-only commit `071830ce74e66fc277124169acdcc43b79a2aa41`: CI run `35921260615`, successful, `94/94 passed`.
- Historical ENG-09 reference branch HEAD: `dc9ea4d00d89d47660f8d7b2293a713cb8a98439`. Historical Waiting Times production-code milestone: `dc8cd213d9329bcf49313544bb6cc51972ee5ebf`.

## Live preview / design sandbox

- Repository: `KnoxiCoke/Esur2`.
- Role: browser-visible integration and design sandbox only; it is **not** the controlled source of truth.
- Current verified `Esur2/main`: `46aa053c631db64de0b1b56362d6342fadff5750` (Product Owner-accepted UX Packages A and B; all sixteen original UX findings implemented in Preview; exact remote blobs and Pages deployment verified. Independent served-asset/interactive browser QA remains pending; Human Medical Affairs and release status unchanged).

### UX Package B — Product Owner-accepted Preview integration (2026-12-12)

- **Authorization:** the Product Owner explicitly accepted Package B visually and authorized unchanged integration of the independently checked local candidate in Esur2/main, including the new Switch regression test, Preview deployment, remote verification, browser QA where technically available and a separate PROJECT_STATE update. No Medical changes, controlled Esur22 application edits, PR edits or Go Live were authorized.
- **Remote evidence:** Esur2/main `46aa053c631db64de0b1b56362d6342fadff5750`, parent `148ad9f001647ef01d83c9083c16033da3b04085`, tree `0c8ce4a788907f9fef5c5c1535fcd64fe43d6935`. Git Data path applied the exact approved patch to the verified parent and verified the five target blobs and tree scope before a non-force expected-parent ref update. Subsequent remote fetch and diff confirmed four modified files and one new regression test (+463/-59 total). No other tracked file changed.

| File | Verified target Git blob SHA |
|---|---|
| abbreviations.js | `31425d822624085994c1b97f9b96c71cd5e46fd7` |
| index.html | `53ca77959a4f894547e46053c3a74ee1a29e7c14` |
| script.js | `3b8bfe2ef92ec26565aca6e6d4b8dedbf35d3380` |
| style.css | `457606c2fc13ed0781374bfff1d752d93e3923c8` |
| tests/switch_pointer.py (new) | `b09beafbdb2c2ac13a8dfd158ff3a24b5432cdae` |

- **Scope:** UX-10 separate abbreviation-help hit targets and correction of the documented F07 pointer interception; UX-04 persistent F09 labels and visible existing invalid-input message; UX-06 deliberate result/return navigation for F02/F07/F11; UX-08 complete Practice Changes topic overview; UX-09 mode focus and matching source-section preservation; UX-14 active-module orientation and consistent non-colour indicators. Package A remains integrated. All sixteen original UX findings now have implemented Preview candidates. This is an implementation/Preview milestone, not a formal usability validation or release gate.
- **Evidence:** supplied Package B visual review PDF, register CSV and technical handoff ZIP (not archived by this action). Independently verified 1,076 SHA-256 manifest entries, five-stage and overall patch reconstruction, all five target hashes, and existing Medical translations, clinical decision functions, source mappings and abbreviation definitions with the documented presentation-only normalizations. Existing `tests/f09.test.cjs` and `prototype.html` remote blobs remain `5e1aafd1003d4bc3ae02527a7ac0ce9c16aef4d4` and `98dfdd944907ee371edc3aa2e34412266f2daac5`. Existing F09 tests independently rerun 67/67 PASS on the reconstructed candidate; both JavaScript files and new Python test syntax checked. Supplied browser evidence reviewed: 150/150 runs across Chromium, Firefox and WebKit, 10/10 Package A regressions, 1,710/1,710 state comparisons. These browser runs were not independently reproduced.
- **Deployment:** GitHub Pages run `49038640607` for exact commit `46aa053c631db64de0b1b56362d6342fadff5750` completed `success`; build, deploy and report-build-status checks successful. Independent deployed-asset and interactive browser QA remains pending: direct public HTTP failed DNS resolution; the independent local Chromium run of the new Switch regression was blocked by `ERR_BLOCKED_BY_ADMINISTRATOR` on file navigation (default Playwright browser binary also absent). No separate application CI pass or independent Switch browser PASS is claimed.
- **Residual issues:** supplied evidence supports correction of the specific F07 click interception in the tested contexts, not a guarantee at all viewport/zoom combinations. Tooltip fallback placement under constrained space and Firefox scroll clamping when F11 output shrinks at the page end remain review items. No physical smartphone, actual Safari or screenreader validation; no formal clinical or accessibility validation. Verify the deployed Preview in actual browsers before closing these acceptance items.
- **Governance:** before this separate state update, Esur22/main remained `2c8b6a5f91dd271e3eedea8a9ea2618b29d5ad4f`. Controlled application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`; PR #21, #22 and #23 remain open Draft at `b388923110abe828fea6de469e71a5dd7a255880`, `969af23b108e49d5794c1d65f95b862b9dfebf04`, and `fde73dfe022003f7764318acdd1a526c49ae43a2`. No new Source-QA PASS, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory qualification/classification, controlled application validation, merge approval, release or Go Live. MED-01 V4 remains pending Human Medical Affairs.
- **Next action:** Product Owner performs a desktop/smartphone smoke test of the updated Preview (especially Switch Unknown/help, F09 labels/errors, result navigation, Practice Changes and Reset). Complete independent deployed-browser/served-asset QA when accessible. Recommend ending the current design iteration after that review, subject to Product Owner decision; address reproducible defects and remaining acceptance gaps, not another general redesign. Any additional implementation or controlled transfer requires separate authorization.

### UX Package A — Product Owner-accepted Preview integration (2026-12-12)

- **Authorization:** the Product Owner explicitly accepted the visual design and authorized unchanged integration of the independently checked local UX Package A candidate into Esur2/main, Pages deployment, remote verification, browser QA where available, and a subsequent docs-only state update. No controlled Esur22 application edits, Medical changes, PR edits, merge or Go Live were authorized.
- **Remote evidence:** Esur2/main `148ad9f001647ef01d83c9083c16033da3b04085`, parent `188dd11f101f3d50ec9cac9095a93007876768be`, tree `af891060bab299fd1d077d8464972374bf29d2ee`. The Git Data tree/commit path applied the reviewed patch to the verified parent, required the exact three target blob hashes before updating the ref, and used a non-force ref update with the expected parent. Remote fetch and compare after integration confirmed exactly three modified files (+272/-45 total): `index.html` (+10/-8), `script.js` (+91/-0), `style.css` (+171/-37). No other tracked file changed.

| File | Verified target Git blob SHA |
|---|---|
| index.html | `6f06323f2690d2b330ce40e829065dd14df7d525` |
| script.js | `0d0225e918ec20e542adc9cc817425441e31923d` |
| style.css | `aee4af570828d912caa0a5a101e8d9f93069730e` |

- **Scope:** UX-01 F05 result/return navigation (including lower viewport edge); UX-02 Reset and main-view orientation; UX-03 visible five-module mobile navigation; UX-05 keyboard focus and selected-state semantics; UX-07 compact F02/F11 neutral result containers; UX-11 keyboard navigation order; UX-12 contrast, readability and touch targets; UX-13 F05 spacing; UX-15 untruncated application title/header; UX-16 empty Switch note separators. New non-Medical navigation labels only. Existing Medical translations, decision functions, source mappings and abbreviation definitions remain unchanged; the independently checked candidate preserves existing F09 logic/tests. `abbreviations.js`, `tests/f09.test.cjs`, and `prototype.html` remote blobs remain `efba7646e7e4c5621e24d4f0f3a1271ca4005f78`, `5e1aafd1003d4bc3ae02527a7ac0ce9c16aef4d4`, `98dfdd944907ee371edc3aa2e34412266f2daac5` respectively.
- **Local handoff evidence:** `ESUR-UX-Package-A-Visual-Review.pdf`, `ESUR-UX-Package-A-Register.csv`, and `ESUR-UX-Package-A-Technical-Handoff.zip` (Product Owner-supplied files; not archived by this action). Independent local archive integrity, four-stage patch reconstruction, candidate hash and Medical-invariance checks completed; unchanged F09 Node regression suite rerun 67/67 PASS. The supplied Chromium evidence spans five viewport sizes in EN/DE, 640 state comparisons and 50 F05 centered-selection cases; stored evidence was reviewed, not independently reproduced in a browser. These are technical UX observations, not Medical or clinical validation.
- **Deployment:** official GitHub Pages run `49032708633` for exact commit `148ad9f001647ef01d83c9083c16033da3b04085` completed `success` (build, deploy and report-build-status checks successful). **Independent served-asset/interactive browser verification remains pending**: local Chromium blocked local file/HTTP navigation; direct HTTP to `knoxicoke.github.io` failed DNS resolution and the public page retrieval tool could not access the URL. Pages success and exact remote blobs do not establish end-to-end browser acceptance. No separate application CI pass is claimed for Package A.
- **Known open defect and remaining scope:** the pre-existing F07 Switch inline abbreviation tooltip can intercept the click on Unknown (observed before and after Package A in supplied desktop mouse traces). UX-10 was excluded; the bug remains open and should receive priority before release. UX-04, UX-06, UX-08, UX-09, UX-10 and UX-14 remain unimplemented by this package and need separate authorization. No F09-specific UX modifications or controlled transfer occurred.
- **Governance reconciliation:** the Esur22/main documentation-only advance from `11fe46f7c72c5bd249101a00df588df3f235b162` to `034c2d357595bcc38976a9e6a9cc52d777f2a5e1` during local UX work was verified as the separate F09 Draft PR #23 milestone. Immediately before this documentation update, Esur22/main was still at `034c2d357595bcc38976a9e6a9cc52d777f2a5e1`; PRs #21, #22 and #23 remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`, `969af23b108e49d5794c1d65f95b862b9dfebf04`, and `fde73dfe022003f7764318acdd1a526c49ae43a2`. The controlled application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`.
- **Status:** accepted visually by the Product Owner, exact Preview integration and Pages deployment verified; independent deployed browser/served-asset QA pending. No new Source-QA PASS, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory assessment, controlled application validation, merge approval, release or Go Live. MED-01 V4 remains pending Human Medical Affairs. Next: Product Owner tests the updated Preview on desktop and smartphone (F05 jump/return, five-module navigation, neutral containers, Reset); then separately authorize remaining UX work, prioritizing the F07 click interception.

### F09-F01 / F09-F02 targeted technical Preview-QA fix (2026-10-15)

- **Authorization and entry gate:** the Product Owner explicitly authorized exactly two F09 technical corrections, focused regression tests, a verified Esur2 Preview-QA commit and this documentation-only update. The complete live PROJECT_STATE.md and AGENTS.md were read. All supplied handoff refs matched: Esur22/main `04b2927e319a4912da0287732602f39ab11c0b77`; Esur2/main `2c01e773444ea0ee4caf3534b920da4712c9d038`; PR #21 open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR #22 open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`. No unanticipated handoff discrepancy was found.
- **Original defects reproduced against the active code and in the deployed browser:** baseline 1.1 / acute 3.32 displayed matching values but selected the negative branch; after calculating 5 / 15, editing acute to 6 retained the 15 result; after Reset, entering 5 / 15 and switching EN to DE without Calculate produced a result. The initial executable regression set against the original script had 44 passes / 22 failures (66 tests).
- **Verified remote Preview commit:** `188dd11f101f3d50ec9cac9095a93007876768be`, parent `2c01e773444ea0ee4caf3534b920da4712c9d038`, tree `7b05d3bdffab86d9986e5374f5849e430c4afc0a`. Exactly two files changed: `script.js` (+68/-19; blob `60b402507045712375c2b0597a4fdff047aa9322`) and new `tests/f09.test.cjs` (+206/-0; blob `5e1aafd1003d4bc3ae02527a7ac0ce9c16aef4d4`). Remote file contents match the locally tested bytes. The ref was advanced with an expected-parent check; no force update, PR edit or merge occurred.
- **F09-F01 implementation:** new `compareTryptaseDecimals()` evaluates the sign of `acute - (12/10 * baseline) - 2` using BigInt decimal coefficients and exponents from the full input strings. This is algebraically the unchanged `acute >= 1.2 * baseline + 2` rule, including equality. It introduces no clinical tolerance, epsilon or input rounding. Combining adjacent decimal orders, or determining the dominant term among at most three signed terms, avoids huge zero-padding for very small exponent-form inputs. Existing blank, Number.isFinite and nonnegative Number validation is unchanged. The existing two-decimal display formatter and numerical display calculation are unchanged; display precision must not be confused with comparison precision.
- **F09-F02 implementation:** `calcTryptase()` stores the explicitly submitted result and raw inputs; `renderTryptase()` only renders/translates that snapshot and invalidates it if the inputs no longer match. New `invalidateTryptaseResult()` is attached to both input/change events of #baseline and #acute, clears the saved result and restores a pending state using the existing neutral text. `refreshComputedModulesAfterLanguageChange()` no longer submits F09 values; its NIHR/Changes calls are unchanged. `resetAll()` additionally clears the saved F09 result. EN/DE language handlers are unchanged. No new Medical warning or other UI wording was introduced.
- **Technical verification:** `node --test tests/f09.test.cjs`: **67/67 passed**, zero failed/skipped. The final suite adds 300 generated below/equal/above boundary assertions using an independent scaled-integer oracle. Coverage includes 1.1/3.32, 2.2/4.64, 5/8; truly below/above values beyond binary floating-point precision; high-precision and exponent inputs; existing positive/negative results; zero; blanks; negative/non-finite inputs; initial state; both inputs and event types; EN/DE before/after submission, invalidity and edits; explicit resubmission; global Reset from result/invalid/pending; and actual F02/F05/F07/F11 handlers interacting with F09. The full active script runs under a minimal Node VM event/DOM adapter; this does not test browser layout or native input sanitization. Syntax checks for script.js, abbreviations.js and the new test, plus git diff --check, passed. Esur2 had no existing package/test/CI suite; none was deleted or weakened. The controlled Esur22 regression suite was not rerun or changed.
- **Content/logic invariants:** the complete existing i18n + changesLibrary block is byte-identical (SHA-256 `e2d408f3320c14e61b930f9030c074fe0498c0fa2af5a2fe94714c543870166e`). The F09 result template is byte-identical and only moved to the renderer. Existing F02/F05/F07/F11 functions, shared segment/routing logic, source mappings, IDs, HTML, CSS and abbreviation data are unchanged. No Medical wording, recommendation, timing, sample-selection rule, dose, clinical threshold or pathway was rewritten. The open preferred-single-acute-sample Human Medical Affairs question is untouched.
- **Deployment and browser limitation:** Pages run `38795510394` completed **success** for exact Preview commit `188dd11f101f3d50ec9cac9095a93007876768be`. An independent HTTP read of the public script returned 196747 bytes and Git blob `60b402507045712375c2b0597a4fdff047aa9322`, matching the tested/committed file. However, the already-open cloud browser continued to exhibit the old calculation and language-switch behavior after reload and a fresh query-string navigation. This is consistent with stale assets; the precise caching layer was not established. Its post-deployment test attempt is **not a PASS for the new build**. A local Playwright Chromium installation attempt failed because the downloaded archive was invalid/truncated. No completed post-fix browser/mobile acceptance or zero-browser-error claim is made.
- **Status separation:** focused technical logic/event tests, remote integrity and Pages deployment verified; browser end-to-end acceptance **pending**. No new Medical Source-QA PASS or Internal Medical Lock; Human Medical Affairs sign-off pending; Regulatory assessment unchanged/not performed; Preview only; no controlled application transfer, PR merge, release or Go Live. Esur22 application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`; only this authoritative state document changes.
- **Exact next action:** open the refreshed Preview and verify F09 1.1/3.32 -> Calculate gives the positive branch; 5/15 -> Calculate -> edit acute to 6 removes the result; EN/DE does not submit edited or never-submitted inputs; explicit Calculate gives the current result; invalid input messaging translates; Reset clears inputs/result. Record browser/device and acceptance against `188dd11f101f3d50ec9cac9095a93007876768be` before calling the browser QA complete. PR #21/#22 remain untouched open Drafts at the heads above. No transfer or release is authorized by that acceptance.

#### F09 Product Owner screenshot spot-check — 2026-10-15 (targeted browser-QA evidence)

- **Evidence and scope:** The Product Owner supplied screenshots from the Esur2 Preview after the F09 technical commit `188dd11f101f3d50ec9cac9095a93007876768be` was verified remotely. The screenshots show F09 in EN and DE, but do not themselves establish the page URL, exact served-script hash, browser version/device, cache state, browser console status or complete end-to-end coverage. This records Product Owner-observed targeted visual checks, not an independently reproduced full-browser test.
- **F09-F01 exact-equality visual PASS:** EN screenshot with baseline `1.1`, acute `3.32`, displayed threshold `3.32 ng/mL`, displayed acute `3.32 ng/mL`, and the positive output `The result is suggestive of an IHR.` This is the previously failing decimal-equality case. A separate screenshot with baseline `1.1`, acute `3.2`, threshold `3.32` shows the expected negative branch.
- **F09-F02 edited-input neutral-state visual PASS:** A screenshot with baseline `5` and edited acute `6` shows the neutral instructions instead of a retained result. This is consistent with the intended invalidation after input editing.
- **F09-F02 no unrequested submit on language switch — visual PASS:** A DE screenshot with entered baseline `5`, acute `15` and the neutral `Ergebnis` card shows that no automatic result appeared in the user-reported EN/DE-switch sequence before pressing `Berechnen`.
- **Disposition and limits:** The three agreed Product Owner screenshot-based F09 checks are **PASS (targeted manual visual/browser spot-check)**. This supplements but does not erase the earlier failed post-deployment cloud-browser attempt or establish broad browser/mobile acceptance, zero console errors or accessibility coverage. Work-reported Node event/logic regression tests remain `67/67 PASS`; the controlled Esur22 suite has not been rerun. Technical Preview only: no Medical Source-QA PASS, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory conclusion, merge, release or Go Live.
- **Next concrete action:** independent read-only F11 NIHR source adjudication for the already identified `nihr_apply_advice` unconditional wording in the culprit-unknown mild/moderate branches, comparing the **complete** authorized 2025 HSR Part 2 Table 2 and Figure 4 with exact current EN/DE implementation and existing safeguards. Produce source-located evidence and a Human Medical Affairs decision question; do not rewrite Medical wording/logic or implement F11 clinical changes without separate approval. Keep F07's empty note container as a separate later presentation-only task.

### F11 NIHR source wording adjudication — open Medical Affairs decision (2026-10-15)

- **Status and authorization:** Product Owner requested preparation of a formal human Medical Affairs decision after targeted source QA. This is a **read-only source/code review and documentation milestone only**, not an authorization to modify Medical UI strings, thresholds, source IDs or branching. No Human Medical Affairs decision or sign-off has been received. The Medical freeze remains in force.
- **Live refs at review:** `Esur22/main` = `bf5e5c2a963f9ed8cf4507740987c13cdbbcf0bb` before this documentation update; `Esur2/main` = `188dd11f101f3d50ec9cac9095a93007876768be`; PR #21 and PR #22 open Draft with heads `b388923110abe828fea6de469e71a5dd7a255880` / `969af23b108e49d5794c1d65f95b862b9dfebf04`. Current authoritative PROJECT_STATE.md and AGENTS.md were read. The F09 targeted screenshot-QA status is unaffected.
- **Only authorized source:** `330_2025_Article_11676.pdf`, HSR Part 2 (2025), Table 2 printed p. **6820** (PDF page **10**), Figure 4 printed p. **6822** (PDF page **12**), verified from the original complete PDF. Scope: prior **mild/moderate NIHR without danger signs**, culprit CM **known/unknown**. No external medical sources used.
- **Table 2 evidence (p. 6820):** both mild and moderate pathways instruct application of drug-allergy-specialist advice **or, when not available**, selection of a different ICM/GBCA **if the culprit contrast agent is known**. It also includes observation conditional on administration, written NIHR instructions and referral if NIHR recurs.
- **Figure 4 evidence (p. 6822):** after mild/moderate paths converge, the diagram distinguishes culprit **known** (separate `Choose a different CM*` box) versus **unknown** (no different-CM box), followed by a shared box including `If available, apply the advice of the drug allergy specialist` and `Administer ICM or GBCA`, then written instructions/EHR registration. For known culprit, the diagram shows the different-CM step independently before that shared box, whereas Table 2 phrases different-CM selection as a conditional alternative when specialist advice is unavailable. This is a **difference in displayed sequencing/conditions**, not automatically a proven source contradiction. Human review must establish the correct combined representation rather than silently harmonizing it.
- **Actual Esur2 code evidence:** `script.js` at `188dd11f101f3d50ec9cac9095a93007876768be`: EN `nihr_apply_advice` lines **292–293** and DE lines **759–760** say to apply specialist advice without explicitly retaining the `if available` condition. `adviceItems()` lines **2997–3001** always renders that item and only adds `nihr_choose_different` when `state.nihrCulpritKnown === "known"`. The alternative item's own EN/DE wording conditions it on missing specialist advice (lines **294–295**, **761–762**). `renderNihr()` mild/moderate branches lines **3012–3042** do not independently render the `Administer ICM or GBCA` step from Figure 4. Existing downstream `When the contrast medium is administered...` observation and `Never deny...` safeguards do not by themselves reproduce the omitted action/condition.
- **Traceability statuses:** (1) unconditional `nihr_apply_advice` in both languages versus source availability condition: **PARTIALLY SUPPORTED — review required**; (2) suppressing `nihr_choose_different` for culprit-unknown: **SUPPORTED — LOGIC TRANSFORMATION** on the source's known-culprit condition; (3) Figure 4's explicit administration action not separately rendered in F11: **PARTIALLY SUPPORTED / presentation omission — review required**; (4) Table 2 versus Figure 4 known-culprit sequencing: **SOURCE DIFFERENCE — HUMAN REVIEW REQUIRED**, not adjudicated as a true contradiction. No production Medical rewrite is approved or proposed as a locked solution.
- **Human Medical Affairs decisions required:** **A** confirm whether EN/DE must explicitly retain `If available` / `falls vorhanden` in `nihr_apply_advice`; **B** decide whether/how to render Figure 4's `Administer ICM or GBCA` for known versus unknown culprit, especially unknown culprit when no specialist advice exists, without inventing a new patient-specific action; **C** adjudicate the different-CM sequencing/condition from Table 2 versus Figure 4 for a **known** culprit. Record `CONFIRM`, `CHANGE`, or `REVIEW REQUIRED` with source page and reasons.
- **Separation:** **No Esur2 application changes, no Esur22 application changes, no medical approval, no regulatory assessment, no merges/releases**. Source evidence and open decision are documented; Human Medical Affairs sign-off and any subsequent separately authorized EN/DE Medical-string change remain **PENDING**.
- **Exact next action:** forward this focused F11 decision to authorized Human Medical Affairs with the two source pages; request explicit answers to A–C. Only after those decisions and separate Product Owner implementation authorization should a minimal controlled EN/DE Medical patch with source mapping and regression protection be considered.

### Consolidated Switch UX / PC-AKI / source-review milestone and handoff reconciliation (2026-09-28 UTC)

#### Verified refs and scope

- Initial live refs matched the supplied handoff: `Esur2/main` = `dc1456f39e0a292f12d32cc3d7565d1471072c84`; `Esur22/main` = `00198fb38723133c48a88298dbf2e2ab3a169bbd`. Live `PROJECT_STATE.md` and `AGENTS.md` were read. PR `#21` was open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` was open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`.
- The one authorized consolidated Preview commit is `2c01e773444ea0ee4caf3534b920da4712c9d038`, message `Refine neutral Switch selection and safety layout; add PC-AKI tooltips`, parent `dc1456f39e0a292f12d32cc3d7565d1471072c84`, tree `fd55dc0970a71dfc67986de9731fbd9b94a5083e`. Remote comparison confirms exactly one commit ahead, with only `abbreviations.js` (+2/-0), `index.html` (+5/-7), `script.js` (+31/-18) and `style.css` (+14/-11) changed. `prototype.html` is unchanged.
- When the Product Owner repeated the pre-write handoff gate, implementation was paused and both refs were re-read. The Esur2 deviation from the original handoff was reconciled to this exact already-executed authorized commit, its parent, four-file diff and successful deployment; no assumption that the earlier Work run made no changes was used, and no second Preview commit was made. Esur22 remained at the original handoff SHA before this documentation update. This section reconciles the previously stale current-Preview pointer and preserves the earlier milestone history below.
- Only this authoritative `PROJECT_STATE.md` is updated in Esur22. Its application/code baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`. Both live main refs are re-verified immediately before writes; unexpected movement requires another stop and reconciliation. PR `#21` and `#22` remain open Draft at the same heads and were neither modified nor merged.

#### Implemented Preview behavior

- Switch starts and resets with `cmtype = null`, no active class or group, both group cards hidden, no alternative result, and EN `Select contrast type` / DE `Kontrastmitteltyp wählen`. Deliberately selecting ICM or GBCA exposes its existing group controls with no preselected group and the matching EN `Select ICM group` / `Select GBCA group` or DE `ICM-Gruppe wählen` / `GBCA-Gruppe wählen` prompt. Only a deliberate class plus group produces the existing alternative output.
- An actual contrast-class change clears both stored group selections and active group buttons. ICM -> chosen group -> GBCA -> chosen group -> ICM therefore requires a fresh group choice; a hidden old result cannot reappear. Clicking the already-selected class does not count as a class change.
- The duplicated upper-left `switchNonvalidated` block was removed from active HTML/rendering. All five existing caveats remain once in the right-hand Safety note. The unchanged product-identification/brand-governance text is directly below each class's group choices, with only the active class's note visible. The unchanged allergy-evaluation sentence is bold within the Safety note, with no underline/link appearance or wording/strength change.
- Switch layout uses explicit type/group/output grid areas and retains top-aligned, content-height output behavior. The existing narrow-screen stacking breakpoint is preserved. No F02/F05 redesign or other heading normalization was performed.

#### Source-only evidence and limits

- Only the five authorized uploaded ESUR PDFs were used for Medical/terminology review; no external Medical research or inferred rule filled a source gap.
- **PC-AKI EN — DIRECTLY SUPPORTED:** official ESUR Version 10.0 English, Section B heading/definition, printed p. 17 (PDF p. 18), identifies post-contrast acute kidney injury and PC-AKI. The added minimal-tooltip expansion is exactly `post-contrast acute kidney injury`.
- **PC-AKI DE — DIRECTLY SUPPORTED:** official German ESUR Version 10.0, Section B heading, printed p. 27 (PDF p. 14, right-hand page), independently identifies `Kontrastmittel-assoziierte akute Nierenschädigung` and PC-AKI. The added DE tooltip uses exactly `Kontrastmittel-assoziierte akute Nierenschädigung`; it was not reconstructed from English. This explicit Product Owner authorization supersedes the earlier PC-AKI exclusion for this tooltip only. CA-AKI expansions and every other abbreviation remain unchanged, as do the underlying Practice Changes card and visible `PC-AKI → CA-AKI` phrase.
- **Existing Switch emphasis — source supported:** 2025 Part 2 (`330_2025_Article_11676.pdf`), abstract, printed p. 6811 (PDF p. 1), states that the best option is to choose an alternative based on the results of an allergy evaluation; the allergy-evaluation discussion at printed p. 6817 (PDF p. 7) supplies supporting context. Existing EN `The best option is to choose an alternative based on the results of an allergy evaluation.` and DE `Die beste Option ist, eine Alternative anhand der Ergebnisse einer allergologischen Abklärung zu wählen.` are unchanged; only visual weight changed.
- **F09 evidence:** 2025 Part 2, Tryptase section, printed pp. 6812–6813 (PDF pp. 2–3), describes ideally three samples: the first as early as possible during the suspected reaction, the second 1–2 h after the first but no later than 4 h after reaction onset, and the third >24 h after all signs/symptoms have subsided as baseline. It states: `An acute-over-baseline elevation of tryptase levels of at least 2 ng/mL + (1.2 × baseline tryptase level) during or within 4 h after symptoms is suggestive of an IHR`.
- Additional authorized timing references were checked separately: Part 2 Table 2, printed p. 6818 (PDF p. 8); Part 1 Table 3, printed pp. 6805–6806 (PDF pp. 8–9); 2025 booklet pp. 8–9, 11 and the documentation form p. 34; 2018 EN A.1.2.3, printed p. 10 (PDF p. 11), and form printed p. 37 (PDF p. 38); official 2018 DE A.1.2.3, printed p. 18 (PDF p. 10), and form printed p. 48 (PDF p. 25). Relevant tryptase occurrences and their context across all five PDFs were reviewed.
- **F09 source gap:** no explicit preferred-single-acute-sample rule was found instructing use of the first, second, highest, separate assessment of both, or another specified selection rule when both acute samples are available. Selection of one preferred acute sample is **`NOT SUPPORTED BY THE AUTHORIZED ESUR SOURCES`**. Sampling guidance and the acute-over-baseline formula do not themselves resolve this selection question. The calculator, formula, inputs and explanatory UI remain unchanged; no new tooltip or inferred advice was added.
- **Open Human Medical Affairs question (exact):** `F09: If both recommended acute tryptase samples are available, should the tool assess both separately or which acute sample should be used for the single-value calculator? The authorized ESUR sources specify sampling times and the acute-over-baseline rule but do not explicitly specify a preferred-single-acute-sample selection rule.`

#### HSR Safety-note consistency assessment

| Module | Classification | Verified disposition |
| --- | --- | --- |
| F02 | 1 — dedicated existing Safety note | Existing Safety note and Medical text preserved. |
| F05 | 2 — safety/caveats under existing appropriate content | Emergency/local-protocol and concentration notice, general actions, warnings/escalation and dose-reference content preserved; no duplicate generic note. |
| F07 Switch | 1 — dedicated existing Safety note | All five existing caveats appear once on the right; unchanged allergy-evaluation sentence emphasized. |
| F09 | 2 — interpretation/source/input information already present | Existing sampling, interpretation and source limitations preserved; no generic note or unsupported sample-selection advice. |
| F11 NIHR | 3 for a dedicated note; 2 for existing safety information elsewhere | `nihr_safety_note` remains empty in EN/DE and its unused title is not rendered. Existing danger signs, actions, scope guard, referral and documentation information remain. No source-supported dedicated content was identified/authorized for this task; an empty key is not an instruction to invent content. |

No heading-normalization change was needed or silently introduced. A future presentation-normalization proposal must be reported before changing it; visual symmetry is not a reason to create Medical text.

#### Verification and remaining acceptance

- Static checks passed: `node --check script.js`, `node --check abbreviations.js`, `git diff --check`. Esur2 has no repository test suite/package configuration. A targeted temporary Node VM check exercised the actual Switch state handler/renderer in EN/DE, neutral entry, repeated class changes, and all nine existing group outputs; it passed. This is not a claim that the controlled Esur22 HSR test suite or independent Source-QA was rerun.
- Byte/diff guards confirmed that the existing i18n block is unchanged after excluding only the explicitly authorized three Switch state-prompt values per language; `changesLibrary`, F02 and F05 output/render content, Tryptase formula/rendering and NIHR rules are unchanged. Original Switch group/alternative rendering is unchanged after excluding its new neutral-entry guard. No other Medical wording, dose, unit, threshold, treatment instruction, source mapping or recommendation strength changed. The sole Medical terminology addition is the two verified PC-AKI expansions.
- GitHub Pages run `36491865613` for exact commit `2c01e773444ea0ee4caf3534b920da4712c9d038` completed **success**. Remote Git blobs, reviewed local bytes and the served Pages assets matched: `abbreviations.js` = `efba7646e7e4c5621e24d4f0f3a1271ca4005f78`; `index.html` = `e334b566437300b4d424f4bed70d392851ba2674`; `script.js` = `c98711ff877c9cc425d767e20e4b5dd662d38f13`; `style.css` = `e652abb7b00216b5a4949ee6aacfe8a97eb1d35b`. A transient browser load used cached old assets after deployment; completed QA below refers to the subsequently verified new deployed state, not that stale load.
- **Deployed Switch desktop EN/DE:** initial/reset neutrality; both missing-group prompts; ICM A/B/C/D/Unknown and GBCA A/B/C/Unknown outputs; return-to-ICM fresh selection; language switching and Reset all passed. Five caveats occur once; active brand note is directly below group choices; allergy-evaluation text is unchanged and has computed font weight 700 with no text decoration. At 1363 CSS px the neutral/missing-group output measured about 345 px EN / 379 px DE high; populated outputs varied with content, approximately 410–518 px EN / 445–552 px DE. In the DE Group A view the right card ended above the longer left card. No horizontal overflow was observed.
- **Deployed abbreviation desktop EN/DE:** PC-AKI and unchanged CA-AKI expansions verified by mouse click, keyboard Enter/Space, focus movement and Escape. Topic selection still works; the topic-button DOM/focus is retained, Escape closes the tooltip without focus falling to body, and keyboard reopening works. Detail-heading tooltip controls also work. The previously documented wrapped-EN-title center-click geometry persists: the element's geometric center can fall in surrounding whitespace; clicking the visible CA-AKI letters opens the tooltip correctly. No tooltip infrastructure was changed in this task.
- **Deployed regression smoke EN/DE:** F02 neutral, situation-only, severity-only and completed selection passed. F05 neutral, Moderate without a pattern, explicit Moderate pattern and stale-pattern clearing after severity changes passed. Tryptase baseline 1 / acute 4 still yields the existing 3.20 ng/mL threshold; negative-input invalid state survives language switching; Reset empties inputs and restores the default state. NIHR neutral and deliberate mild/ICM/known-culprit selection passed; no unused safety heading was introduced. Language switching and Reset remained functional.
- Browser console inspection returned 189 warning/error entries, all attributable to the Chrome extension metadata sender; none in that captured set came from the application. A separate page-error event stream was not exposed, so no broader zero-error claim is made.
- **Genuine narrow/mobile runtime QA remains pending.** The cloud browser exposes a fixed viewport with no resize/emulation capability. A local headless browser was unavailable and its browser-runtime download failed; desktop measurements and preserved responsive CSS are not substitutes for actual phone/narrow-view testing. Product Owner next action: on a phone, test Reset -> Switch -> ICM -> group -> GBCA -> group -> ICM in EN/DE, then Reset; check fresh-selection prompts, long German labels, brand-note position, compact stacked output and horizontal overflow. Review PC-AKI/CA-AKI touch behavior there as well.
- This remains **Preview / UX / technical / source-review support only**. It is **not** Human Medical Affairs approval, Regulatory approval, a new global Medical Lock, merge approval, release approval or Go Live. The explicit F09 Medical Affairs question and genuine mobile Product Owner acceptance remain open.

### F02/F05 guided-selection Preview milestone — verified after Work quota interruption (2026-09-28)

- Product Owner-authorized Preview commit: `dc1456f39e0a292f12d32cc3d7565d1471072c84` (`Guide F02 and F05 selections without automatic moderate treatment`), one commit ahead of `148635bfd551fcd5f9babac4bdb712bfdcc35d10`.
- Exact commit scope: only `index.html` (+17/-12), `script.js` (+38/-11), and `style.css` (+23/-14) changed.
- F02 now uses a real state-aware placeholder rather than a fixed CSS pseudo-element: no selection = `Select situation and severity` / `Situation und Schweregrad wählen`; situation only = `Select severity` / `Schweregrad wählen`; severity only = `Select situation` / `Situation wählen`; the existing result appears only after both existing case selections are present.
- F05 now starts neutral with `acuteSeverity = null` and `acutePattern = null`. Mild and Severe deliberately selected by the user continue to map to their single existing paths; Moderate no longer auto-selects `moderate_urticaria` and instead requires an explicit choice among the three already-existing Moderate patterns before a pattern-specific result is rendered. Changing severity clears/re-derives the pattern so a previous Moderate branch is not silently reused.
- The existing Moderate pattern controls were moved immediately after the severity controls; the existing severity-reference block remains present below the interactive choices. The F05 output card is top-aligned/content-height (`align-self: start; min-height: 0`) instead of stretching down the full left-column height.
- Independent post-commit diff review found no edits to existing Medical wording lines, doses, units, thresholds, formulas, source mappings, `changesLibrary`, `flow_titles`, `flow_bullets`, or `acute_content`. The only new EN/DE strings are the four navigation/state prompts in each language. Existing pattern labels were moved in the DOM without wording changes.
- GitHub Pages run `36417972028` for exact HEAD `dc1456f39e0a292f12d32cc3d7565d1471072c84` completed successfully.
- Work's browser session, before quota exhaustion, reported successful desktop checks for the adaptive F02 states/language switching and the core F05 neutral/Moderate-selection/back-switch paths. Because the run ended before its final report, this is recorded as partial browser QA rather than a completed full browser matrix; narrow/mobile visual acceptance remains pending.
- PR `#21` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remained open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`; neither was changed.
- This remains Preview/UX/technical QA only. It is not Source-QA approval, a new Internal Medical Lock, Human Medical Affairs approval, Regulatory approval, merge/release approval, or Go Live.
- Commit `0053b2b0a0bc92ced7c3de5672d00bbc328eb57b` adds only a standalone `prototype.html` design-prototype page; the live application files were not changed by that commit.
- Product Owner accepted the Phase-1 V2 design direction. Phase 2 was implemented in the preview sandbox at `4d54d522930d8ecfdf6fad797cbcd248039ffc82` as a presentation-only `style.css` change. `index.html` and `script.js` remained byte-identical to the pre-Phase-2 preview state; therefore `changesLibrary`, Medical strings/logic, IDs and UI-01 neutral-entry behavior were not changed by this implementation. This preview milestone is not Human Medical Affairs, Regulatory, merge or release approval.
- GitHub Pages run `36338704007` for that exact commit completed successfully. The deploy job reported environment URL `https://knoxicoke.github.io/Esur2/`.
- Phase 2B unified the visual workspace pattern across all five HSR modules in `Esur2/main`: Previous reaction, Acute management, Switch, Tryptase and NIHR now use the same compact dark workspace hierarchy with left-side context/inputs and a dominant right-side result pane where applicable. Commits `59b28cb905e8bb2f582b8b31134299c8d5c6e754` and `101828bac267e9b9ba13726485e7337fa90c0eb3` changed only `style.css`; `index.html` remained at blob `55c59c834d8c9d487bcb3fc86c5293841d33d072` and `script.js` at blob `428c801581f6074b0293f8a30d3d03a4f0477946`. Therefore Medical strings, `changesLibrary`, Medical IDs, calculations and pathway logic were not changed by Phase 2B. GitHub Pages run `36339920349` for final Phase-2B HEAD `101828bac267e9b9ba13726485e7337fa90c0eb3` completed successfully.
- That preview combines the `Esur22` application baseline `1ebbe97b555673dd59c5c708532d39040291c303`, Draft PR `#21`, and Draft PR `#22`.
- `Esur2/main` may intentionally contain unmerged draft content so the Product Owner can inspect the whole product in one browser build.
- Visibility in `Esur2` is **not** evidence of Source QA, Internal Medical Lock, Human Medical Affairs approval, Regulatory approval, technical validation, merge approval, release, conformity, or Go Live.
- Design experiments and accepted visual-design work remain in `KnoxiCoke/Esur2/main`. Per Product Owner decision on 2026-09-27, the Phase-2 design must **not** be transferred back to `KnoxiCoke/Esur22`; no UI/design PR in `Esur22` is authorized. A future transfer would require a new explicit Product Owner authorization.
- Medical strings, medical logic, doses, thresholds, pathways, source mappings and formal approvals remain governed in `Esur22`.

## Pull requests

- `#12` — modularization; open Draft, not merged. R1–R2M and the recorded earlier integration milestones were technically verified historically. The branch is now behind the current application baseline and must be reconciled/reverified before any merge.
- `#14` — Extravasation; merged into `main` as `9bd716cc23dd4457c89f6be186a94e5e0418c8a5`.
- `#15` — Laboratory Interference; merged into `main` as `179d58b73a7798e06a1573211fd0ed594d7acdd2`.
- `#16` — `publication_structure`; merged into `main` as `6a53eb6590b7b9db3db728c8ed4aae9fecc7331d`.
- `#17` — `dialysis_refinement`; merged into `main` as `912d67e5d932f695197118f568b96c4770b23f2f`.
- `#18` — `new_clinical_scenarios`; merged into `main` as `ef74c4a8843b36316a0a181d37776369cb2d51bd`.
- `#19` — `other_reorganized_topics`; merged into `main` as `a6bf6a144f8e78c3395849d65c5681d843e58b83`.
- `#20` — source-locator provenance only; merged into `main` as `1ebbe97b555673dd59c5c708532d39040291c303`.
- `#21` — revised `hypersensitivity` and `ca_aki_terminology` EN/DE Practice Changes objects; open Draft at `b388923110abe828fea6de469e71a5dd7a255880`, not merged. Independent source QA: PASS. No new Internal Medical Lock and no Human Medical Affairs sign-off.
- `#22` — UI-01 neutral case entry; open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`, not merged. F02 and F11 start without preselected case characteristics. Medical strings/rules are unchanged by the UI-01 implementation. The old NIHR regressions were updated to make the newly required case selections explicit rather than relying on historical defaults; `FORB_05` was strengthened so an empty output cannot pass vacuously. Official HSR Regression run `36337880603` succeeded: `75/75 passed`. PR `#22` is now **TECHNICALLY VERIFIED for UI-01**, but remains Draft and is not Medical/Regulatory approval or merge authorization.
- [#23](https://github.com/KnoxiCoke/Esur22/pull/23) — F09 technical fixes and CI runner pin. Open Draft at `fde73dfe022003f7764318acdd1a526c49ae43a2`. Official HSR Regression passed 93/93. See the F09 verification record under Regression protection. The controlled application on main remains unchanged.
- `#13` — separate Laboratory Interference Draft, open at `8996ee5eebb21996444e4a300f7514c1e7758701`. Its EN/DE card objects match the later merged content; check the remaining smoke-test dependency before disposition. Do not close or merge automatically.
- `#11` — earlier HSR Draft, open at `87655d75e6a75812cf643dbd3539b78e8ffb004a`. It contains distinct deferred HSR overlay content; inventory and decide its disposition separately. Do not merge automatically.
- `#4` — earlier HSR terminology PR, open at `125c5a909715cdfe6bd98e2ae5e3d6558ada86c3`. Its NIHR labels/brand mapping remain distinct; resolve that mapping before disposition. Do not close or merge automatically.

## Local worktree caution

Per Product Owner report, the original Windows worktree `C:\Users\stroj\Documents\GitHub\Esur22` most recently contained eight uncommitted changes of unresolved origin. Do not automatically discard, overwrite, stash or commit them. Check the current status again before any future work in that directory; this report does not establish its present state.

## Medical status

The five HSR modules have completed the current manual source/Q&A review pass in EN/DE:

- Previous reaction — reviewed
- Acute management — reviewed
- Switch — reviewed
- Tryptase — reviewed
- NIHR — reviewed

This does **not** mean final Medical Affairs approval or medical validation.

Review layers must remain distinct:

- **Source QA** checks whether EN/DE statements are supported by the authorized sources. A PASS is a source finding, not approval of the wording.
- **Internal Medical Lock** fixes exact reviewed wording for implementation under the project workflow. It is not Human Medical Affairs sign-off.
- **Human Medical Affairs** provides the human medical confirmation/correction of clinical correctness, applicability, limits and prerequisites. This sign-off is still pending.

### MED-01 Medical Review Pack

A compact Human Medical Affairs review pack now exists for the five patient-specific modules:

- F02 Previous reaction
- F05 Acute management
- F07 Switch
- F09 Tryptase Rule
- F11 NIHR Check

The original MED-01 pack used existing project source mappings without a new source audit. **Revision 2** (`MED-01-Medical-Review-Pack-v2-Esur22-1ebbe97.docx`) now incorporates the independently re-checked source-locator/review-question clarifications from the blind audit: F02 adds Part 2 Fig. 1 and explicitly asks Human Medical Affairs about known/unknown culprit gating; F05 adds Part 1 Fig. 2 and explicitly asks Human Medical Affairs to resolve the adult-population boundary; F09 remains source-separated without a manufactured conflict. Each module still asks Human Medical Affairs for `CONFIRM`, `CHANGE` or `NOT APPLICABLE` plus comments, followed by common Medical questions. PR `#21` is a separate Medical package and is not part of the MED-01 baseline.

#### MED-01 Revision 3 — reconstructed Word review pack archived (2026-10-15)

- **Controlled archive:** [`MED-01-Medical-Review-Pack-V3-ESUR-2026-10-15.docx`](docs/medical/MED-01-Medical-Review-Pack-V3-ESUR-2026-10-15.docx) is stored as a byte-for-byte unchanged Word file in `KnoxiCoke/Esur22/main`, under `docs/medical/MED-01-Medical-Review-Pack-V3-ESUR-2026-10-15.docx`. Git blob SHA `2fa917a37b1855175ceb2ee1110c99229114d029`; file size **48,824 bytes**; SHA-256 `bb59d925d71d8fcf76ed81185fcf270764e99ea27c2c769d0423d48d8bb76376`.
- **Provenance:** This is a **reconstructed and updated V3** created 2026-10-15 from the available original MED-01 Word review pack, independently documented V2 changes recorded in this authoritative `PROJECT_STATE.md`, the authorized ESUR 2025 PDFs and the later F11 focused source-review finding. The historical V2 DOCX source file itself was not available for a byte-for-byte V2-to-V3 comparison. Do **not** call V3 an original or exact copy of the missing V2.
- **Scope:** Medical Affairs decision/review dossier for F02 Previous reaction, F05 Acute management, F07 Switch, F09 Tryptase Rule and F11 NIHR Check, including F02 known/unknown culprit question and Part 2 Figure 1 locator, F05 adult-use boundary and Part 1 Figure 2 locator, F09 sample/timing decision questions, and the 2026-10-15 F11 Table 2/Figure 4 conditional-wording and administration-step adjudication. V3 should be read together with the current `PROJECT_STATE.md` because later state updates may postdate the document.
- **Approval boundary:** **DRAFT / READY FOR HUMAN MEDICAL AFFAIRS REVIEW ONLY**. Archiving does not establish new Medical Source-QA PASS, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory assessment, controlled application merge, release or Go Live. The recorded F11 issue remains **HUMAN MEDICAL AFFAIRS DECISION PENDING** and no medical app strings or pathways were modified. No PR #21/#22 contents were approved or merged.
- **Archive action:** GitHub documentation/binary archive only; this is not a modification of `Esur22` application source or the `Esur2` preview. The Product Owner also requested permanent retention of this V3 file to avoid losing review materials.
- **Next action:** Provide the archived review draft and exact source pages to the authorized Human Medical Affairs reviewer. Collect a documented `CONFIRM / CHANGE / NOT APPLICABLE / REVIEW REQUIRED` decision per module and the specific F11 source-condition questions; record the signed outcome in `PROJECT_STATE.md` before any separately authorized Medical UI changes.

#### MED-01 Revision 4 — Product Owner-accepted review draft, archived and byte-verified (2026-12-12)

- **Authorization:** Product Owner explicitly accepted the four supplied V4 DOCX files as a draft for Human Medical Affairs review and authorized only their unchanged archive in `Esur22/main/docs/medical/`, SHA-256 verification, and this subsequent PROJECT_STATE update. No Medical application, code, PR, release or approval changes were authorized.
- **Archive commit:** `db13b35c6eeeeda2706eda78e5073dbbcdca10f2`, parent `17d7c20624ef80914dce141360df6c84969c24d1`, tree `60f8ec577fdcfa28620621cbc2fbeb0bfe094c91`. Remote tree/diff verified exactly four added DOCX files; all previously tracked files unchanged. The four originals were recovered losslessly from the Product Owner-uploaded transport file and matched the original uploaded DOCX bytes locally. All four were fetched again from the remote commit and independently SHA-256 checked against the original values.

| Archived original (relative to repository root) | Bytes | SHA-256 | Git blob SHA |
|---|---:|---|---|
| [MED-01-Medical-Review-Pack-V4-ESUR-2026-12-12.docx](docs/medical/MED-01-Medical-Review-Pack-V4-ESUR-2026-12-12.docx) | 54809 | `e13fa19948a8ed3c3bd085c887158e25901f6827ceac8a2635e334f32411f5ac` | `b1aad10b1c38dd4afda3cbd4fad87132db004307` |
| [MED-01-Entscheidungsbogen-V4-ESUR-2026-12-12.docx](docs/medical/MED-01-Entscheidungsbogen-V4-ESUR-2026-12-12.docx) | 44175 | `a15144cf1f1a8708424dc81d8bfc88b6254c39a910907b33fab1f85f13e1ebdf` | `31fcb6b4abd2d2e7f05c917d39f24a7ada3a6b9b` |
| [MED-01-QA-Register-V4-ESUR-2026-12-12.docx](docs/medical/MED-01-QA-Register-V4-ESUR-2026-12-12.docx) | 47322 | `e22d640dbf1e80b90a0d4f892ccb688d5c0085c917824ed45b2f8987959742ad` | `03b27ff25060a6be2c6a0784c25c5652a717cba6` |
| [MED-01-Begleitmail-V4-ESUR-2026-12-12.docx](docs/medical/MED-01-Begleitmail-V4-ESUR-2026-12-12.docx) | 39239 | `cf8f256e4edf4a202d86bc2cf55af70b99fe7dbe9ad0b43be91b15aadd16dee5` | `c3db4141682d798a84964e9e79a2abd00ba7a3b1` |

- **V3 retention:** the archived reconstructed V3 remains unchanged: 48,824 bytes, blob `2fa917a37b1855175ceb2ee1110c99229114d029`, SHA-256 `bb59d925d71d8fcf76ed81185fcf270764e99ea27c2c769d0423d48d8bb76376`; independently re-fetched and verified.
- **V4 scope and evidence:** targeted revision of reconstructed V3; the four supplied documents comprise a 10-page review pack, 3-page decision form, 5-page QA register and 1-page cover email draft. The QA register reports preservation of 13 original module questions, verification of 17 source locators, correction of F05 Part 1 Figure 2 to printed p. 6803 / PDF p. 6, and a total of 20 decision IDs including two new questions (F05-D and F11-D). The Product Owner accepted the package for review only after targeted document consistency and source spot-checks; no full independent repeat of all 17 source checks, V3-to-V4 audit or technical validation is claimed by this archive action. Technical F09 defects remain distinct from the unresolved Medical sampling question.
- **Verified refs:** controlled application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`; Esur2/main remains `188dd11f101f3d50ec9cac9095a93007876768be`; PR #21 remains open Draft at `b388923110abe828fea6de469e71a5dd7a255880` and PR #22 remains open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`. This archive does not change the application baseline.
- **Current status:** MED-01 V4 is the current Product Owner-accepted `DRAFT — FOR HUMAN MEDICAL AFFAIRS REVIEW ONLY`; V2/V3 records are historical. Human Medical Affairs review/sign-off remains PENDING; no new Source-QA PASS, Internal Medical Lock, Regulatory qualification, technical validation, merge approval, release or Go Live. PR #21 remains a separate Medical package; PR #22 remains Draft. No email was sent as part of this action.
- **Exact next action:** Product Owner forwards V4 review pack, decision form and QA register to authorized Human Medical Affairs using the prepared email draft, providing the authorized original 2025 sources and clearly versioned controlled application evidence/access (Preview separately identified). Request a documented response per decision ID. Record the actual human decisions in PROJECT_STATE before any separately authorized Medical implementation. The F09 technical integration requires separate explicit authorization.

#### Independent blind audit — Gemini, 2026-09-27

A read-only independent blind source audit was run against the MED-01 pack using only the authorized 2025 ESUR sources for the five modules. Gemini had no live GitHub access; ChatGPT subsequently re-verified the live Esur22 state and independently reconciled the reported findings against the authorized sources.

- Overall third-review result: **SOURCE-CONCORDANT WITH FINDINGS**; no item was identified as `NOT SUPPORTED BY THE AUTHORIZED ESUR SOURCES` or `CONTRADICTED BY SOURCE`.
- F02: source-locator coverage should include Part 2 Fig. 1 in addition to Table 2. The source text states that routine premedication is not recommended and that premedication is optional in emergency situations where an unidentified culprit CM led to a severe HR. The current F02 UI has no explicit culprit-known/unknown input; its severe-emergency output includes the source limitation in explanatory text and conditions alternative-CM wording on a known culprit. Whether an explicit culprit-known/unknown case gate is required remains **Human Medical Affairs review required** rather than an automatically authorized Medical/code change.
- F05: Part 1 / Table 3 is explicitly for immediate/acute hypersensitivity reactions **in adults**. MED-01 already records that age/weight are not captured and already asks Medical which patients/prerequisites are permitted; Human Medical Affairs should explicitly resolve the adult-use boundary. Add Part 1 Fig. 2 as a more precise reaction-pattern locator alongside Table 3.
- F07: no new hard source issue identified by the blind audit.
- F09: the blind report's proposed "source conflict" between `within 4 h`, `1–4 h`, `ideally 1–2 h`, and the detailed three-sample sequence was **not confirmed as a contradiction**. The authorized sources present different levels of detail that can coexist: Part 1 gives an acute-management "ideally 1–2 h" statement; Part 2 requires moderate/severe IHR measurement within 1–4 h and gives the detailed three-sample sequence; the booklet says within 4 h. MED-01 already keeps these source statements separate and asks Medical to define the prerequisites for using real values. No automatic harmonization is authorized.
- F11: no new hard source issue identified by the blind audit.
- Human Medical Affairs sign-off remains pending. This blind audit is source QA support only and does not create an Internal Medical Lock, Medical Affairs approval, Regulatory approval, merge authorization or Go Live status.

### Known medical/source clarifications

1. Part 1 literally contains a hypotension positioning rule involving prone positioning / raising the legs. It is intentionally not implemented in the UI and remains `MEDICAL CLARIFICATION REQUIRED`.
2. The published acute source states salbutamol nebulization `2.5–5 µg`. The UI currently preserves the published unit and the item remains flagged for medical verification.

### Practice Changes 2018 → 2025

- Remains in the application as an informational/work-aid tab.
- All nine prior card-level workflows were completed under their accepted processes through merged PRs `#14`–`#19`.
- Draft PR `#21` proposes revised wording for `hypersensitivity` and `ca_aki_terminology`. That revision has independent source-QA PASS only; it has no new Internal Medical Lock and no Human Medical Affairs sign-off.
- Human Medical Affairs sign-off remains outstanding for the overall Practice Changes content.

Card status:

- `hypersensitivity` — existing `main` wording completed/verified under the accepted prior workflow; revised EN/DE wording in Draft PR `#21`: source-QA PASS only.
- `ca_aki_terminology` — existing `main` wording completed/verified under the accepted prior workflow (`STANDARD_AUDIT`); revised EN/DE wording in Draft PR `#21`: source-QA PASS only.
- `waiting_times` — `BLIND_REQUIRED`; source-audited / Medical-Locked / technically verified at `dc8cd213d9329bcf49313544bb6cc51972ee5ebf`; Human Medical Affairs sign-off pending.
- `extravasation` — source-audited / Medical-Locked / independently challenged; merged via `#14`; Human Medical Affairs sign-off pending.
- `laboratory_interference` — source-audited / Medical-Locked / independently challenged; merged via `#15`; Human Medical Affairs sign-off pending.
- `publication_structure`, `dialysis_refinement`, `new_clinical_scenarios`, `other_reorganized_topics` — card workflows completed and merged through `#16`–`#19`; Human Medical Affairs sign-off pending.

The completed `waiting_times` workflow includes the Grok blind source pass, Work primary source audit, Grok challenge, ChatGPT exact EN/DE Medical Lock, Codex exact implementation, independent patch/scope verification, remote implementation verification and official GitHub CI verification.

The independently verified PR `#12` Medical integration code commit `0cba0542fef7b590bcbf5fa588088728bc78dc1b` copied both merged EN/DE Medical card objects from `main` without rewriting them. All 18 EN/DE Practice Changes objects were compared against the intended branch versions; the other three audited branch cards remained unchanged. The accompanying smoke-test change replaced a search token that the updated Laboratory Interference card no longer contains. These are content-integrity and software-test findings, not a new source audit or Medical Affairs approval.

### Practice Changes audit governance

- Audit classes are `BLIND_REQUIRED` and `STANDARD_AUDIT`; they are workflow classes and are **not** the Practice Changes UI `level`.
- Any audit trigger makes a card automatically `BLIND_REQUIRED`. Triggers include numbers/time windows/thresholds/doses; strong recommendation language such as `DO NOT`, `avoid`, `must` or equivalent; severity-specific pathways; elective/emergency splits; population-specific rules; switch/avoidance rules; source conflicts; EN↔DE meaning/strength differences; or 2018→2025 claims of clinical change.
- If classification is disputed or unclear, use `BLIND_REQUIRED`. `STANDARD_AUDIT` is allowed only when no trigger is present.
- For `BLIND_REQUIRED`, Grok performs a blind source pass before seeing the Work audit, then challenges the Work audit afterwards. Grok is reviewer only: it does not write the Medical Lock and does not implement.
- Work performs the structured primary source audit. ChatGPT independently reviews the sources and writes the exact EN/DE Medical Lock. Codex implements only that Lock.
- Final post-implementation verification is a yes/no check against the Lock, scope, tests and remote HEAD; it must not rewrite or “improve” Medical wording.
- Bruno is Product Owner: he decides work order, start/pause, product scope, authorized source set and when material is handed to Medical Affairs. He does not decide Medical claim correctness, recommendation strength, population applicability or audit-class disputes.
- Human Medical Affairs sign-off is required before claiming a Medical Freeze/final medical approval. The separately authorized card-only merges `#14`–`#19` occurred while that sign-off remained pending; those merges do not constitute Medical Affairs approval. PR `#20` changed source-locator provenance only. PRs `#21` and `#22` remain Draft.
- `hypersensitivity` and `ca_aki_terminology` are completed under the accepted prior workflow and are not to be rolled back solely because this governance was introduced later. `ca_aki_terminology` is `STANDARD_AUDIT`.
- Historical Practice Changes code HEAD before the earlier docs-only governance update: `fa9dd1ec814aec83b5ca9acd012b52b0fe453e62`.

### Future versioned content architecture

After the 2025 Medical content has completed its source audit and Content Freeze, introduce a separately scoped `VERSIONED_CONTENT_ARCHITECTURE`. Audited ESUR guideline releases should become immutable versioned content packages referenced through a single manifest `currentVersionId`; historical guidance must not be overwritten. Stable topic and claim identifiers plus audited change events should support both “current guidance” and “what changed since the previous ESUR version.” The initial 2018 package must remain limited to the content required by audited 2018→2025 change events and must not expand into a second full Version 10 medical audit. `medicalAffairsStatus` is traceability metadata only, not an application lock. This architecture is not authorized for implementation before the 2025 Content Freeze.


### Future product candidate — DOC-01 Documents & Templates (Product Owner decision, 2026-09-29)

- The Product Owner wants the product roadmap to retain a small **Documents & Templates** area as a future usability feature. This is a recorded product candidate only; it is **not** authorization to implement downloads, generate production documents, change Medical content, or add patient-data handling.
- Authorized 2025 source basis already exists in `Guidelines-2025-ESUR-vf.pdf`, section **Questionnaires and Letters**:
  - example letter for the patient to take to an allergy consultation (printed pp. 34–35);
  - questionnaire for intravascular iodine-based contrast media administration to be completed by the referring clinician (printed pp. 36–38);
  - questionnaire for intravascular gadolinium-based contrast agent administration to be completed by the referring clinician (printed pp. 39–40).
- The allergy-consultation example contains structured fields including patient/date, examination, contrast-agent type/name, dose, route, time to symptom onset, symptom description, Ring & Messmer grade, treatment, outcome, tryptase testing/results and previous contrast-agent reaction, and asks the allergy consultation to categorize the reaction, assess cross-reactivity and identify a safer future alternative.
- Initial product concept for a compact `Documents & Templates` area:
  1. **Allergy consultation referral / Allergologie-Überweisung**
  2. **Contrast-agent reaction documentation sheet / Dokumentation KM-Reaktion**
  3. **ICM pre-administration questionnaire / ICM-Fragebogen**
  4. **GBCA pre-administration questionnaire / GBCA-Fragebogen**
  Presentation concept: small utility area rather than a new large clinical tab; EN/DE; PDF first, with editable document formats considered later.
- A reaction-documentation sheet may be derived only from source-supported ESUR documentation fields and requirements; it must not add clinical questions, thresholds, classifications or advice from model knowledge. Initial concept is a one-page structured form suitable for print or local document systems.
- A later **Extravasation documentation** template is a separate Phase-2 candidate. The authorized 2025 booklet states that moderate/severe cases may need radiographic documentation and that extravasation should be recorded as a complication in the radiology report and local incident-reporting system. This candidate requires its own source audit before drafting.
- Initial privacy/product boundary: do **not** design persistent patient-data storage or automatic clinical pre-filling as part of DOC-01. Any future patient-data workflow requires separate privacy, security, Regulatory and intended-purpose review.
- EN/DE governance: the authorized 2025 source set contains the English 2025 booklet but no official German 2025 guideline. Any DE template must therefore be treated as a controlled translation of source-supported content, with recommendation strength and field meaning preserved; it must not be presented as an official ESUR German 2025 form.
- **DOC-01 source audit is now completed as a source-review milestone; see the independent-review subsection below.** No implementation, production download file, Medical Lock or patient-data workflow is authorized by that audit.
- Publication/redistribution format and branding/licensing are not decided by this product note and should be checked before shipping copied or adapted source documents.


#### DOC-01 source audit — independent ChatGPT review + Grok blind pass (2026-09-29)

- Scope remained **SOURCE AUDIT ONLY**. No Esur2 code, production PDF/DOCX, patient-data workflow, PR, merge or release change was made.
- Live refs before this milestone were re-verified: `Esur2/main` = `2c01e773444ea0ee4caf3534b920da4712c9d038`; `Esur22/main` = `ccd8d4c83f3661d609e2bad980f64e91062e9143`.
- ChatGPT independently re-checked the authorized 2025 booklet, HSR Part 1 and HSR Part 2; the official 2018 German guideline was used only as a terminology cross-check. Grok then provided a blind field-level source audit without implementation or GitHub writes. The two reviews agree on the core document classification below.
- **D01 Allergy consultation referral — SOURCE-NATIVE FORM.** The 2025 booklet pp. 34–35 contains an official example letter with patient/DOB, reaction date, examination, contrast-agent category/name, dose, route, onset timing, symptom description, Ring & Messmer grading grid, treatment, outcome, tryptase fields, previous contrast reaction, consultation purpose and signature/details block.
- **D02 Contrast-agent reaction documentation sheet — SOURCE-DERIVED FORM, not an official ESUR blank form.** Its defensible source basis is the 2025 booklet HSR documentation section (printed p. 10) and Part 1 documentation section/Table 3: location/date/time, specific agent, dose including volume/concentration, reaction type/severity, symptoms and vital signs, first-symptom timing/evolution, treatment/response, allergy-specialist telephone consultation, follow-up and referral advice. If created, it must be identified as an ESUR-derived template rather than an official ESUR form.
- **D03 ICM pre-administration questionnaire — SOURCE-NATIVE FORM.** The 2025 booklet pp. 36–38 contains the official questionnaire, including HSR/asthma screening, kidney-risk questions, diabetes/metformin, creatinine timing, eGFR thresholds/pathways, hydration, medication statements, scheduled-procedure recommendations and the 24-hour laboratory-interference notice.
- **D04 GBCA pre-administration questionnaire — SOURCE-NATIVE FORM.** The 2025 booklet pp. 39–40 contains the official questionnaire, including HSR/asthma screening, the statement that serum creatinine measurement is no longer required, dialysis status/days and scheduled-procedure recommendations.
- **D05 Extravasation documentation — NOT YET SOURCE-SUFFICIENT AS A NAMED FORM.** The 2025 booklet supports radiographic documentation in moderate/severe cases, documentation in the radiology report and local incident system, patient information and follow-up where necessary, but does not provide an official blank extravasation form.
- **Important source-adjudication refinements to the blind audit:**
  - The general HSR EHR documentation list should not be called universally “mandatory” without qualification. The 2025 booklet instructs responsible clinicians/specialists to ensure accurate EHR documentation, while Part 1 says this is highly recommended. A separate Part 2 statement makes detailed culprit-agent/severity documentation including a grading scheme mandatory in the referral/allergy-assessment context.
  - The booklet p. 33 statement that CA-AKI, metformin and NSF guidance are “currently being updated” is a **source-status caution**, not by itself a contradiction. Review-required differences arise from specific wording/scope differences between the printed D03/D04 forms and the detailed chapters.
  - D01 tryptase form fields versus the more detailed 2025 tryptase sampling guidance are **different source layers / levels of detail** and must not be silently harmonized. Treat any proposed modernization of the letter as Medical review required rather than assuming a contradiction.
  - “Pulse” versus “heart rate” in booklet/Table 3 versus Part 1 narrative is a terminology variance, not by itself a substantive clinical conflict.
- **Highest-risk source differences before production drafting:**
  - D03 says creatinine must be available within 3 months in risk patients, while the CA-AKI chapter distinguishes within 7 days for acute disease/acute deterioration/inpatients versus within 3 months for other patients.
  - D03 prints eGFR thresholds in `ml/min` and an intra-arterial <45 pathway without the detailed chapter's `ml/min/1.73 m²` and first-pass qualifier.
  - D03's metformin instruction is narrower than the separate metformin chapter.
  - D04 must not inherit D03 renal/metformin questions or additional NSF/dialysis logic that is not printed on the D04 form.
- **EN/DE:** there is no authorized official German 2025 guideline in the source set. Future German DOC-01 content is controlled translation only (`SUPPORTED — TRANSLATION`), with 2018 DE used solely for terminology cross-check. It must not be presented as an official German ESUR 2025 form.
- **Unsupported / not authorized for DOC-01:** automatic symptom-to-severity classification, referral eligibility engine, treatment suggestions, automatic safer-agent selection, added allergy/lab tests, automatic F02/F05 import, persistent patient-data storage, invented consent/legal wording, or silent harmonization of form fields with other source sections.
- **Publication / redistribution:** `PUBLICATION / REDISTRIBUTION RIGHTS — NOT ESTABLISHED BY THE AUTHORIZED MEDICAL SOURCES`. ESUR branding/logo use, verbatim redistribution and adaptation permissions require separate Legal/permissions review.
- **Grok post-audit challenge / reconciliation:** after reviewing ChatGPT's four source-adjudication refinements, Grok accepted all four: (1) the general EHR documentation list is not universally labelled mandatory; (2) p. 33 `currently being updated` is a source-status caution rather than an automatic contradiction; (3) D01 tryptase letter fields and the more detailed sampling guidance are separate source layers that must not be silently harmonized; and (4) `pulse` versus `heart rate` is a terminology variance rather than a substantive conflict. No remaining disagreement on the D01–D05 product classification was reported.
- **Product Owner acceptance — DOC-01 Mockup V2 (2026-09-29): ACCEPTED AS CONCEPT ONLY.** The accepted non-production structure is a compact Documents & Templates utility, not a third clinical main tab. Internal governance badges remain mockup-only; normal users should later see document purpose, provenance and release status rather than internal labels. Open-card previews may show only source locator, status line and audited section headings plus a source-mapping placeholder and locked PDF/editable-document actions. They must not become pseudo-forms: no rewritten source sentences, doses, eGFR thresholds, reconstructed Ring & Messmer grid, patient-data editor, F02/F05 prefill/import, or production download files. D01 must remain just as download-locked as the other cards despite being source-native; D02 remains explicitly ESUR-derived; D03 visibly retains source-adjudication review; D04 stays separate and must not inherit D03 renal/metformin content. D05 remains a later candidate only. Wall-poster concepts are explicitly outside DOC-01 and were **not authorized or recorded by this acceptance**.
- **Status:** DOC-01 is now **SOURCE-AUDITED FOR PRODUCT PLANNING**, but is **not Medical-Locked, not Human Medical Affairs approved, not Regulatory assessed and not implementation-ready**.
- **Current DOC-01 next-step status after Product Owner V2 acceptance:** no further DOC-01 implementation is authorized by this acceptance alone. Any move toward production documents/downloads requires a separately authorized follow-up covering the unresolved D03/D04 source-adjudication points, controlled DE wording, Medical review and publication/redistribution permissions. Patient-data handling remains out of scope unless separately reviewed and authorized.

### Future product candidates — POSTER-01 / POSTER-02 wall posters (Product Owner decision, 2026-09-29)

- This is a **separate product-candidate package from DOC-01 Documents & Templates**. It does not change DOC-01 scope or status.
- **POSTER-01 — Acute HSR Management:** future printable wall poster for radiology departments, intended for rapid orientation during an acute contrast-agent hypersensitivity reaction without requiring the digital tool. Candidate source scope: authorized 2025 HSR booklet material for acute management plus HSR Part 1.
- **POSTER-02 — Previous HSR / Next Examination:** future printable wall poster for radiology departments, intended for rapid orientation when planning a subsequent contrast-enhanced examination after a previous hypersensitivity reaction. Candidate source scope: authorized 2025 prevention material plus HSR Part 2.
- **PRODUCT CANDIDATE ONLY.** No production PDF, Esur2 implementation, Medical Affairs approval, Regulatory approval, merge/release approval or Go Live follows from this entry. Branding/logo use is not authorized by this entry.
- Before any poster wording or layout can be locked, every Medical field and decision branch requires a **blind source audit** against the authorized 2025 ESUR sources. Poster content must not become a third independent Medical pathway beside the controlled modules and sources.
- The traffic-light concept may be used only as a **presentation layer for the existing ACR Mild / Moderate / Severe categories**. It must not introduce a new symptom score, automatic symptom-to-severity algorithm, or independent Medical classification.
- Layout may reserve space for source-supported emergency doses, but dose content is **not Human Medical Affairs approved** by this product-candidate decision and must remain subject to the same source audit and Human Medical Affairs review as other Medical content.
- The authorized source wording for hypotension, including `prone position, raise legs`, must **not** be silently corrected, normalized, or reinterpreted during poster drafting. Any unresolved source oddity or clarification remains explicit.
- Previously generated AI poster images/mockups are **design exploration only and are not a Medical/content baseline**.
- Preferred traceability table for the poster audit:
  `ID | Poster location | Candidate wording/logic | Source | Page | Section/Table/Figure | Source basis | Transformation | Status`
- EN Medical wording should be source-locked first; any DE poster text is a controlled translation unless an independently authorized German source exists for the exact claim. Translation must preserve recommendation strength and logic.
- No poster audit, final wording, design lock, PDF generation or Preview implementation is authorized merely by this state entry.

#### POSTER-01 / POSTER-02 blind 2025 source audit — candidate planning (2026-09-29)

- Product Owner separately authorized a source-only blind audit after the product-candidate entry. The independent EN matrix was built directly from the supplied full 2025 ESUR booklet, HSR Part 1 and HSR Part 2 PDFs, without adopting earlier AI poster imagery or F02/F05 wording as baseline. Persistent artifact: `/ESUR/POSTER-01-02-blind-source-audit-EN.md` (85 POSTER-01 and 95 POSTER-02 trace rows, source-page locators, conflict register Q01–Q14 and a proposed EN content architecture).
- POSTER-01 inventory covers ACR Mild/Moderate/Severe examples and the Part 1 Table 1 instruction to use the most intense symptom; general/positioning/response-team rules; separate severe/arrest, three distinct Moderate patterns, Mild, aftercare, documentation and a possible NIHR secondary strip. POSTER-02 inventory covers common prevention/allergy principles, Mild/Moderate/Severe previous IHR with elective/emergency splits, the severe-emergency-only `consider` premedication protocol and IV equivalents, distinct NIHR/SCAR branches, danger signs, cross-reactivity limitations, and tryptase/allergy timing.
- **Critical held items:** the booklet and Part 1 Table 3 both print `prone position, raise legs` for hypotension; the supplied sources consistently print nebulised salbutamol `2.5–5 µg` in 3 mL saline (a potentially consequential source-unit anomaly, **not** a documented disagreement between the sources); Part 1 Table 3's optional acute corticosteroid contrasts with its narrative saying corticosteroids have no acute-management role; acute tryptase strength/timing/population differs across booklet, Part 1 and Part 2; and booklet versus Part 1 discharge wording after a greater non-life-threatening reaction differs. The matrix preserves wording, does not substitute external dose knowledge and does not permit held fields to become poster commands. Additional questions include figure-versus-table detail, sedating H1 driving, prior-IHR baseline tryptase, NIHR figure-versus-table completeness, SCAR test timing, empirical-switching limitations and A3 NIHR density.
- Audit disposition: **SOURCE-AUDITED FOR CANDIDATE PLANNING ONLY**. No final EN Medical wording lock, DE translation, Human Medical Affairs sign-off, Regulatory assessment, production PDF, design approval, Esur2 change, PR change, merge/release approval or Go Live. An A3 non-production layout prototype may follow only with audited EN fields, explicit unresolved placeholders, and no Medical wording changes or held dose/position instructions as usable clinical commands.
- At the pre-write check, `Esur22/main` was `1fe937174321f7ff115c7633590dff10c9add14a`; `Esur2/main` remained `2c01e773444ea0ee4caf3534b920da4712c9d038`; PR `#21` and `#22` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880` and `969af23b108e49d5794c1d65f95b862b9dfebf04`. This update changes only PROJECT_STATE.md; no application code is touched.

## Plan snapshot

- Engineering: R1–R2M modularization and the earlier Medical-card integration milestones on PR `#12` are historical VERIFIED milestones. PR `#12` is behind the current application baseline after `#16`–`#20` and requires reconciliation plus renewed verification before merge.
- Current `main` application baseline: `1ebbe97b555673dd59c5c708532d39040291c303`. Official HSR Regression run `36321577992`: successful, `74/74 passed`.
- Medical Freeze / `v0.9.0-medical-review`: still open. No Human Medical Affairs final sign-off.
- Practice Changes 2018→2025: nine prior card workflows completed; Draft PR `#21` revises two cards with source-QA PASS only.
- MED-01 Revision 4: **Product Owner-accepted draft for Human Medical Affairs review; four original DOCX files archived and remote SHA-256 verified 2026-12-12.** V2 Gemini closure audit remains historical evidence. Human Medical Affairs decisions/sign-off are pending; V4 acceptance and archiving are not Medical approval. See the MED-01 V4 archive section for exact provenance, hashes and scope.
- Regulatory/intended-use preparation: RA-01 functional inventory, RA-02 intended-use decision sheet and RA-03 Product-Owner intended-use draft have been prepared. They do not constitute Regulatory qualification.
- Product-Owner intent currently recorded: voluntary professional work aid for radiology professionals; learning/lookup plus support in real clinical cases. F05 may also be used during an acute reaction. Clinical responsibility remains with the medical professional.
- Formal Bayer RA/Legal qualification/classification: **not performed**. No MDSW qualification or Rule-11 class conclusion is recorded.
- UI-01 / PR `#22`: neutral-start behaviour for F02/F11 is TECHNICALLY VERIFIED at head `969af23b108e49d5794c1d65f95b862b9dfebf04`; official run `36337880603` succeeded `75/75`. PR remains Draft and not merged.
- `Esur2`: current visual integration/design sandbox; it combines draft states for browser review and is not approval evidence.
- R2K: VERIFIED.
- R2L: VERIFIED.
- R2M: VERIFIED.
- R2N: NOT REQUIRED / NOT STARTED.
- No new refactor strand is authorized automatically.

## Regulatory status

No formal regulatory qualification has been made. No MDSW qualification or Rule-11 classification is recorded.

The project has moved beyond the earlier blank regulatory-gate stage in one limited sense: the Product Owner has documented intended-use decisions and the project now has preparatory RA artifacts:

- RA-01 — functional inventory of the current application;
- RA-02 — intended-use decision sheet;
- RA-03 — intended-use / intended-purpose draft based on Product-Owner decisions.

These documents are **inputs for Medical and Regulatory review**, not a Bayer RA/Legal decision.

Current Product-Owner intent is that the app may be used voluntarily by radiology professionals for learning/lookup and to support real clinical cases. That includes F02, F05, F07, F09 and F11 as described in RA-03; F05 may be used during an ongoing acute reaction. The responsible medical professional retains the clinical decision.

Do **not** infer regulatory status from disclaimers, naming, deployment location, `Esur2`, or the existence of RA-01/02/03. Intended purpose plus actual function must be assessed by Bayer RA/Legal.

Do **not** pre-empt RA by deleting adrenaline doses, tryptase interpretation, switch mapping or HSR rule trees solely to force a regulatory outcome.

The next formal regulatory step comes after Medical has clarified the clinical applicability/limits of the five modules: Bayer RA/Legal evaluates the consolidated intended purpose, software qualification and any applicable Rule-11 classification.

Keep three questions separate:

- Medical: is the statement covered by the uploaded ESUR sources?
- Engineering: does the software do exactly the reviewed behaviour?
- Regulatory: may Bayer provide that function with that intended purpose?

## Regression protection

- Tests are regression guardrails for technical behaviour, not proof of medical correctness.
- Historical PR `#12` regression inventory at its documented Medical-integration milestone: `94 tests`; run `35919339082` succeeded `94/94`.
- Current `main` application baseline `1ebbe97b555673dd59c5c708532d39040291c303`: HSR Regression run `36321577992` succeeded `74/74 passed`.
- Draft PR `#22` now has a 75-test UI-01 regression inventory. After adapting the existing NIHR tests to the deliberate neutral-entry workflow, official run `36337880603` succeeded `75/75 passed` at head `969af23b108e49d5794c1d65f95b862b9dfebf04`.
- The original PR `#22` regression failure was caused by existing NIHR tests that did not select all newly required neutral-start fields before expecting a pathway. That test adaptation is now complete; official run `36337880603` succeeded `75/75`, so UI-01 is technically VERIFIED while PR `#22` remains Draft and unmerged.
- Shared fixtures continue to treat browser `pageerror` / `console.error` as failures where applicable.
- `tests/waiting-times.spec.js` protects the exact EN/DE Compare and Action Waiting-Times Medical-Lock content on the refactor branch.

Current runtime files:

- `js/content/i18n.js`
- `js/app/utils.js`
- `js/app/icons.js`
- `js/app/nav.js`
- `js/app/i18nApply.js`
- `js/app/disclaimer.js`
- `js/app/changeLabels.js`
- `js/hsr/acute.js`
- `js/hsr/nihr.js`
- `js/hsr/previous.js`
- `js/hsr/switch.js`
- `js/hsr/tryptase.js`
- `script.js`

### F09 technical verification on Draft PR #23 (2026-12-12)

- **Scope and authority.** The Product Owner authorized publication of the independently tested F09 package in a separate Draft PR, then authorized the isolated CI runner repair and a separate governance record after verification. F09-F01 fixes decimal equality checks. F09-F02 invalidates stale results on edits or reset and prevents language changes from submitting inputs. Medical wording, source mappings, the rule and sample selection are unchanged.
- **Package identity.** Local package `c21b156f980c44155dde9acccf1244991ad1f1e5` and [remote code commit](https://github.com/KnoxiCoke/Esur22/commit/52452557e9a32b73bbd262a236b77a90ca59fb12) `52452557e9a32b73bbd262a236b77a90ca59fb12` share parent `11fe46f7c72c5bd249101a00df588df3f235b162` and tree `e2beb4b14d4b07a72f294b6ac7b52d6942cfce10`. Git Data created new commit metadata. The full-index remote patch matched the handoff byte for byte. Only `script.js` (+75/−23, blob `df81ba20bc983c42f8f08b0beec1e94e97ca0d2d`) and new `tests/f09.spec.js` (+209, blob `f731fa933097a6d4ed74ab888b816d2b2d2a654c`) changed in that commit.
- **CI diagnosis.** Both attempts of [run 49027706508](https://github.com/KnoxiCoke/Esur22/actions/runs/49027706508) stopped before test execution. Playwright 1.55.0 could not install Chromium on Ubuntu 26.04. The same failure preceded F09 on [main run 48979149949](https://github.com/KnoxiCoke/Esur22/actions/runs/48979149949).
- **Isolated repair.** Branch `fix/f09-controlled-technical` advanced to `fde73dfe022003f7764318acdd1a526c49ae43a2`. The only additional change was `runs-on` from `ubuntu-latest` to `ubuntu-24.04` in `.github/workflows/hsr-regression.yml` (blob `128c9075f4e9da234c039c565a894f2a2409360c`). The two F09 blobs remained byte-identical. The remote PR diff matched all three expected files. The branch and GitHub test merge `064e82b58b7352068f8ba2b3b078057002a087bb` both had tree `6258043a797c579c03cd56ac5727bb9156c9ed06`.
- **TECHNICAL VERIFIED PASS.** Local Chromium passed 93/93. Official [HSR Regression run 49028333337](https://github.com/KnoxiCoke/Esur22/actions/runs/49028333337/job/150806091839) checked out the test merge above on Ubuntu 24.04 and ran the full `npm test` suite. All 74 existing and 19 new F09 tests passed (93/93, zero skipped). The job also reported two high-severity npm audit findings and a Node 20 action runtime deprecation warning. Dependency assessment and upgrades remain separate work.
- **Boundaries.** The runner repair applies only to PR #23. The main workflow still uses `ubuntu-latest`. The main application remains at `1ebbe97b555673dd59c5c708532d39040291c303`. Esur2/main remained at `188dd11f101f3d50ec9cac9095a93007876768be`. PRs #21 and #22 remained open Drafts at the heads recorded above. No new Source QA or Internal Medical Lock, no Human Medical Affairs sign-off or Regulatory decision. The F09 sample-selection question remains open. No F09 merge, release, deployment or Go Live.

## Refactor status

### R1 — VERIFIED

Commit: `0c9b967a1fa84f716a754831649a4fdda7259f72`

- Existing i18n content mechanically extracted from `script.js` to `js/content/i18n.js`.
- `script.js` now reads `window.ESUR.i18n`.
- No medical content change.

Integrity reference:

- i18n object body SHA-256: `eac3710cd43a82604f8864e8af521cbba6fcf6e3e7c73fdba6402a5cbe65b08c`

### R2A — VERIFIED

Commit: `6a42b7f05499063208403a381975f0096ae053bc`

Only the pure helpers were extracted:

- `escapeHtml()`
- `fmt()`

New file:

- `js/app/utils.js`

R2A production blobs:

- `index.html`: `5be1a4ab55a48c94363eaa44964cefe1ecf28dab`
- `js/app/utils.js`: `4365d30f8a9e73e1d4c0bbd397446cbe12e7d2a7`
- `script.js`: `31cc51f80d50d51fe7ba4f4f9e1782e9a2abebb2`
- `js/content/i18n.js`: unchanged from R1 (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)
- `style.css`: unchanged (`78c4f94b2ee7a42ff38190889a974f5067f7c35f`)

`changesLibrary` remained in `script.js` and was not modified by R2A.

### R2B — VERIFIED

Commit: `d244ae6ad13ffa9629ba47ee5ad2ae1a6b2087ef`

Only the pure SVG helper was extracted:

- `iconSvg()`

New file:

- `js/app/icons.js`

R2B production blobs:

- `index.html`: `1285d7b40e485beee20d1fc891b416107a373a36`
- `js/app/icons.js`: `6c0eb8e8bd14cc68c12c7882a2cfd35f1cad769f`
- `script.js`: `9babf856050d873691bd5df7fcd95708bbc5feec`
- `js/app/utils.js`: unchanged (`4365d30f8a9e73e1d4c0bbd397446cbe12e7d2a7`)
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)
- `style.css`: unchanged (`78c4f94b2ee7a42ff38190889a974f5067f7c35f`)

R2B exact code diff versus its parent:

- `index.html`: +1 / -0
- `js/app/icons.js`: +83 / -0
- `script.js`: +1 / -80

`changesLibrary` remains in `script.js` and was not modified by R2B.

### R2C — VERIFIED

Code commit: `0b2c94e24471fa87436f8d8b0a577e2636554299`

Only the Acute-specific list renderer helper was extracted:

- `renderAcuteList()`

New file:

- `js/hsr/acute.js`

Important: `js/hsr/acute.js` is **not yet the complete Acute module**. R2C moved this one helper only.

R2C production blobs:

- `index.html`: `922b23cc32b4689346b43c93a1d085dd91d7a9a0`
- `js/hsr/acute.js`: `e29e1294c62fb3c41720bac34dc785164343aae9`
- `script.js`: `89dc940912b804e31eb0fbe36390e7e8c1fbc75c`

R2C exact net code diff versus the last verified R2B status commit `282240b6b3b218dfec7f13a43e4cf87b6b16c85b`:

- `index.html`: +1 / -0
- `js/hsr/acute.js`: +12 / -0
- `script.js`: +1 / -3

`changesLibrary` remains in `script.js` and was not modified by the R2C net code change.

### R2D — VERIFIED

Code commit: `45b444128206a98465b35cbf6882e3e36db80af6`
CI verification commit (tree-identical): `7174a1792e03bd20a6a0db494f8672019efd99d3`

Only the NIHR-specific list renderer helper was extracted:

- `renderNihrList()`

New file:

- `js/hsr/nihr.js`

Important: `js/hsr/nihr.js` is **not yet the complete NIHR module**. R2D moved this one helper only.

R2D runtime load order at that milestone:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/hsr/acute.js`
5. `js/hsr/nihr.js`
6. `script.js`

R2D production blobs:

- `index.html`: `04530f8d0606fa6cccb87fa7f2c639b06e405cc6`
- `js/hsr/nihr.js`: `cf37be95193dcf835d93227de3298c6cf1b05de2`
- `script.js`: `477a1778880c9172d728acc7f4ba5711051fbf31`

R2D exact net code diff versus the last verified R2C status commit `ceab1429da169b1601f46e3eda16f3f6571ebdd1`:

- `index.html`: +1 / -0
- `js/hsr/nihr.js`: +14 / -0
- `script.js`: +1 / -2

The CI verification commit is tree-identical to the R2D code commit. `changesLibrary`, i18n, utils, icons, acute, style, tests, package files and the normal CI workflow were not modified by the R2D net code change.

### R2E — VERIFIED

Code commit: `3ba92834d940537b00363adb1bb04e14717f71eb`
CI verification commit (tree-identical): `ab14f0326f8cbb40c6a572245b511ecafd0f7aed`
Official PR CI run: `33623219011`

App-Chrome / navigation was extracted as the first larger coherent refactor package:

- `views`
- `hsrTabs`
- `setBodyMode()`
- `showMainView()`
- `showHsrTab()`
- `clearButtons()`

New file:

- `js/app/nav.js`

Implementation boundary:

- `window.ESUR.app.nav.init(state)` closes over the same existing `state` object.
- The existing document click / `requestAnimationFrame(setBodyMode)` listener remains in `script.js` after the nav init destructure.
- `setSegment`, `resetAll`, `renderAll`, `defaultAcutePattern`, translations, HSR renderers and Practice Changes were not moved as part of R2E.

R2E production blobs:

- `js/app/nav.js`: `f25ee452dd65891ad4a581ea6c12fcb69a50637c`
- `index.html`: `93d22d701c899b079a2b4ce29ccbd5ce86e636f2`
- `script.js`: `ce51293940e83824d5b99ce5dca44d97bbdff36a`

R2E exact net code diff versus R2D status commit `b52a8fb7d176b0eb1a6fa8ab0df306f6e02ae646`:

- `index.html`: +1 / -0
- `js/app/nav.js`: +74 / -0
- `script.js`: +1 / -61

The CI verification commit is tree-identical to the R2E code commit. The official run loaded `js/app/nav.js` successfully and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `17.6 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.

### R2F — VERIFIED

Code commit: `256ae0d6b7eebd9b0b3bc6e3517f3dc0a5dbac30`
CI verification commit (tree-identical): `cc146fe6ed69b2657869295fd71def25c8916bb5`
Official PR CI run: `33625550511`

Static i18n application was extracted as one coherent low-risk package:

- `t()`
- `applyStaticTranslations()`
- `fillSwitchPrinciples()` as a private helper inside the module

New file:

- `js/app/i18nApply.js`

Implementation boundary:

- `window.ESUR.app.i18nApply.init({ state, i18n, escapeHtml, changesSearchInput })` closes over the existing references.
- Only `t` and `applyStaticTranslations` are returned to `script.js`; `fillSwitchPrinciples` remains private.
- Initialization occurs after `changesSearchInput` is declared and before `levelLabel()` / other remaining `t()` consumers.
- The existing `(ng/mL)` placeholder literal was preserved unchanged.
- `js/content/i18n.js` remained unchanged.
- No Medical renderer, severity/routing logic, Tryptase calculation, Practice Changes content, `renderAll`, `resetAll`, `setSegment` or `defaultAcutePattern` moved in R2F.

R2F runtime load order at that milestone:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/hsr/acute.js`
7. `js/hsr/nihr.js`
8. `script.js`

R2F production blobs:

- `js/app/i18nApply.js`: `f8ea96afb22c55ed7c083383f4013890ae8af020`
- `index.html`: `ff1c6e276bb9bb9dfcfa80a03370d757e74649a0`
- `script.js`: `1bf0afedd0bf7f830f53e683001be21845f2a20d`
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)

R2F exact net code diff versus R2E status commit `549507ca69899bf2b62a8f62546670ad73009b38`:

- `index.html`: +1 / -0
- `js/app/i18nApply.js`: +106 / -0
- `script.js`: +6 / -94

The CI verification commit is tree-identical to the R2F code commit. The official run loaded `js/app/i18nApply.js` successfully and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `19.5 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.

### R2G — VERIFIED

Code commit: `33da3635ab701ed218d548a3b7400670b0debfd0`
CI verification commit (tree-identical): `09511a04a3f39686d1da32132acff1764d306d7f`
Official PR CI run: `33628922510`

Only the Previous-Reaction flow renderer was mechanically extracted:

- `renderFlow()`

New file:

- `js/hsr/previous.js`

Implementation boundary:

- `window.ESUR.hsr.previous.init({ state, t, escapeHtml, flowOutput, flowSafety })` closes over the same existing references.
- `renderFlow()` reads only `state.situation` and `state.reaction`; it does not write state.
- The lookups `t("flow_titles")[key]`, `t("flow_bullets")[key]` and `t("flow_safety")` were preserved without a fallback.
- The existing `renderFlow();` call inside `renderAll()` remained unchanged.
- `setSegment`, `defaultAcutePattern`, Acute, Switch, Tryptase, NIHR, reset/orchestration, listeners, i18n content and Practice Changes were not moved or changed in R2G.

R2G runtime load order at that milestone:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/hsr/acute.js`
7. `js/hsr/nihr.js`
8. `js/hsr/previous.js`
9. `script.js`

R2G production blobs:

- `js/hsr/previous.js`: `53487ae796e84f0b7c65ba66a63b8729268d3d7c`
- `index.html`: `e5cc1e1e553b4c63b6f43e3e3726c101fa4e4503`
- `script.js`: `0fe821c4639be492bb673cd59b18a1b38e91e6a1`
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)

R2G exact net code diff versus regulatory docs baseline `ef66d8bb9c0102566e7687451d6ce37f537fa79f`:

- `index.html`: +1 / -0
- `js/hsr/previous.js`: +23 / -0
- `script.js`: +7 / -14

The CI verification commit is tree-identical to the R2G code commit. The official run loaded `js/hsr/previous.js` successfully and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `19.8 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.

### R2H — VERIFIED

Code commit: `766e156e83d6418d85dcd55064f64b3809859519`
CI verification commit (tree-identical): `8896887b20949b75c89858ae260405cebf96a6af`
Official PR CI run: `33631632945`

Only the Switch renderer was mechanically extracted:

- `renderSwitch()`

New file:

- `js/hsr/switch.js`

Implementation boundary:

- `window.ESUR.hsr.switch.init({ state, t, escapeHtml, switchOutput, icmCard, gbcaCard })` closes over the same existing references.
- `renderSwitch()` reads `state.cmtype`, `state.icm` and `state.gbca`; it does not write state.
- The lookups `switch_placeholder_icm`, `switch_placeholder_gbca`, `icm_rules` and `gbca_rules` were preserved without content changes.
- The three existing host calls remain: `renderAll()`, the ICM group listener and the GBCA group listener.
- Existing `setSegment("cmtype")` card-visibility writes were deliberately left unchanged; no cleanup or deduplication was performed.
- `fillSwitchPrinciples()` remains private in `js/app/i18nApply.js`.
- Listeners, brands, i18n values, Medical content, Practice Changes and unrelated renderers were not moved or changed in R2H.

R2H runtime load order at that milestone:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/hsr/acute.js`
7. `js/hsr/nihr.js`
8. `js/hsr/previous.js`
9. `js/hsr/switch.js`
10. `script.js`

R2H production blobs:

- `js/hsr/switch.js`: `2e7a98f19f40d3f6d563217defde9daba177c93f`
- `index.html`: `67f58775723b8dfcc2288faa6eef4e8b2399d344`
- `script.js`: `6c16f61d76afda63a6067b26a1a2d93870305f80`
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)

R2H exact net code diff versus R2G docs baseline `816bd9e98b06233d00580cdfa78fea6245ae61d8`:

- `index.html`: +1 / -0
- `js/hsr/switch.js`: +45 / -0
- `script.js`: +8 / -36

The CI verification commit is tree-identical to the R2H code commit. The official run loaded `js/hsr/switch.js` successfully and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `20.5 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.

### R2I — VERIFIED

Code commit: `2bede43edd6ae6490743fb40f5b43f0781036a62`
CI verification commit (tree-identical): `b6d4ec568bb7e7dec7408e1b6b95a330d41d7a98`
Official PR CI run: `33636536231`

The Tryptase display renderer and calculator were mechanically extracted together as one coherent package:

- `renderTryptase()`
- `calcTryptase()`

New file:

- `js/hsr/tryptase.js`

Implementation boundary:

- `window.ESUR.hsr.tryptase.init({ t, escapeHtml, fmt, tryptaseOutput })` closes over the same existing references.
- `renderTryptase()` still uses `tryptaseOutput.dataset.ready` exactly as before.
- `calcTryptase()` still obtains `baseline` and `acute` with `document.getElementById(...)` inside the function body.
- Blank input remains invalid; explicit numeric zero remains valid.
- The formula remains exactly `(1.2 * baseline) + 2` and significance remains `acute >= threshold`.
- The literal ` ng/mL`, all existing `t()` keys, formatting calls and output structure were preserved.
- Existing invalid branches still return without deleting/resetting `dataset.ready`; no readiness cleanup was introduced.
- `renderAll()`, `refreshComputedModulesAfterLanguageChange()`, `resetAll()` including `delete tryptaseOutput.dataset.ready`, the calculator button listener and language listeners remain in `script.js`.
- No Medical content, i18n values, tests, Practice Changes or unrelated HSR logic moved or changed in R2I.

R2I runtime load order at that milestone:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/hsr/acute.js`
7. `js/hsr/nihr.js`
8. `js/hsr/previous.js`
9. `js/hsr/switch.js`
10. `js/hsr/tryptase.js`
11. `script.js`

R2I production blobs:

- `js/hsr/tryptase.js`: `d1bf579eb71ca5fbef07a6365b2a0af508ec51b0`
- `index.html`: `e76d5dba8968de92d273f0e0cfb866448b6b67bc`
- `script.js`: `b1537046d1d023e245d0e0c2083954e2d4d9b1e0`
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)

R2I exact net code diff versus standing-authorization docs baseline `b3a017aeb371ea358a2d0a3db9ca62ac37ee7052`:

- `index.html`: +1 / -0
- `js/hsr/tryptase.js`: +52 / -0
- `script.js`: +6 / -43

The CI verification commit is tree-identical to the R2I code commit. The official run loaded `js/hsr/tryptase.js` successfully and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `18.5 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.

### R2J — VERIFIED

Code commit: `beb299cdb9884b1542406e6ed3fa4e5c5cfc9fc4`
CI verification commit (tree-identical): `c5aba6d599746dfc56f6b712f110b70a3dfa24b6`
Official PR CI run: `33639546466`

The NIHR renderer was mechanically extracted into the existing NIHR module:

- `renderNihr()`

Existing file expanded:

- `js/hsr/nihr.js`

Implementation boundary:

- `window.ESUR.hsr.nihr.init({ state, t, escapeHtml, nihrOutput })` now owns the existing private `renderNihrList()` and the extracted `renderNihr()`.
- `renderNihrList()` preserves its existing body and is now private to the NIHR module.
- `renderNihr()` still reads `.nihr-check` directly and reads only `state.nihrSeverity`, `state.nihrCulpritKnown` and `state.nihrCmtype`; it does not write state.
- The existing mild, moderate, severe-with-danger-sign SCAR and scope-guard branch ordering and return points were preserved.
- The conditional `nihr_choose_different` action and GBCA / unknown / ICM class-rule selection were preserved.
- `renderAll()`, `refreshComputedModulesAfterLanguageChange()`, `resetAll()`, `.nihr-check` listeners and `setSegment()` remain in `script.js`.
- `index.html` and runtime load order were unchanged.
- No Medical content, i18n values, tests, Practice Changes or unrelated HSR logic moved or changed in R2J.

Current runtime load order:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/hsr/acute.js`
7. `js/hsr/nihr.js`
8. `js/hsr/previous.js`
9. `js/hsr/switch.js`
10. `js/hsr/tryptase.js`
11. `script.js`

R2J production blobs:

- `js/hsr/nihr.js`: `e526e30054276a468d6de57ed24444f07bab0e71`
- `script.js`: `878cd4e5d9b58e2b9227e80d02638fe1240e1a7b`
- `index.html`: unchanged (`e76d5dba8968de92d273f0e0cfb866448b6b67bc`)
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)

R2J exact net code diff versus R2I docs baseline `d8894ddd710bf5a749d063257630c8daa0cbfd86`:

- `js/hsr/nihr.js`: +95 / -9
- `script.js`: +6 / -88
- `index.html`: unchanged

The CI verification commit is tree-identical to the R2J code commit. The official run loaded `js/hsr/nihr.js` successfully, exercised the NIHR mild/moderate/SCAR/scope-guard/class-specific paths, and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `19.9 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.


### R2K — VERIFIED

Code commit: `4647917fb6bf2d1a0b8aae6f8a8a71dcf56b759f`
Parent: `f861338a49f42dc2f17efa5b8917807f2343ceca`
CI verification commit (tree-identical): `1bde6259a1161640b3e24c9aa56c0c70fc0d1950`
Official PR CI run: `33643757974`

The Acute management renderer was mechanically extracted into the existing Acute module:

- `renderAcuteManagement()`

Existing file expanded:

- `js/hsr/acute.js`

Implementation boundary:

- `window.ESUR.hsr.acute.init({ state, t, escapeHtml, defaultAcutePattern, acuteImmediateOutput, acuteOutput })` returns `{ renderAcuteManagement }`.
- `renderAcuteList()` preserves its existing body and is now private to the Acute module.
- `defaultAcutePattern()` and `setSegment()` remain in `script.js`. `defaultAcutePattern` is injected as a function dependency.
- Existing Acute logic, translation keys, markup, Immediate-block indentation, fallback write to `state.acutePattern`, pattern/severity button `hidden`/`active` behaviour, `|| []` fallbacks, dose display and pattern-state behaviour were preserved.
- `renderAll()`, `resetAll()`, language listeners and generic segment listeners remain in `script.js`.
- `index.html` and runtime load order were unchanged.
- No Medical content, i18n values, tests, Practice Changes or unrelated HSR logic moved or changed in R2K.

Historical note: the final `js/hsr/acute.js` blob was already present on the direct parent `f861338a49f42dc2f17efa5b8917807f2343ceca`. The code commit `4647917fb6bf2d1a0b8aae6f8a8a71dcf56b759f` wired the renderer in `script.js` and removed the temporary helper workflow. Document R2K from the net diff versus `e668c5b9…` and the final tree, not as if the entire `acute.js` rewrite lived only inside `4647917…`.

Current runtime load order:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/hsr/acute.js`
7. `js/hsr/nihr.js`
8. `js/hsr/previous.js`
9. `js/hsr/switch.js`
10. `js/hsr/tryptase.js`
11. `script.js`

R2K production blobs:

- `js/hsr/acute.js`: `816cf5e433f820ce0a96cac3e663aba90dfb1422`
- `script.js`: `2d5121de4405d8efe820007287a796d925bddd6c`
- `index.html`: unchanged (`e76d5dba8968de92d273f0e0cfb866448b6b67bc`)
- `js/content/i18n.js`: unchanged (`e5f4543ae41eb2e55c4a7b98a3b63db522c389be`)

R2K exact net code diff versus hybrid-workflow docs baseline `e668c5b95b3f6df602c031ddbea1f77aa3fd4754`:

- `js/hsr/acute.js`: +78 / -5
- `script.js`: +8 / -67
- `index.html`: unchanged

No other production files changed in that net code diff. The temporary `.github/workflows/r2k-wire.yml` is not present in the final tree.

The CI verification commit is tree-identical to the R2K code commit. The official run loaded `js/hsr/acute.js` successfully (HTTP 200), exercised the Acute immediate/pattern/dose/unit scenarios, and finished `82/82 passed`, `0 failed`, `0 skipped`, `2 workers`, `19.8 s`.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.


### R2L — VERIFIED

Code commit: `5ecbf18dc47605701bd97e4a6df53b3a7109e1c0`
Parent: `c8590597892765df1ea15c44c32efc863a4bda8d`
CI verification commit (tree-identical): `31d4474f3f22084db37aae040af38c9a20ace533`
Official PR CI run: `33681177366`

The sticky disclaimer interaction was mechanically extracted from `script.js` into a dedicated app-chrome module:

- `js/app/disclaimer.js`

Implementation boundary:

- `window.ESUR.app.disclaimer.init()` owns only the existing `#stickyDisclaimer` interaction.
- Existing `role="button"`, `tabindex="0"`, initial `aria-expanded="false"`, `is-open` toggling, click behaviour, Enter behaviour, Space behaviour and `preventDefault()` semantics were preserved.
- The host call remains inside the existing `DOMContentLoaded` flow, after `resetAll()` is defined and before the Main-nav listeners.
- Disclaimer wording, markup, i18n keys/values and CSS were unchanged.
- `defaultAcutePattern`, `setSegment`, `renderAll`, `resetAll`, `refreshComputedModulesAfterLanguageChange`, `changesLibrary`, Practice Changes content and all HSR modules were unchanged.

R2L runtime load order:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/app/disclaimer.js`
7. `js/hsr/acute.js`
8. `js/hsr/nihr.js`
9. `js/hsr/previous.js`
10. `js/hsr/switch.js`
11. `js/hsr/tryptase.js`
12. `script.js`

R2L production/test blobs:

- `index.html`: `24c222ef988c07fb9d7cd10db1817802331624e7`
- `js/app/disclaimer.js`: `b27e92b4cb6c3713198967696a48d74f2ad73b88`
- `script.js`: `252f88fff95c482b84c43de24ef0026f803f1847`
- `tests/disclaimer.spec.js`: `4c2bb39a33d01d75d32068a523f13bec6adc2127`

R2L exact code diff versus `c8590597892765df1ea15c44c32efc863a4bda8d`:

- `index.html`: +1 / -0
- `js/app/disclaimer.js`: +28 / -0
- `script.js`: +1 / -21
- `tests/disclaimer.spec.js`: +52 / -0

The four new characterization tests protect initial accessibility attributes plus click, Enter and Space toggling. The official run loaded `js/app/disclaimer.js` successfully (HTTP 200) and finished `86/86 passed`, `0 failed`, `0 skipped`, `2 workers`, `18.5 s`.

The original Grok-local R2L commit `46802374a70b13c8d08f938d89048a4f58abeb6d` was lost with its sandbox before it could be pushed. The preserved artifact ZIP was independently verified against all four expected blob SHAs. The authoritative remote R2L code commit is therefore `5ecbf18dc47605701bd97e4a6df53b3a7109e1c0`; it has the verified target tree/content even though its commit SHA differs from the lost local commit.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.

### R2M — VERIFIED

Authoritative remote code commit: `fe26cc94687f940ab0725b71b1087fb0aef4bdf1`
Parent: `e952ad58b7178a7af0c68bcd40628243cdef8964`
CI verification commit (tree-identical): `c7105e2fd11b1c27f591ed051e5b69317422514b`
Official PR CI run: `33685124875`

The two existing Practice Changes label helpers were mechanically extracted from `script.js` into:

- `js/app/changeLabels.js`

Implementation boundary:

- `window.ESUR.app.changeLabels.init({ t })` returns the existing `levelLabel` and `modeLabel` helpers.
- `levelLabel`: `high` → `badge_practice_changing`, `medium` → `badge_refined`, all other values → `badge_structural`.
- `modeLabel`: `action` → `changes_action_mode_badge`, all other values → `changes_compare_mode_badge`.
- Existing i18n keys and values were unchanged, including the existing German `changes_action_mode_badge: "Action mode"` value.
- `changesLibrary`, all Practice Changes renderers/content, HSR modules, state routing and global orchestration were unchanged.

R2M runtime load order:

1. `js/content/i18n.js`
2. `js/app/utils.js`
3. `js/app/icons.js`
4. `js/app/nav.js`
5. `js/app/i18nApply.js`
6. `js/app/disclaimer.js`
7. `js/app/changeLabels.js`
8. `js/hsr/acute.js`
9. `js/hsr/nihr.js`
10. `js/hsr/previous.js`
11. `js/hsr/switch.js`
12. `js/hsr/tryptase.js`
13. `script.js`

R2M production/test blobs:

- `index.html`: `aff4953149dbb6b53d930bfb0ebf13b44d75b7a1`
- `js/app/changeLabels.js`: `860705e5bf17e0e2dfbb18b94ff1ccb61bea0993`
- `script.js`: `c4383ea790ba11ec0e74c3a721acfbd008c59ff8`
- `tests/change-labels.spec.js`: `570120bb91f67ea782b81f878fa8ae7a0bc52f8e`

R2M exact code diff versus `e952ad58b7178a7af0c68bcd40628243cdef8964`:

- `index.html`: +1 / -0
- `js/app/changeLabels.js`: +23 / -0
- `script.js`: +1 / -9
- `tests/change-labels.spec.js`: +80 / -0

The four new characterization tests protect EN/DE level-label mapping and Compare/Action-mode labels without freezing Practice Changes topic inventory, card IDs, card order or medical claims. The local handoff reported `4/4` characterization tests green against the untouched baseline before extraction and `90/90` local full-suite tests after extraction. Official PR CI run `33685124875` completed successfully on the tree-identical verification commit; the accessible Actions metadata confirms the full HSR Playwright job and regression-test step succeeded. The total 90-test inventory is derived from the unchanged verified 86-test baseline plus the four new characterization tests.

The Grok-local implementation commit `b6b141e81f073a9e52a494f16bf541ee0e59a1ad` is handoff metadata only and was not pushed. The authoritative milestone is the independently verified remote tree above. The temporary R2M wire branch/workflow was removed and is not present in the refactor branch tree.

Medical content changed: **NO**.
Practice Changes medical content changed: **NO**.
`changesLibrary` changed: **NO**.
i18n values changed: **NO**.
HSR behaviour changed: **NO**.

## Refactor closeout — VERIFIED

The R1–R2M modularization strand is technically complete at remote tree `5deee2920f23d68d09d6318293ba4c6c95e3500d`.

Independent closeout review found no remaining mandatory FAST extraction and no structural blocker requiring another R2 package.

The following responsibilities intentionally remain in `script.js`:

- `state` ownership;
- `defaultAcutePattern` severity-to-pattern routing;
- `setSegment` state/DOM orchestration;
- `renderAll` global render orchestration;
- `refreshComputedModulesAfterLanguageChange` language-refresh orchestration;
- `resetAll` global state/DOM reset;
- global application listeners;
- `changesLibrary` and the Practice Changes renderer shell. Card-level audited content changes after the refactor closeout are recorded above.

This is intentional host orchestration, not an unresolved refactor defect. The existing `renderChangeSummary()` helper is currently unused; it is documented as optional later dead-code cleanup and is not removed in this behaviour-preserving refactor strand.

The runtime remains one-directional with no inter-module cycle: i18n → utils → icons → nav → i18nApply → disclaimer → changeLabels → acute → nihr → previous → switch → tryptase → `script.js`. HSR modules receive their required state/helpers/DOM dependencies through their established `init(...)` boundaries and do not import one another.

The regression inventory at the R2M closeout was 90 tests. The current inventory is 94 tests. These tests are regression guardrails for technical behaviour, not proof of medical correctness.

Closeout governance:

- Medical content changed: **NO**.
- Practice Changes medical content changed: **NO**.
- `changesLibrary` changed: **NO**.
- i18n values changed: **NO**.
- HSR behaviour changed: **NO**.
- decision/routing behaviour changed: **NO**.
- existing tests weakened: **NO**.
- R2N implementation: **NOT STARTED / NOT REQUIRED**.

## Next permitted action

Do **not** continue the old card-audit sequence described in earlier versions of this file; that sequence is complete through PR `#19`.

Current parallel workstreams are:

1. **Human Medical Affairs:** send archived MED-01 Revision 4 (review pack, decision form and QA register) with the original source pages and clearly versioned controlled-application evidence/access to the authorized reviewer; use the archived cover email draft. Collect documented decisions by ID. Human Medical Affairs confirmation/corrections remain pending. PR `#21` remains a separate Medical review package. No additional general AI audit is required by this archive milestone.
2. **UI-01:** regression repair is complete and official CI is green (`75/75`). Keep PR `#22` Draft unless/until the Product Owner explicitly authorizes its controlled next disposition; technical verification does not imply Medical/Regulatory approval.
3. **Design:** use `Esur2/main` as the visual design/integration sandbox. Medical strings and medical logic remain frozen during design iteration. Per Product Owner decision of 2026-09-27, accepted visual-design work remains in Esur2; do not transfer it to Esur22 without new explicit authorization. UX Packages A and B are integrated at `46aa053c631db64de0b1b56362d6342fadff5750`. All sixteen original findings are implemented in Preview; supplied evidence supports correction of the F07 click interception. Next perform Product Owner desktop/mobile smoke test and independent deployed browser/served-asset QA; review residual tooltip/Firefox and accessibility limitations. Recommend concluding the current design iteration subject to Product Owner decision. No controlled UX transfer is authorized.
4. **PR #12:** no merge. Reconcile against current `main` and reverify only when/if the modularized branch is brought forward.
5. **Regulatory:** after Medical clarifies applicability/limits, hand the consolidated intended purpose/function package to Bayer RA/Legal for qualification/classification.
6. **F09:** keep PR #23 Draft. Obtain a separate Product Owner decision on the main CI runner before changing it. Reverify the PR against any updated base before considering further disposition.

Do not treat the `Esur2` integration build, a Source-QA PASS, a green technical test, or a Draft PR as a Medical/Regulatory approval.

## Governance rules

- During refactor: no medical wording, recommendation-strength, units, routing, decision logic, or source meaning may change.
- Do not weaken, delete, bypass, or rewrite regression tests to make a refactor pass.
- Every structural package must pass the full Playwright suite and official PR CI before being marked VERIFIED.
- ChatGPT independently verifies remote blobs/diff/CI rather than relying only on implementation reports.
- Change Practice Changes Medical content only through the applicable card-level source audit and Medical Lock; preserve the unaudited cards until their workflows are complete.
- Do not full-replace the large `script.js` through the unreliable file-API path; use a safe Git/blob/patch/server-side method.
- PR `#12` stays Draft.
- Do not merge to `main` without explicit approval.
- Tests are regression guardrails, not proof of medical correctness.
- Regulatory work must not alter Medical content or refactor scope before a Bayer RA/Legal vote. No MDSW class is recorded in this file.


## Remote handoff / single-writer rule

GitHub is the authoritative source of truth. Local sandboxes, `/tmp` clones and unpushed commit SHAs are temporary implementation state, not project milestones.

For the current multi-agent setup, use exactly one remote writer per package:

- **Grok implements and tests locally. ChatGPT is the current Remote Writer and independent remote verifier.**
- Grok must not promise or report a remote HEAD, pushed commit, official CI result or completed remote milestone unless its environment actually has working GitHub authentication and has verified that remote state.
- After a green local implementation, Grok must preserve the handoff outside ephemeral `/tmp`: provide the exact baseline/parent, local commit SHA if one exists, changed-file list, target blob SHAs and a persistent artifact/ZIP containing the final files or patch material needed for recovery.
- A local commit that has not reached GitHub is not a completed milestone. If its sandbox disappears, recover from the preserved artifact and target blob SHAs; do not treat the lost local SHA as authoritative.
- ChatGPT may publish the verified artifact/patch to the remote branch only through a safe Git/Git-Data/server-side path that preserves the approved bytes and boundaries. If that cannot be done safely, return `STOP`; do not improvise a large-file full replacement.
- Do **not** use the GitHub Contents/File API to full-replace large existing files such as `script.js` or `PROJECT_STATE.md`. Small new temporary helper files may be created only when necessary for a controlled server-side wire and must not remain in the final refactor tree.
- Code package order is strict: local implementation/tests → remote write → ChatGPT remote diff/blob verification → official full CI → `VERIFIED PASS` → separate docs-only `PROJECT_STATE.md` update.
- Do not combine an unverified code package and its milestone documentation into the same completion step.
- Temporary helper branches/workflows used for recovery or wiring must be removed after successful use and must not remain in the final refactor branch tree.
- The authoritative commit for a milestone is the verified **remote** commit/tree recorded here, even if a lost local implementation commit had a different SHA but identical verified content.

## Standing technical refactor authorization

The user has granted standing authorization for the ongoing purely technical, behaviour-preserving refactor on Draft PR `#12`.

- A separate one-word user `GO` is **not required** for each technical refactor package.
- ChatGPT acts as the independent technical reviewer/orchestrator and may issue `GO`, `MODIFY` or `STOP` after a read-only scope review.
- ChatGPT `GO` authorizes Grok to implement exactly the approved technical scope without waiting for another user message.
- If ChatGPT returns `MODIFY` or `STOP`, Grok must not implement until the issue is resolved and a new technical `GO` is issued.
- After implementation, Grok must stop and report the exact local handoff: baseline/parent, local commit SHA if available, changed-file list, target blob SHAs, persistent artifact/ZIP, targeted-test result and local full-suite result. ChatGPT, as current Remote Writer, publishes through the safe remote path and then independently verifies the GitHub diff/blobs and official CI.
- After ChatGPT marks a package `VERIFIED PASS`, a docs-only `PROJECT_STATE.md` milestone update is authorized without another user `GO`.
- This standing authorization is for the agreed incremental refactor only; it is not authorization to expand scope autonomously or chain multiple unreviewed packages.

Standing authorization does **not** cover:

- Medical wording, source meaning, recommendation strength, doses, units, thresholds or Medical decision/routing changes;
- source interpretation or source-conflict resolution;
- weakening, deleting or changing regression tests to make an implementation pass;
- Regulatory, Intended Purpose or claim decisions;
- major architecture changes outside the agreed incremental refactor;
- merging PR `#12` to `main`;
- release or deployment decisions.

Those require explicit user approval.

## Hybrid refactor workflow

The refactor uses a risk-adaptive hybrid workflow to reduce coordination overhead without removing the independent post-implementation verification.

### Default fast path

Use this for clearly bounded, mechanically straightforward packages with low or manageable coupling:

**ChatGPT scope from the live remote → Grok local implementation/tests + persistent artifact handoff → ChatGPT remote write + independent verification → full regression CI**

- ChatGPT inspects the current remote code, defines the exact package, dependencies, invariants and out-of-scope boundary, and provides the ready-to-copy implementation prompt directly.
- Grok implements exactly that approved package, runs the required local tests, preserves the final handoff artifact outside ephemeral `/tmp`, reports the target blob SHAs and stops.
- ChatGPT is the current Remote Writer: it publishes the approved handoff through the safe remote path, then independently verifies the actual GitHub diff/blobs and official CI rather than relying on Grok's report.
- The full Playwright suite remains required for every structural package before `VERIFIED PASS`.
- No separate user `GO` is required for these routine technical packages under the standing authorization.

### Expanded-scope path

Use this when a package is unusually coupled, stateful, cross-cutting, ambiguous, or otherwise materially riskier to scope correctly. Examples include `defaultAcutePattern`, `setSegment`, `renderAll`, `resetAll`, or similarly coupled orchestration/state logic.

**Grok read-only scope → ChatGPT independent scope review (`GO / MODIFY / STOP`) → Grok local implementation/tests + persistent artifact handoff → ChatGPT remote write + independent verification → full regression CI**

- The extra Grok scope pass is deliberate redundancy before implementation.
- ChatGPT independently checks the proposed boundary against the live remote before issuing technical `GO`.
- Medical sensitivity alone does not automatically require this longer path; the decision is based on the concrete combination of coupling, state mutation, routing/orchestration reach, boundary ambiguity and extraction risk.
- ChatGPT may escalate any package from the fast path to the expanded-scope path whenever independent pre-build redundancy is warranted.

### Package discipline

- Default principle: **fast by default, extra scope redundancy only when the concrete risk justifies it**.
- One coherent package at a time. Do not chain multiple unreviewed packages.
- A package is not complete until the implementation is on GitHub, ChatGPT has independently verified the remote implementation, and the full official CI is green.
- After `VERIFIED PASS`, the routine docs-only `PROJECT_STATE.md` milestone update remains authorized without another user `GO`.
- This hybrid workflow does not relax any Medical, Regulatory, test, merge or release exclusions listed above.

ChatGPT decides which path applies to each technical package and must state that choice explicitly in the next-step handoff.

## AI handoff rule

Before doing anything, read `PROJECT_STATE.md` and treat it as the authoritative project status.

If chat history, a local workspace, an artifact handoff, or an earlier report conflicts with this file, verify the current GitHub branch and CI before proceeding. GitHub remote state is authoritative. Update this file only after a milestone has been independently verified.

Every reviewer/orchestrator response in this refactor workflow must also end with the **exact next permitted step**. When another model needs to act, provide a ready-to-copy prompt instead of making the user ask what to do next.

### Prompt routing rule

- Every ready-to-copy AI handoff prompt must state its exact destination prominently before the prompt: `CHATGPT CHAT`, `CHATGPT WORK`, `GROK`, or `CODEX`.
- Bruno must never need to infer which system receives the next prompt.
- Results from `CHATGPT WORK`, `GROK`, or `CODEX` return to `CHATGPT CHAT` unless the handoff explicitly states otherwise.

## Current design workflow — Esur2

- Design work is currently separated from Medical/content work.
- Phase 1: show/review the design concept without changing GitHub.
- After Product Owner approval of a concept, implementation may be iterated directly on `KnoxiCoke/Esur2/main` for immediate browser review.
- `Esur2` may combine Draft PR content for visibility; this does not change approval status.
- Product Owner decision 2026-09-27: accepted visual-design work remains in `KnoxiCoke/Esur2`; do not transfer the design back to `Esur22` and do not create a UI/design PR there unless the Product Owner gives a new explicit authorization.
- During this design track, `changesLibrary` and all medical strings/logic must remain unchanged unless a separately governed Medical change explicitly authorizes otherwise.

## Practice Changes UX decision — `UX_CHANGES_01`

The authoritative `UX_CHANGES_01` decision is currently the text in this `PROJECT_STATE.md`. The referenced `docs/ux/PRACTICE_CHANGES_UX.md` file is not present on `main` as of the 2026-09-27 live verification; do not treat that missing path as an additional source of requirements.

### Product Owner decision — Variant B (2026-09-27)

The Product Owner explicitly replaced the earlier Variant-A presentation decision with **Variant B** for the `Esur2` Practice Changes preview:

- one topic is selected at a time from a compact topic navigator;
- the selected topic opens in one primary detail area;
- `Compare` / `Action` remains available **locally at the selected topic**, not as a global page-level mode;
- `Compare` presents existing 2018 and 2025 content side by side on desktop;
- `Action` presents the existing Action content for the selected topic;
- remove level filters from user controls;
- keep search;
- keep existing level metadata only as a small navigation/status signal; do not reclassify levels;
- Sources are collapsed by default;
- any layout lead/summary must reuse an already existing field from the selected locked object; no new Medical summary text may be created for presentation;
- existing 2018, 2025, Action, Why/impact and Source strings must remain unchanged;
- Waiting Times remains a special presentation case using its three existing content blocks — MRI + CT/angiography, two ICM administrations, and two GBCA administrations — without rewriting their Medical text;
- on narrow/mobile viewports, the topic navigator becomes compact/stacked and the same selected-topic detail content is shown below; no desktop-only behaviour is acceptable.

### Behaviour-preserving requirement before implementation

`UX_CHANGES_01` still does **not** by itself authorize immediate code changes. Before implementation, ChatGPT must write a behaviour-preserving scope that is reviewed first and covers:

- untouched `changesLibrary` strings and fields;
- local Compare/Action control behaviour and default state;
- source/disclosure behaviour;
- topic-selection and search behaviour;
- Waiting Times special handling;
- state/DOM dependencies and selectors;
- regression invariants;
- explicit out-of-scope Medical/content changes.

Medical/content boundary before the relevant audit is complete:

- existing EN/DE Medical strings remain unchanged;
- no shortening, merging, paraphrasing, reclassification, recommendation-strength change, number/unit/threshold change, source-claim change or decision/routing change;
- moving existing text is allowed only inside the reviewed behaviour-preserving scope;
- no new Medical claims may be introduced by UI labels, helper text, summaries or layout-specific copy.

Editorial compression or rewriting remains a separate future Medical/source-governed phase and is not authorized by this decision.

This Product Owner decision changes the approved `Esur2` presentation behaviour only. It does not change Medical approval status, recommendation strength, decision logic, Source-QA status, Human Medical Affairs status, Regulatory status, merge status or release/Go-Live status.

### Variant B preview implementation — verified

- Implemented only in `KnoxiCoke/Esur2/main` at `ad1c4b9cb9cd546b99f24fce85ae1712aa8ec739` (`UI Phase 2C: rebuild Practice Changes workspace`).
- Changed files: `index.html`, `script.js`, `style.css`.
- `changesLibrary` was compared pre/post and remained byte-identical. PR `#21` and PR `#22` remained open Draft at their prior verified heads.
- The first existing object in the current Practice Changes array is `publication_structure`; therefore the reviewed “default = first existing object” rule resolves to that topic, not to a newly chosen priority topic.
- Compare remains the default local mode. Search filters the topic navigator. Sources are collapsed by default.
- Waiting Times retains its three existing nested blocks; they render as collapsed disclosures in Action mode without rewriting their text.
- Why / Practical impact content is not dropped: all existing sections in the selected mode are rendered unchanged.
- Narrow layouts stack the selected-topic detail view and the Compare columns instead of preserving the desktop split.
- GitHub Pages run `36341470585` for exact HEAD `ad1c4b9cb9cd546b99f24fce85ae1712aa8ec739` completed successfully.
- This is a preview/UI milestone only. It is not a new Medical Lock, Human Medical Affairs approval, Regulatory approval, merge approval or Go-Live authorization.

### Waiting Times Compare refinement — Product Owner decision (2026-09-27)

- In `Compare`, show the existing top-level 2018, 2025 and Practical impact sections directly.
- If an existing `compare.nested` block is present, keep all of it unchanged but place it behind one collapsed neutral disclosure labelled `Additional comparison details` / `Weitere Vergleichsdetails`.
- Do not create that disclosure where `compare.nested` is absent.
- `Action` remains unchanged and continues to show its existing scenario-specific nested blocks.
- `changesLibrary` strings, IDs, levels, refs, recommendation strength, numbers, units and source mappings must remain unchanged.
- The observed EN/DE Waiting Times structure difference is a separate Medical/source review point: EN currently has no `compare.nested`; DE currently has three `compare.nested` scenario blocks that overlap in subject matter with Action. Do not harmonize, delete or rewrite that structure during this UI pass.
- This is presentation-only in `Esur2`; no design transfer to `Esur22` is authorized.

### Waiting Times Compare refinement — verified implementation

- Implemented in `KnoxiCoke/Esur2/main` at `63b3f9035fcffd66da947ab06417d80477c8ecc1` (`UI Phase 2D: collapse extra Compare details`).
- Changed files: `script.js`, `style.css`; `index.html` remained unchanged.
- `changesLibrary` was verified byte-identical to the preceding `ad1c4b9...` preview. The Action renderer was also verified byte-identical.
- Compare still renders the existing top-level 2018, 2025 and Practical impact sections directly. Any existing `compare.nested` content is preserved and placed behind one default-closed neutral disclosure: `Additional comparison details` / `Weitere Vergleichsdetails`.
- EN Waiting Times still has no `compare.nested`; DE Waiting Times still has its existing three `compare.nested` blocks. No harmonization was performed.
- GitHub Pages run `36342396957` for exact HEAD `63b3f9035fcffd66da947ab06417d80477c8ecc1` completed successfully.
- PR `#21` and PR `#22` were not changed. This remains a preview/UI milestone only, not a Medical, Regulatory, merge or Go-Live approval.


## Terminology / abbreviation UX audit — `UX_ABBREV_01`

Read-only audit performed 2026-09-27 against the live `KnoxiCoke/Esur2/main` preview at `63b3f9035fcffd66da947ab06417d80477c8ecc1`, using only the authorized ESUR sources for Medical/scientific terminology. `prototype.html` was excluded because it is not referenced by the live app entry point.

Scope/findings:

- User-visible abbreviations/short forms inventoried: `ESUR`, `HSR`, `IHR`, `NIHR`, `CMSC`, `ICM`, `GBCA`, `CM`/`KM`, `eGFR`, `CA-AKI`, `PC-AKI`, `HSG`, `CAPD`, `NSF`, `SCAR`, `ACR`, `ACR/NKF`, `ABCDE`, `CPR`, `EAACI`, `IV`/`IM`, `PAD`, `EVAR`, `RCTs`, plus common modality/source metadata such as `CT`, `MRI`/`MRT`, `EN`, `DE`, `PDF`, and the formula `CO₂`.
- Clear UX introduction gaps with an authorized-source-supported expansion available: `ESUR`, `CMSC`, `IHR`, `NIHR`, `ICM`, `GBCA`, `eGFR`, `HSG`, `CAPD`, `NSF`, `SCAR`, `ACR`, `CPR`, `EAACI`, `IV`, `IM`, `PAD`, and `EVAR`. Several are explained later or only in another module/source disclosure rather than at first visible use.
- `CMSC`: the app contains the full phrase `ESUR Contrast Media Safety Committee` in the disclaimer but does not bind it to `(CMSC)`; later screens use `CMSC` directly.
- `HSR`: used as the main navigation/title without an explicit in-app expansion. The authorized HSR sources use the HSR acronym contextually, but the reviewed authorized source material did not provide a clean abbreviation-list entry mapping `HSR = ...`; do not silently invent a formal expansion in production wording.
- `NIHR`: explicitly expanded in the NIHR module title, but is already used earlier on the HSR landing view. `IHR` is explicitly defined in the authorized Part 2 figure/abbreviation material but is not consistently introduced before use in the app.
- `ICM` and `GBCA`: Switch partially introduces them as `ICM (iodine-based)` / `GBCA (gadolinium-based)`; the authorized source definitions are `iodine-based contrast medium` and `gadolinium-based contrast agent`. Other modules use the acronyms without the local mapping.
- `CM` / `KM`: used in NIHR labels (`Culprit CM known` / `Auslösendes KM bekannt`). `CM` is explicitly defined in authorized Part 2 as contrast medium/media. No explicit `KM` abbreviation definition was found in the authorized source set; using the full word `Kontrastmittel` would avoid an unsupported abbreviation expansion.
- `eGFR`: used repeatedly with clinical thresholds but not expanded in the live app. The authorized 2018 and 2025 booklets explicitly define `estimated glomerular filtration rate (eGFR)`.
- `CA-AKI` and `PC-AKI`: expanded within the dedicated terminology card, but can also appear in other Practice Changes content where a user may encounter the acronym without first reading that card.
- `HSG`, `CAPD`, `NSF`, `EAACI`, `PAD`, and `EVAR`: visible abbreviations are not expanded in the normal visible app content at first use; their full forms are supported by the authorized sources. Some full forms appear only in collapsed source text or source references, which is not treated as adequate first-use explanation.
- `SCAR`: the current NIHR wording `severe non-immediate hypersensitivity reaction ... with danger signs (SCAR)` mirrors the authorized Part 2 pathway phrasing. The authorized sources separately define `SCAR` as `severe cutaneous adverse reaction`; the app does not display that expansion. This is an explanation gap, not a finding that the current pathway is contradicted.
- `ACR/NKF`: the authorized 2025 booklet itself uses `ACR/NKF Consensus 2020`. `ACR` is explicitly expanded in the authorized HSR sources; no `NKF` full-name expansion was found in the authorized ESUR source set. Do not add an NKF expansion to controlled Medical content without separate authorization for external research or another authorized source.
- `ABCDE` and `RCTs`: the authorized 2025 booklet uses these short forms without providing a reviewed full-form expansion in the authorized source set used for this audit. Do not silently expand them under Source-only mode.
- `CPR`, `IV` and `IM` have explicit full forms in HSR Part 1's abbreviation material; the German app partially clarifies CPR as `Reanimationsteam`, while the English acute view uses CPR directly.
- `CT`, `MRI`/`MRT`, `EN`, `DE`, `PDF` and `CO₂` are not treated as priority terminology defects in this audit; they are modality/language/source metadata or a chemical formula. `CO₂` is also described as carbon dioxide/Kohlendioxid within the Practice Changes topic.
- No app code or Medical wording was changed by this audit.

Remediation is authorized only for the Product Owner-approved presentation-only subset recorded below; any change to an existing locked Medical sentence remains separately governed.

### UX_ABBREV_01 presentation-only implementation authorization — Product Owner (2026-09-27)

Authorized only in `KnoxiCoke/Esur2`:

- add source-supported EN/DE first-seen or immediately adjacent abbreviation explanations for the READY presentation-only items;
- permitted READY items: `ESUR`, `CMSC`, `IHR`, `NIHR`, `ICM`, `GBCA`, `eGFR`, `SCAR`, `NSF`, `HSG`, `EAACI`, `ACR`, `CPR`, `PAD`, `EVAR`;
- existing locked Medical sentences, `changesLibrary`, recommendation strength, numbers, units, thresholds, source mappings and decision logic must remain byte-identical;
- EN and DE explanations must be added at parallel locations;
- use local explanation/disclosure UI rather than rewriting locked content;
- specifically prohibited from this implementation: changing or expanding `HSR`, `CM`/`KM`, `CAPD`, `PC-AKI`/`CA-AKI`, `NKF`, `ABCDE`, or `RCTs`;
- `CT`, `MRI`/`MRT`, `IV`/`IM`, `EN`, `DE`, `PDF`, and `CO₂` remain unchanged for this pass;
- after implementation, verify scope diff, desktop/mobile responsive behavior structurally, GitHub Pages deployment, and update this state file.

This authorization is UI/terminology presentation only. It is not a Medical Lock, Human Medical Affairs sign-off, Regulatory approval, merge approval or Go-Live authorization.

### UX_ABBREV_01 presentation-only implementation — verified

- Implemented only in `KnoxiCoke/Esur2/main` at `842e16ae44546061c70f291b92c2345f05049442` (`UI Phase 2E: add abbreviation explanations`).
- Changed files: `index.html`, `script.js`, `style.css`.
- Existing `i18n` Medical/content strings were verified byte-identical to the preceding `63b3f903...` preview. `changesLibrary` was verified byte-identical. The existing Action renderer was verified byte-identical.
- The implementation is additive: source-supported abbreviation data live in a separate presentation object; existing locked Medical sentences were not replaced or rewritten.
- Added source-supported presentation explanations for the authorized READY set: `ESUR`, `CMSC`, `IHR`, `NIHR`, `ICM`, `GBCA`, `eGFR`, `SCAR`, `NSF`, `HSG`, `EAACI`, `ACR`, `CPR`, `PAD`, and `EVAR`.
- No new expansion was added for the prohibited/deferred set: `HSR`, `CM`/`KM`, `CAPD`, `PC-AKI`/`CA-AKI`, `NKF`, `ABCDE`, or `RCTs`; `CT`, `MRI`/`MRT`, `IV`/`IM`, `EN`, `DE`, `PDF`, and `CO₂` remained unchanged.
- EN/DE are implemented at parallel UI locations: HSR first-seen disclosure; Switch and NIHR class disclosures; Previous-reaction EAACI disclosure; Acute CPR disclosure; and topic-local Practice Changes disclosures for hypersensitivity, waiting times, dialysis refinement, and new clinical scenarios.
- First-seen structure was checked in the live source: HSR abbreviation disclosure precedes the HSR subtitle; Switch disclosure precedes ICM/GBCA controls; NIHR disclosure precedes ICM/GBCA controls; Practice Changes explanations are inserted between selected-topic header and mode/body content.
- All new abbreviation disclosures are default-closed. Desktop and mobile responsive behavior was structurally checked in the committed DOM/CSS, including the existing `max-width: 820px` mobile breakpoint and one-column abbreviation rows on narrow viewports. No graphical browser screenshot QA was completed in this environment because the headless runtime could not resolve the deployed site; Product Owner visual inspection remains the final preview check.
- GitHub Pages run `36344710032` for exact HEAD `842e16ae44546061c70f291b92c2345f05049442` completed successfully.
- PR `#21` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remained open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`; neither was changed.
- This remains a preview/UI terminology milestone only. It is not a new Medical Lock, Human Medical Affairs approval, Regulatory approval, merge approval or Go-Live authorization.

### UX_ABBREV_01 contextual refinement authorization — Product Owner (2026-09-27)

Authorized only in `KnoxiCoke/Esur2`:

- abbreviation explanations must be context- and language-dependent;
- show an explanation only when the abbreviation is present in the currently visible content in the current language and is not already sufficiently introduced there;
- remove the global HSR-level IHR/NIHR abbreviation block;
- EN CPR may be explained only when the currently visible Acute output contains `CPR`; DE must not add a separate CPR disclosure because the existing German Medical string already includes `Reanimationsteam`;
- EAACI and other dynamic abbreviations must likewise appear only when the currently visible rendered content contains the abbreviation;
- topic-local Practice Changes abbreviation help must follow the same currently-visible-content rule, not just topic membership;
- existing locked Medical strings, `changesLibrary`, recommendation strength, numbers, units, thresholds, source mappings and decision logic must remain byte-identical;
- this is a presentation-only refinement in `Esur2`; no design transfer to `Esur22` is authorized.

This authorization supersedes only the placement/display behavior of the prior UX_ABBREV_01 presentation layer. It does not authorize any new abbreviation expansion or Medical content change.

### UX_ABBREV_01 contextual refinement — verified

- Implemented only in `KnoxiCoke/Esur2/main` at `ce28de6219a8f40af0ffb455ee944112ac227360` (`UI Phase 2F: contextualize abbreviation help`).
- Changed files: `index.html`, `script.js`; `style.css` remained unchanged from the preceding Phase 2E preview.
- Existing `i18n` Medical/content strings were verified byte-identical to `842e16ae...`. `changesLibrary` was verified byte-identical. The existing Action renderer was verified byte-identical.
- The global HSR-level IHR/NIHR abbreviation block was removed.
- Abbreviation disclosures now filter against the currently rendered visible text in the active language. Hidden subviews, hidden elements and content inside default-closed `details` are excluded from the visibility scan.
- Previous reaction: EAACI appears only when the currently visible Previous-reaction content contains `EAACI`.
- Acute: EN can show CPR only when the currently visible Acute content contains `CPR`; DE has no separate CPR disclosure.
- Switch: ICM/GBCA help remains available only while those acronyms are present in the visible Switch content.
- Tryptase: an IHR disclosure slot was added and becomes populated only when the currently visible Tryptase content contains `IHR`.
- NIHR: ICM/GBCA/SCAR are filtered against the currently visible NIHR content; NIHR itself is not redundantly added to the disclosure because the existing NIHR title already expands the term.
- Practice Changes: topic-local abbreviation candidates are now filtered against the currently visible selected-topic content and current Compare/Action state instead of being shown solely by topic membership; closed nested details do not trigger an abbreviation disclosure until opened.
- Existing source-supported organization mapping for ESUR/CMSC remains in the global source/disclaimer presentation layer.
- Desktop/mobile behavior was structurally rechecked against the unchanged responsive CSS; the existing abbreviation layout and `max-width: 820px` mobile behavior remain intact.
- GitHub Pages run `36345705818` for exact HEAD `ce28de6219a8f40af0ffb455ee944112ac227360` completed successfully.
- PR `#21` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remained open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`; neither was changed.
- This is a preview/UI terminology refinement only. It is not a new Medical Lock, Human Medical Affairs approval, Regulatory approval, merge approval or Go-Live authorization.

### UX_ABBREV_01 Phase 2F regression finding — verified, fix pending

Product Owner visual inspection of the deployed Phase 2F preview identified two regressions at exact `Esur2/main` HEAD `ce28de6219a8f40af0ffb455ee944112ac227360`:

- Abbreviation disclosures cannot stay open. Verified code cause: the document-level `toggle` listener calls `updateContextualAbbreviations()`; that function clears and re-renders the abbreviation slot via `slot.innerHTML`, recreating the native `<details>` element in its default-closed state immediately after a user opens it.
- HSR two-column layout, visibly Switch, is broken by the new abbreviation slot placement. Verified code cause: `#hsr-tab-switch` and the other Phase-2 HSR subviews are direct-child CSS grids whose placement rules were written for direct `.card` children. The newly inserted direct-child `.abbr-slot` participates in that grid as an additional item and shifts subsequent cards/output into unintended grid cells.

Status:
- Phase 2F deployment is technically deployed but **visually regressed and not accepted**.
- Do not treat `ce28de6219a8f40af0ffb455ee944112ac227360` as the accepted abbreviation UX.
- No Medical/content defect is implied by these UI regressions; existing locked Medical strings and `changesLibrary` remain protected.
- No further direct patching should be performed without browser-level visual verification across EN/DE, desktop/mobile, and all HSR tabs.
- Preferred next execution path: browser-capable ChatGPT Work or an equivalent coding agent with repository access, live-page inspection, and explicit visual regression verification before commit.

### UX_ABBREV_01 Phase 2F regression repair — deployed, desktop QA verified; narrow viewport QA pending (2026-09-27)

- The Product Owner explicitly authorized a commit-first preview-QA exception after the cloud browser refused local `file:` preview. Implemented only on `KnoxiCoke/Esur2/main` at `05b5589ab008786b64ab0c4a519e8dbe2977b179` (`UI: repair contextual abbreviation disclosure and HSR grids`). Changed files: `index.html`, `script.js`; `style.css` unchanged.
- Regression causes at preceding `ce28de6...`: a document-level `toggle` listener re-rendered the native abbreviation `<details>` via `innerHTML` immediately after opening; direct-child `.abbr-slot` elements participated in HSR card grids and displaced card placements.
- Repair: each HSR abbreviation slot is now inside an existing card, restoring the original direct-card grid structure. Abbreviation-only clicks/toggles do not request contextual re-render; the disclosure is retained when its candidate signature is unchanged, and its open state is preserved if the visible candidate list changes.
- Before/after byte guards: existing `i18n` Medical/content block, `changesLibrary`, the Medical/output renderers and the Action renderer were **byte-identical**. The only `script.js` edits were in the abbreviation presentation updater and document event listeners; no Medical string, Medical logic, source mapping, dose, threshold or clinical pathway was changed. `git diff --check` and `node --check script.js` passed.
- Exact GitHub Pages run `36346791649` completed **success** for that exact commit. The served `index.html` and `script.js` Git blob hashes matched the committed blobs (`237620371ad768a1b23329fdb8a4b020c88dcb0e`, `6f1a5123b21851450bb0d208b67824dfe071a584`). Deployed URL: `https://knoxicoke.github.io/Esur2/`.
- Browser QA on the deployed page at 1363 CSS px: Previous reaction EN/DE grid intact, EAACI present for emergency/severe and absent for mild; Acute DE mild without abbreviation, DE severe/arrest without separate CPR disclosure, EN severe/arrest with CPR disclosure opening/closing; Switch EN/DE original `intro/type/agent/output/safety` two-column areas restored, ICM/GBCA disclosure opens and remains open through ICM→GBCA change; Tryptase EN/DE `info/values/output` areas and IHR help; NIHR EN/DE original grid areas, ICM/GBCA help and SCAR only when severe/danger output contains SCAR. Practice Changes Waiting Times EN/DE Compare/Action filters eGFR against visible content and closed nested details; opening the relevant nested block reveals eGFR help. New clinical scenarios EN/DE Compare/Action filters HSG/PAD/EVAR against visible content. Hypersensitivity/ACR and dialysis/NSF disclosures were also opened. All observed abbreviation disclosures stayed open until closed. No desktop document-width overflow was observed in the checked views.
- **Narrow/mobile graphical browser QA remains unverified.** This cloud browser exposes a fixed 1363 CSS px viewport; available responsive/zoom keyboard actions did not change it, and no supported viewport-resize API is exposed. Static HTML/CSS inspection confirms all HSR subviews again have only the original direct `.card` children and the existing `max-width: 768px` grid stacking rules remain unchanged, but this is not a substitute for the requested narrow-viewport browser inspection. Do not mark this repair fully visually accepted until that check is performed.
- PR `#21` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remained open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`; neither was touched.
- This is a preview/UI-only deployment and desktop technical QA. It is **not** Source-QA approval, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory approval, merge/release approval or Go Live.

### UX_ABBREV_01 repair visual rejection — Product Owner (2026-09-27)

The Product Owner visually inspected the deployed repair at `Esur2/main` `05b5589ab008786b64ab0c4a519e8dbe2977b179` and **rejected the abbreviation UX / surrounding layout**.

Observed in Product Owner screenshots:
- desktop disclaimer/header became visually overloaded by the added ESUR/CMSC expansion line;
- abbreviation disclosure placement is intrusive and visually detached from the content hierarchy;
- an EAACI disclosure appears inside/at the bottom of the Previous-reaction recommendation area, creating poor spacing and an unintended extension of the recommendation surface;
- NIHR shows an empty `Abkürzungen` disclosure where no useful abbreviation content is currently shown;
- spacing around abbreviation blocks and adjacent content is inconsistent;
- Switch/selector presentation still looks visually degraded in the Product Owner's view, including cramped/awkward spacing around the contrast-class controls.

Governance consequence:
- `05b5589ab008786b64ab0c4a519e8dbe2977b179` is **not Product Owner accepted** despite the prior desktop browser-QA report.
- The prior statement “desktop QA verified” remains a record of the agent's technical/browser check, not Product Owner visual acceptance.
- The last Product Owner-accepted preview before the abbreviation-layer work is `Esur2/main` `63b3f9035fcffd66da947ab06417d80477c8ecc1` (Waiting Times Compare refinement).
- Recommended recovery path: restore the preview to the accepted `63b3f903...` visual baseline first, then redesign the abbreviation help as a smaller, explicitly reviewed presentation layer. Do not continue stacking fixes on the rejected abbreviation implementation.
- No Medical/content defect is implied. Medical strings, `changesLibrary`, recommendation strength, source mappings and clinical logic remain separately governed.
- Rollback was subsequently authorized by the Product Owner and executed as recorded below.

### Abbreviation-layer rollback to accepted visual baseline — verified (2026-09-27)

- Product Owner explicitly authorized restoration of `KnoxiCoke/Esur2` to the last accepted pre-abbreviation visual baseline `63b3f9035fcffd66da947ab06417d80477c8ecc1`.
- Rollback was implemented as a new history-preserving commit on `Esur2/main`: `ef336d83d915f0c908ee7aaba3f35af6bbab05a8` (`Rollback abbreviation UI to accepted 63b3f903 baseline`), parent `05b5589ab008786b64ab0c4a519e8dbe2977b179`. No force-reset was used.
- The new rollback commit tree is **exactly identical** to the target `63b3f903...` tree: `3bfd0aeff139743af0caf7a558ee35ed4c83b905`.
- Exact file/blob equivalence to `63b3f903...` was verified for the live app files:
  - `index.html` = `9a0649e15780cd76197445fa892c5ea10c86b34c`
  - `script.js` = `a1ceb62b4a2606ce60a4ce1e65f715ea4b510582`
  - `style.css` = `d756072af176bee976269a589ebb60e17c3e94c8`
- Therefore the Phase 2E/2F abbreviation-layer code and the rejected repair are no longer present in the currently served application tree. The accepted Waiting Times Compare refinement from Phase 2D remains.
- GitHub Pages run `36347882253` for exact rollback HEAD `ef336d83d915f0c908ee7aaba3f35af6bbab05a8` completed `success`.
- PR `#21` remains open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remains open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`; neither was changed.
- This rollback restores the Product Owner-accepted visual/content tree. It does not itself confer any new Source-QA, Internal Medical Lock, Human Medical Affairs, Regulatory, merge/release, conformity or Go-Live approval.
- Any future abbreviation UX must start from this restored baseline and require a new explicitly reviewed design approach before implementation.

### UX_ABBREV_01 minimal inline preview — deployed, desktop QA; mobile pending (2026-09-27)

- The Product Owner supplied a new inline-tooltip design and explicitly authorized a commit-first preview-QA exception after the local browser blocked `127.0.0.1`. This authorization applies only to `KnoxiCoke/Esur2/main` and does not touch PR `#21` or `#22`.
- Final preview HEAD: `d135d43ebbe44cca7588ef32bbe7dbede0a5a504`, tree `1b7836bac21a24182d51d010d44e81fb7c9e9c16`. The initial candidate `a7820a2791866da28dd4f0f04b8067bd9338ab53` exposed a button-click regression in deployed QA; `c46d8862969ab5f948d52ab84814802a8ddf96d9` repaired existing-button operation, and the final commit removed redundant NIHR annotation within the already-expanded NIHR module. No force update was used.
- Changed app files versus rollback: `index.html` adds one script reference, `style.css` adds inline underline and fixed tooltip styles, and new `abbreviations.js` contains only the presentation layer. `script.js` remains byte-identical to the accepted rollback blob `a1ceb62b4a2606ce60a4ce1e65f715ea4b510582`; therefore its `i18n` Medical/content block, `changesLibrary`, Medical/output renderers and Action renderer remain byte-identical. Existing header/disclaimer DOM and Medical text were not edited.
- The presentation layer annotates only exact visible occurrences from the previously audited READY set, in the current language, and leaves surrounding `textContent` unchanged. DE Acute CPR is excluded; NIHR inside its own module is excluded because its title already expands it. Prohibited/deferred expansions remain absent. A single fixed-position tooltip overlays the page without adding grid children or occupying card space.
- GitHub Pages runs `36349184106`, `36349909089` and final `36351501418` each completed successfully for their respective exact commits; the final run has head SHA `d135d43ebbe44cca7588ef32bbe7dbede0a5a504`. The served browser page was reloaded after the final run; its behavior reflects the final changes. Final GitHub blobs: `index.html` `2dfe8398116776e6ec660904d2f3831aefc89078`, `style.css` `aeb53ad26fe1698614efd802783931f6784f045e`, `abbreviations.js` `b546af8b4e0a7564f53dcd238c68b2cb72cd0178`.
- Deployed desktop browser QA at 1363 CSS px: Previous reaction EN severe emergency displays EAACI at its occurrence; the initial neutral view has no EAACI. Acute mild EN/DE has no CPR annotation; severe EN CPR opens its approved expansion and DE has no separate CPR annotation. Switch EN/DE retains its `intro/type/agent/output/safety` two-column grid, and ICM/GBCA/CMSC display inline; clicking the acronym in an existing class button still selects that class. Tryptase keeps its `info/values/output` grid and annotates visible IHR. NIHR keeps its original grid and has no empty abbreviation UI; ICM/GBCA appear in the neutral class controls, SCAR in the applicable severe/danger output, and no redundant NIHR annotation appears inside the module. Practice Changes Waiting Times EN/DE shows eGFR only when its text is visible in Compare/Action; Action nested content must be opened first. ACR, SCAR, NSF, HSG, PAD and EVAR were checked in their applicable visible Practice Changes states. Header/disclaimer has no added annotation line or abbreviation nodes.
- Tooltip interaction on the deployed page: one tooltip open at a time; clicking inside retains it; outside click and Escape close it; Enter and Space open it; a measured Practice Changes card height/width and document scroll width were unchanged before/after opening. No horizontal document overflow was observed in the checked desktop views. The original button-click regression was reproduced on the initial commit and verified repaired on the final commit.
- **Narrow/mobile graphical browser QA is still unverified.** This cloud browser reports a fixed `1363` CSS px viewport; F12, DevTools shortcut and browser zoom did not expose a narrower viewport. CSS/DOM structure was inspected, but that is not a mobile visual check. Product Owner visual acceptance also remains pending. Do not describe this preview as fully visually accepted.
- PR `#21` remains open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remains open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`. This is preview/UI only, not Source-QA, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory approval, technical release validation, merge/release approval or Go Live.

### Mobile Product Owner QA follow-up — NIHR severity + DE CPR wording (2026-09-27)

Product Owner mobile screenshots of deployed `Esur2/main` `d135d43ebbe44cca7588ef32bbe7dbede0a5a504` produced two new findings:

- **NIHR severity explanation UX:** the existing source-supported definitions for Mild / Moderate / Severe are currently displayed as one flowing explanatory sentence beneath the three severity buttons. Product Owner requests a clearer visual separation of the three existing definitions. This is a presentation-only issue if the wording itself remains unchanged. Any implementation must preserve the existing Medical wording exactly and may only restructure its visual presentation.
- **German Acute CPR wording:** current DE app wording remains `CPR-Team (Reanimationsteam) rufen.` / `CPR starten.`. Source review confirms the authorized 2025 acute source is English and states `Call the CPR team.` / `Start CPR.`; Part 1 explicitly defines `CPR = cardiopulmonary resuscitation`. The authorized official German 2018 ESUR source uses German terminology such as `Reanimationsteam verständigen` / `Reanimation` and no `CPR` occurrence was found in that German source. Because 2018 and 2025 must remain source-separated, the 2018 wording must not be used to silently rewrite the 2025 DE translation. The current DE CPR wording is therefore a **translation/Medical-string review point**, not a presentation-only abbreviation fix.
- No code change is authorized by this finding alone.


### NIHR severity presentation preview — verified commit; browser QA pending (2026-09-28)

- The Product Owner explicitly authorized a Preview-QA commit for the prepared NIHR patch on `KnoxiCoke/Esur2/main`. The new remote HEAD is `ef6116677ad36664d6e9a850a806ad1287cb7038`, parent `d135d43ebbe44cca7588ef32bbe7dbede0a5a504`, tree `dc715da57c6edda9c16cf1905dda724417140c79`.
- Only `script.js` and `style.css` changed. The remote blobs `edf7b5710a0d88e0c007b16f9a59e053b366086a` and `f7c2a7142a46b786b4bae0217bba188346259bea` matched the prepared local commit exactly. `index.html` and `abbreviations.js` were untouched.
- The renderer splits the existing `nihr_severity_hint` from the existing translated Mild/Moderate/Severe labels into three compact rows and subtly marks the selected row. No i18n source string or NIHR decision state/logic was edited. Removing only the new renderer and its call reconstructs the original `script.js` byte-for-byte. Local EN/DE render checks reconstructed the exact original `textContent` in neutral and each selected state; JS syntax and diff checks passed.
- The authorized 2025 Part 1 Table 3 (printed p. 6805 / PDF p. 8) states `Call the CPR team.` and `Start CPR.`; its abbreviation list (printed p. 6807 / PDF p. 10) defines CPR as `cardiopulmonary resuscitation`. Official German 2018 (printed p. 17 / PDF p. 9) states `Reanimationsteam verständigen.` for its own generalized reaction context. There is no authorized official German 2025 source in the set. The current app DE CPR strings were assessed read-only as `SUPPORTED — TRANSLATION`; candidate replacements remain unimplemented and require Product Owner / Medical review.
- At documentation time, no GitHub Pages workflow run was returned for the new commit. Desktop and narrow/mobile graphical QA of the new deployed build are pending. No Product Owner visual acceptance or new Medical/Regulatory approval is implied.
- PR `#21` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` remained open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`. Neither was changed.

### NIHR severity preview — deployed desktop QA verified (2026-09-28)

- GitHub Pages run `36354775371` for exact `Esur2/main` commit `ef6116677ad36664d6e9a850a806ad1287cb7038` completed `success`. The public preview is `https://knoxicoke.github.io/Esur2/`.
- In the deployed browser at 1363 CSS px, NIHR EN and DE each rendered three distinct rows from the original `nihr_severity_hint`. The row `textContent` reconstructed the original full translated hint exactly. Selecting Moderate/Moderat highlighted the corresponding row, and the selection persisted through EN→DE language switching. No horizontal document overflow was observed; both language views were inspected visually on desktop.
- Narrow/mobile browser QA was not possible in this cloud browser because the viewport remained fixed at 1363 CSS px. Product Owner mobile visual acceptance is still pending. This technical preview finding does not approve any Medical wording, logic, Regulatory status, merge or release.
- PR `#21` and PR `#22` were re-verified open Draft with unchanged heads `b388923110abe828fea6de469e71a5dd7a255880` and `969af23b108e49d5794c1d65f95b862b9dfebf04`.

### Product Owner mobile feedback — NIHR accepted in shown DE view; F02 severity help requested (2026-09-28)

- The Product Owner supplied mobile screenshots of the deployed preview commit `ef6116677ad36664d6e9a850a806ad1287cb7038`. The shown DE NIHR three-row presentation with selected `Moderat` received explicit positive visual feedback. This confirms the shown mobile DE view only; a separate EN mobile visual check was not supplied. It is a UI acceptance observation, not Medical approval.
- The second mobile screenshot shows the F02 Previous-reaction severity control with only `Mild / Moderat / Schwer` buttons and no explanatory definitions. The Product Owner requests the same *principle* of at-the-control help so users can recognize reaction types, not reuse of the NIHR definitions.
- Current F02 has no existing `severity_hint` Medical string to restructure. New explanatory EN/DE content is necessary and remains **NOT IMPLEMENTED / NOT MEDICAL-LOCKED**. Do not copy the NIHR skin-lesion/treatment definitions into F02.
- Authorized 2025 source basis for the proposed F02 immediate-reaction severity help: ESUR CMSC Guidelines 2025 booklet p. 6 (PDF p. 6), categories of immediate hypersensitivity reactions; HSR Part 1 Table 1, printed p. 6800 (PDF p. 3), ACR mild/moderate/severe symptom rows and the note to use the most intense symptom. The source explicitly says ACR and modified Ring-Messmer classifications do not entirely overlap and uses ACR for radiology practicality. No official German 2025 source is in the authorized set; any DE wording is a translation for review.
- A compact three-row explanation beside the F02 selector is the requested design direction. Because its symptom descriptions would be new Medical strings affecting real-case severity selection, exact EN/DE wording and transformation must undergo source review and a separate Medical Lock before implementation or preview deployment. No F02 code, logic, i18n, source mapping or PR changed in this feedback step.
- Live remote refs remained `Esur2/main` `ef6116677ad36664d6e9a850a806ad1287cb7038`; PR `#21` open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR `#22` open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`.

### F02 severity-help proposed Lock — source discrepancy blocks formal Lock (2026-09-28)

- An externally prepared EN/DE proposal reproduced all three ACR categories from 2025 HSR Part 1 Table 1 (printed p. 6800 / PDF p. 3) and the matching 2025 booklet p. 6. It proposed to mark that text complete for real F02 case support and record an Internal Medical Lock. An independent check against the authorized 2025 Part 2 Fig. 1 (printed p. 6814 / PDF p. 4), which explicitly governs *previous immediate hypersensitivity reaction* pathways, found material differences in its own ACR severity description. The proposed Lock was **not recorded**.
- Part 1 Table 1 says `laryngeal oedema, with hypoxia` under Severe; F02-specific Part 2 Fig. 1 says `laryngeal oedema with stridor`. These are not interchangeable conditions. Part 1 says `throat hoarseness, no dyspnoea` under Moderate; Fig. 1 adds `throat tightness/hoarseness without dyspnoea`. Part 1 says `diffuse erythema, no hypotension` and `mild bronchospasm, no hypoxia`; Fig. 1 says `diffuse erythema with stable vital signs` and `mild wheezing/bronchospasm`. Part 1 says `anaphylactic shock`; Fig. 1 says `generalized anaphylactic reaction/shock`. Fig. 1 also qualifies Mild cutaneous oedema as `limited`.
- Status: **SOURCE CONFLICT — REVIEW REQUIRED** for the claim that a Table-1-only compact list is complete as F02 decision support. The Table 1 list is source-supported *as a Table 1 rendering*, but source fidelity does not permit silently choosing it over the F02-specific Fig. 1 where conditions vary. Do not combine the conditions into a novel hybrid without Medical adjudication.
- The adult scope in Part 1/2025 booklet is supported, but adding an `Adults ≥18 years` information line would not by itself resolve whether F02 needs age gating for real-case use. That applicability question remains separate for Human Medical Affairs.
- Exact EN/DE F02 severity-help strings remain **NOT MEDICAL-LOCKED and NOT IMPLEMENTED**. Before a preview code change, the authorized Medical review must decide which source wording controls F02's severity selector, how to represent each material variant, and the adult-use boundary; then record an exact EN/DE Internal Medical Lock with source mapping. This finding does not change the existing F02 logic or retroactively reclassify the current code.
- Remote state remained `Esur2/main` `ef6116677ad36664d6e9a850a806ad1287cb7038`; PR `#21` and `#22` remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880` and `969af23b108e49d5794c1d65f95b862b9dfebf04`. Only this governance note was added to `Esur22/main/PROJECT_STATE.md`.

### F02 previous-IHR severity help — Part 2 Fig. 1 Internal Medical Lock (2026-09-28)

- The Product Owner chose the authorized 2025 HSR **Part 2 Fig. 1** (printed p. 6814 / PDF p. 4) as the controlling wording for an at-selector explanation of *previous immediate hypersensitivity reaction* severity in F02. The figure expressly labels its Mild/Moderate/Severe list as according to the American College of Radiology. This is a source-selection decision for this F02 help only; Part 1 Table 1 / booklet p. 6 remain separately documented variants and are not silently harmonized. The Part 2 paper explicitly concerns adults.
- Independent source read confirmed all Figure 1 items, including `limited cutaneous oedema`, `diffuse erythema with stable vital signs`, `throat tightness/hoarseness without dyspnoea`, `mild wheezing/bronchospasm`, `laryngeal oedema with stridor`, and `generalized anaphylactic reaction/shock`. No Part 1 substitutions such as `laryngeal oedema with hypoxia` or `mild bronchospasm without hypoxia` enter this Lock.
- **INTERNAL MEDICAL LOCK — exact source-faithful EN/DE strings for F02 severity help only:**

```text
EN flow_severity_scope = Previous immediate hypersensitivity reaction in adults (ACR classification).
EN flow_severity_mild_help = Scattered urticaria/pruritus; limited cutaneous oedema; itchy/scratchy throat; nasal congestion; sneezing/conjunctivitis/rhinorrhoea.
EN flow_severity_moderate_help = Diffuse urticaria/pruritus; diffuse erythema with stable vital signs; facial oedema without dyspnoea; throat tightness/hoarseness without dyspnoea; mild wheezing/bronchospasm.
EN flow_severity_severe_help = Diffuse erythema with hypotension; diffuse/facial oedema with dyspnoea; laryngeal oedema with stridor; severe wheezing/bronchospasm with hypoxia; generalized anaphylactic reaction/shock; cardiopulmonary arrest.
DE flow_severity_scope = Frühere unmittelbare Hypersensitivitätsreaktion bei Erwachsenen (ACR-Klassifikation).
DE flow_severity_mild_help = Vereinzelte Urtikaria/Pruritus; begrenztes kutanes Ödem; Jucken/Kratzen im Hals; nasale Kongestion; Niesen/Konjunktivitis/Rhinorrhö.
DE flow_severity_moderate_help = Diffuse Urtikaria/Pruritus; diffuses Erythem bei stabilen Vitalzeichen; Gesichtsödem ohne Dyspnoe; Engegefühl im Hals oder Heiserkeit, jeweils ohne Dyspnoe; mildes Giemen/milder Bronchospasmus.
DE flow_severity_severe_help = Diffuses Erythem mit Hypotonie; diffuses Ödem oder Gesichtsödem, jeweils mit Dyspnoe; Larynxödem mit Stridor; schweres Giemen oder schwerer Bronchospasmus, jeweils mit Hypoxie; generalisierte anaphylaktische Reaktion/Schock; kardiopulmonaler Stillstand.
```

- Traceability: `F02-SEV-SCOPE` → Part 2 title (printed p. 6811 / PDF p. 1) + Fig. 1 (p. 6814 / PDF p. 4), EN `SUPPORTED — CLOSE PARAPHRASE`, DE `SUPPORTED — TRANSLATION`; `F02-SEV-MILD/MOD/SEV` → Part 2 Fig. 1 severity legend (p. 6814 / PDF p. 4), EN `DIRECTLY SUPPORTED` (punctuation/segmentation only), DE `SUPPORTED — TRANSLATION`. All symptoms and the specified qualifiers are retained; slash groupings are preserved or translated with `jeweils` to retain shared conditions.
- These strings are locked for presentation-only F02 help; implementation may add i18n keys, a compact three-row display, and selection highlighting without changing existing Medical strings, F02 severity/routing logic, doses, outputs, source mappings or PR `#21`/`#22`. The adult scope line is informational; whether F02 requires an explicit age gate for real-case use remains a separate Human Medical Affairs question. No Human Medical Affairs sign-off, Regulatory assessment, merge/release approval or Go Live is implied.
- At this Lock milestone, no app code or PR was changed; `Esur2/main` remained `ef6116677ad36664d6e9a850a806ad1287cb7038` and PR `#21`/`#22` remained Draft at their recorded heads.

### F02 previous-reaction severity help — Preview integration and desktop QA (2026-09-28)

- `Esur2/main` commit `dc6b469ee6c7d99e5c180cc76ef79a1570d5a6de` (tree `1f1b89de11741a1c0b909a9e1d7e5f6c48793672`) adds the locked 2025 Part 2 Fig. 1 F02 severity help immediately under the existing Mild/Moderate/Severe selector. Changed files only: `index.html` (new compact three-row markup), `script.js` (eight exact EN/DE Internal Medical Lock strings and presentation-only selected-row rendering), and `style.css` (scoped row styles). The deployed blobs were `f4cf38efbf824e605218573000ab95e242df0cbf`, `535f7eae5a6e08cdbfb18ca890f0b4f4e0561471`, and `9bda02a8166a9984ce9e226d8f9bc67398d009e1` respectively.
- All eight newly added i18n values matched the exact Internal Medical Lock strings above byte-for-byte. Reversing only the new help markup, strings/render call and styles reconstructed the prior three files byte-for-byte. `node --check script.js` and `git diff --check` passed. Existing F02 decision logic/state/output, NIHR Medical strings, `changesLibrary`, doses, thresholds and source mapping were not edited.
- GitHub Pages run `36356936980` for exact commit `dc6b469ee6c7d99e5c180cc76ef79a1570d5a6de` completed `success`. Desktop browser QA of the deployed public Preview at 1363 CSS px showed three separately labeled EN and DE rows with source-faithful full text. Elective + Moderate selected the moderate row; EN→DE retained the chosen case and highlighted `Moderat`. No horizontal document overflow was observed. Desktop visual inspection showed a compact row layout.
- Narrow/mobile browser QA was unavailable in this cloud browser; Product Owner mobile inspection and F02 visual acceptance remain pending. This preview milestone does not constitute Human Medical Affairs sign-off, Regulatory assessment, merge/release approval or Go Live. The separate age-gating question remains open.
- PR `#21` and PR `#22` were re-verified open Draft and unchanged at `b388923110abe828fea6de469e71a5dd7a255880` and `969af23b108e49d5794c1d65f95b862b9dfebf04`; `Esur22/main` application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`.

### F05 ACR + Ring–Messmer proposal — superseded before implementation (2026-09-28)

- Product Owner chose ACR severity definitions at the existing F05 Mild/Moderate/Severe selector and a separate, non-routing Ring–Messmer Grades I–IV reference. Authorized source: 2025 HSR Part 1 Table 1 (printed p. 6800 / PDF p. 3), Table 2 (printed p. 6801 / PDF p. 4), Part 1 classification rationale (printed p. 6799 / PDF p. 2), and 2025 ESUR booklet p. 6. Part 1 says the systems do not fully overlap and uses ACR for radiological acute management; an ACR-to-Ring grade mapping is prohibited. The Part 2 Fig. 1 F02 wording remains separate.
- Source QA: the ACR lists retain every Table 1 symptom and discriminating qualifier, and the scope/note retains the strongest-symptom rule. The Ring reference retains every Table 2 entry in Skin, Abdomen, Airways and Cardiovascular columns for all four grades, including both numerical thresholds and the rule that no symptom is mandatory. EN is `SUPPORTED — CLOSE PARAPHRASE` for punctuation/segmentation and the explicit UI separation note; DE is `SUPPORTED — TRANSLATION`. No official German 2025 source is in the authorized project set.
- **Historical EN/DE source-reviewed draft, superseded for UI scope before implementation** (not Human Medical Affairs sign-off):

```text
EN acute_severity_scope = Acute immediate hypersensitivity reactions in adults (ACR classification). Use the most intense symptom for classification.
EN acute_severity_mild_help = Nasal congestion; sneezing/conjunctivitis/rhinorrhoea; limited/scattered urticaria and pruritus; cutaneous oedema; limited itchy/scratchy throat.
EN acute_severity_moderate_help = Diffuse urticaria and pruritus; diffuse erythema without hypotension; facial oedema without dyspnoea; throat hoarseness without dyspnoea; mild bronchospasm without hypoxia.
EN acute_severity_severe_help = Diffuse/facial oedema with dyspnoea; diffuse erythema with hypotension; laryngeal oedema with hypoxia; severe bronchospasm with hypoxia; anaphylactic shock; cardiopulmonary arrest.
EN acute_ring_title = Ring–Messmer classification (separate reference, Grades I–IV)
EN acute_ring_note = ACR and Ring–Messmer do not fully overlap. The selector above follows ACR. For Ring–Messmer, classify by the most severe symptom; no single symptom is mandatory.
EN acute_ring_i = Skin: itch, flush, urticaria, angioedema; abdomen: –; airways: –; cardiovascular: –.
EN acute_ring_ii = Skin: itch, flush, urticaria, angioedema; abdomen: nausea, cramps; airways: rhinorrhoea, hoarseness, dyspnoea; cardiovascular: tachycardia (>20 bpm rise), hypotension (>20 mmHg drop in systolic blood pressure), arrhythmia.
EN acute_ring_iii = Skin: itch, flush, urticaria, angioedema; abdomen: vomiting, defecation; airways: laryngeal edema, bronchospasm, cyanosis; cardiovascular: shock.
EN acute_ring_iv = Skin: itch, flush, urticaria, angioedema; abdomen: vomiting, defecation; airways: respiratory arrest; cardiovascular: cardiac arrest.
DE acute_severity_scope = Akute unmittelbare Hypersensitivitätsreaktionen bei Erwachsenen (ACR-Klassifikation). Für die Einstufung das am stärksten ausgeprägte Symptom verwenden.
DE acute_severity_mild_help = Nasale Kongestion; Niesen/Konjunktivitis/Rhinorrhö; begrenzte/vereinzelte Urtikaria und Pruritus; kutanes Ödem; begrenztes Jucken/Kratzen im Hals.
DE acute_severity_moderate_help = Diffuse Urtikaria und Pruritus; diffuses Erythem ohne Hypotonie; Gesichtsödem ohne Dyspnoe; Heiserkeit ohne Dyspnoe; milder Bronchospasmus ohne Hypoxie.
DE acute_severity_severe_help = Diffuses Ödem oder Gesichtsödem, jeweils mit Dyspnoe; diffuses Erythem mit Hypotonie; Larynxödem mit Hypoxie; schwerer Bronchospasmus mit Hypoxie; anaphylaktischer Schock; kardiopulmonaler Stillstand.
DE acute_ring_title = Ring–Messmer-Klassifikation (separate Referenz, Grade I–IV)
DE acute_ring_note = ACR und Ring–Messmer sind nicht vollständig deckungsgleich. Die Auswahl oben folgt ACR. Bei Ring–Messmer nach dem schwersten Symptom einstufen; kein einzelnes Symptom ist zwingend erforderlich.
DE acute_ring_i = Haut: Juckreiz, Flush, Urtikaria, Angioödem; Abdomen: –; Atemwege: –; Herz-Kreislauf: –.
DE acute_ring_ii = Haut: Juckreiz, Flush, Urtikaria, Angioödem; Abdomen: Übelkeit, Krämpfe; Atemwege: Rhinorrhö, Heiserkeit, Dyspnoe; Herz-Kreislauf: Tachykardie (Anstieg >20 Schläge/min), Hypotonie (systolischer Blutdruckabfall >20 mmHg), Arrhythmie.
DE acute_ring_iii = Haut: Juckreiz, Flush, Urtikaria, Angioödem; Abdomen: Erbrechen, Defäkation; Atemwege: Larynxödem, Bronchospasmus, Zyanose; Herz-Kreislauf: Schock.
DE acute_ring_iv = Haut: Juckreiz, Flush, Urtikaria, Angioödem; Abdomen: Erbrechen, Defäkation; Atemwege: Atemstillstand; Herz-Kreislauf: Herzstillstand.
```

- This proposed Preview scope was superseded before implementation: three compact ACR help rows beside the existing severity buttons; the selected ACR row may be highlighted; a separate Ring–Messmer reference was initially contemplated but is now excluded. The reference must not change F05 state, decision/routing, management, existing Medical text, doses, thresholds or source mappings. F05 adult-age gating remains a separate Human Medical Affairs question. No PR #21/#22 or Esur22 application change is authorized by this text lock.
- At this documentation milestone, `Esur2/main` remained `dc6b469ee6c7d99e5c180cc76ef79a1570d5a6de`; PR #21/#22 remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880` and `969af23b108e49d5794c1d65f95b862b9dfebf04`.

### F05 selector — ACR-only final Preview text lock (2026-09-28)

- The Product Owner superseded the separate Ring–Messmer reference proposal **before any F05 app implementation**. F05 is an acute radiological ACR Mild/Moderate/Severe management interface; 2025 HSR Part 1 explicitly uses ACR for this context (printed p. 6799 / PDF p. 2). Part 1 Table 1 (printed p. 6800 / PDF p. 3) and the 2025 booklet p. 6 control the at-selector F05 text. Ring–Messmer Table 2 is not added to the F05 UI. F02 remains separately controlled by Part 2 Fig. 1 (printed p. 6814 / PDF p. 4).
- The Part 1 Table 1 vs Part 2 Fig. 1 English source variants are preserved within their respective F05 and F02 contexts. Examples: `laryngeal oedema with hypoxia` (F05) vs `with stridor` (F02); `throat hoarseness without dyspnoea` (F05) vs `throat tightness/hoarseness without dyspnoea` (F02); `diffuse erythema without hypotension` (F05) vs `with stable vital signs` (F02). Do not silently harmonize. ACR remains the classification in both; the lists are source variants, not byte-identical definitions.
- **ACTIVE INTERNAL TEXT LOCK — only these eight EN/DE F05 strings:**

```text
EN acute_severity_scope = Acute immediate hypersensitivity reactions in adults (ACR classification). Use the most intense symptom for classification.
EN acute_severity_mild_help = Nasal congestion; sneezing/conjunctivitis/rhinorrhoea; limited/scattered urticaria and pruritus; cutaneous oedema; limited itchy/scratchy throat.
EN acute_severity_moderate_help = Diffuse urticaria and pruritus; diffuse erythema without hypotension; facial oedema without dyspnoea; throat hoarseness without dyspnoea; mild bronchospasm without hypoxia.
EN acute_severity_severe_help = Diffuse/facial oedema with dyspnoea; diffuse erythema with hypotension; laryngeal oedema with hypoxia; severe bronchospasm with hypoxia; anaphylactic shock; cardiopulmonary arrest.
DE acute_severity_scope = Akute unmittelbare Hypersensitivitätsreaktionen bei Erwachsenen (ACR-Klassifikation). Für die Einstufung das am stärksten ausgeprägte Symptom verwenden.
DE acute_severity_mild_help = Nasale Kongestion; Niesen/Konjunktivitis/Rhinorrhö; begrenzte/vereinzelte Urtikaria und Pruritus; kutanes Ödem; begrenztes Jucken/Kratzen im Hals.
DE acute_severity_moderate_help = Diffuse Urtikaria und Pruritus; diffuses Erythem ohne Hypotonie; Gesichtsödem ohne Dyspnoe; Heiserkeit ohne Dyspnoe; milder Bronchospasmus ohne Hypoxie.
DE acute_severity_severe_help = Diffuses Ödem oder Gesichtsödem, jeweils mit Dyspnoe; diffuses Erythem mit Hypotonie; Larynxödem mit Hypoxie; schwerer Bronchospasmus mit Hypoxie; anaphylaktischer Schock; kardiopulmonaler Stillstand.
```

- EN: `SUPPORTED — CLOSE PARAPHRASE` (punctuation/compact list), DE: `SUPPORTED — TRANSLATION`. No official German 2025 source in the authorized set. Implementation may add only these keys and compact three-row presentation/highlighting. Existing F05 state, logic, outputs, medical wording, doses, source mapping and PR #21/#22 remain unchanged. Adult applicability/gating remains a separate Human Medical Affairs question. No Human Medical Affairs/Regulatory sign-off is implied.

### F05 ACR-only acute severity help — Preview integration and desktop QA (2026-09-28)

- `Esur2/main` commit `9f6b6b7051d09962e785ce611a49ac499b6e2cf9` (tree `a06cda7b136da827dac2899906ce2c9df91dccb3`) adds the active F05 Part 1 Table 1 ACR help under the existing acute Mild/Moderate/Severe buttons. Only `index.html`, `script.js`, `style.css` changed; corresponding deployed blobs `ddb46e776f59b856cc0ba1cb0baf4538b282ebb7`, `a54d093187cd1b8d4d2bc124329fff705817404e`, `6a74bd4704d2a1d88294ba6e1e4efb65a5f08db1` matched the locally reviewed tree. No Ring–Messmer UI was added.
- The eight new EN/DE i18n values matched the active F05 text lock byte-for-byte. The diff adds only three severity rows, their strings, scoped selected-row styling/rendering, and a selector scope correction to keep F02 row highlighting independent. Existing F05 outputs/management, state, doses, pathway logic, `changesLibrary`, NIHR/F02 Medical strings, and source mappings were untouched. `node --check script.js` and `git diff --check` passed.
- GitHub Pages run `36358685708` for exact commit `9f6b6b7051d09962e785ce611a49ac499b6e2cf9` completed `success`. Desktop browser QA of the deployed Preview at 1363 CSS px showed EN/DE full ACR rows, selected Mild then Moderate row, and Moderate selection preserved across EN→DE. No horizontal overflow. F02 still rendered its separate Part 2 Fig. 1 EN/DE strings, including DE `Larynxödem mit Stridor`, while F05 rendered `Larynxödem mit Hypoxie`. The two source variants were not harmonized.
- Narrow/mobile graphical QA could not be performed in the fixed cloud-browser viewport; Product Owner visual acceptance remains pending. The adult informational scope does not resolve age gating. No Human Medical Affairs, Regulatory, merge, release, or Go Live approval is implied.
- PR #21/#22 were re-verified open Draft with unchanged heads `b388923110abe828fea6de469e71a5dd7a255880` and `969af23b108e49d5794c1d65f95b862b9dfebf04`; `Esur22/main` application baseline remained `1ebbe97b555673dd59c5c708532d39040291c303`.

### Product Owner mobile feedback — severity lists, Switch/NIHR layout, CA-AKI tooltip (2026-09-28)

- Mobile screenshots of deployed `Esur2/main` `9f6b6b7051d09962e785ce611a49ac499b6e2cf9` showed F02 and F05 severity criteria still visually flowing with semicolons. Product Owner requested symptom bullets in each of the three rows. Presentation may split the existing `flow_severity_*_help` and `acute_severity_*_help` values at semicolon-space boundaries, retaining all i18n Medical strings byte-identical and allowing reconstruction of each original string from list items.
- Switch feedback: the right Possible alternatives pane stretches to the entire left input height and puts Safety note far below its short result. Move the existing safety content immediately under the existing alternative result and make the right pane content-height; do not edit the warning text, alternative rules or source mapping.
- NIHR feedback: the DE `Kontrastmittelklasse unbekannt` control can overflow its button at narrow widths. Permit intraword wrapping for that control only; preserve its label bytes, value and selection behavior.
- The Product Owner explicitly superseded the 2026-09-27 `UX_ABBREV_01` prohibition **for CA-AKI only** in the minimal inline abbreviation tooltip layer. Authorized 2025 ESUR booklet p. 15 (PDF p. 15) spells out `contrast-associated acute kidney injury (CA-AKI)`. Exact presentation-only tooltip values selected: EN `CA-AKI → contrast-associated acute kidney injury` (`DIRECTLY SUPPORTED`), DE `CA-AKI → kontrastmittelassoziierte akute Nierenschädigung` (`SUPPORTED — TRANSLATION`, not an official German 2025 wording). Existing app text already introduces the English long form in the terminology card; annotation should explain later occurrences without changing that Medical text.
- `PC-AKI` and all other previously prohibited/deferred abbreviation expansions remain excluded. No Medical i18n or `changesLibrary` wording, doses, thresholds, F02/F05/NIHR/Switch logic, state, source mapping or PR #21/#22 is authorized to change. This UI/source decision is not Human Medical Affairs or Regulatory approval.
- At this decision milestone no Preview commit had been made; live `Esur2/main` remained `9f6b6b7051d09962e785ce611a49ac499b6e2cf9`, and PR #21/#22 remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880` / `969af23b108e49d5794c1d65f95b862b9dfebf04`.

### Mobile UX follow-up — Preview integration and desktop QA (2026-09-28)

- The authorized Preview patch was committed to `Esur2/main` as `75243d5cba1b87b7d941cbda497fa9cd25536915` (tree `ee63b11366dbb0bbbbc28afe2e7067bed5179ad2`). Compared with `9f6b6b7051d09962e785ce611a49ac499b6e2cf9`, exactly four files changed: `abbreviations.js` (+2/-0), `index.html` (+11/-12), `script.js` (+18/-0), `style.css` (+27/-16). The deployed file blobs matched the reviewed local tree.
- F02 Part 2 Fig. 1 and F05 Part 1 Table 1 severity criteria now render as separate bullet items under each of their existing three severity labels. The renderer splits the existing EN/DE i18n value only at `; ` and preserves an exact joined reconstruction of the original text. Each mild/moderate/severe row yields 5/5/6 items in both languages. No i18n source value or medical word was changed; the Part 2 versus Part 1 ACR wording remains source-specific.
- Switch: the existing Safety note follows the alternative result inside the right output card, which no longer stretches to the full input-column height. Existing safety text and alternative rules are unchanged. NIHR: only the unknown-contrast-class button permits intraword wrapping. CA-AKI: the existing visible-occurrence tooltip layer now exposes EN `contrast-associated acute kidney injury` and DE `kontrastmittelassoziierte akute Nierenschädigung`; underlying Practice Changes text is unchanged. DE tooltip remains a translation, not official German ESUR 2025 wording. PC-AKI remains excluded.
- Local guards: `node --check script.js`, `node --check abbreviations.js`, `git diff --check` passed. The six EN/DE F02/F05 severity-list values each round-tripped byte-identically when list items were rejoined with `; `. No `changesLibrary` changes, Medical source strings, doses, thresholds, pathway logic, state, source mapping or PR #21/#22 changes.
- GitHub Pages run `36404933823` for exact Preview commit completed `success`. Desktop Cloud Browser QA at 1363 CSS px verified F02 EN/DE and F05 DE bullet lists, selected-row presentation, zero horizontal overflow, the Switch output/safety adjacency including a chosen group, the DE NIHR unknown-class button's wrapped geometry and click response, and CA-AKI tooltip buttons in the DE/EN renale terminology and Practical impact views. The cloud browser had a fixed viewport, so narrow/mobile graphical QA is still pending Product Owner review on a phone. The screenshot-based feedback initiated this patch.
- PR #21 and #22 remained open Draft with heads `b388923110abe828fea6de469e71a5dd7a255880` / `969af23b108e49d5794c1d65f95b862b9dfebf04`. `Esur22/main` application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`; no Esur22 app code was changed. This Preview milestone is not Human Medical Affairs, Regulatory, merge, release or Go Live approval.

### NIHR compact result and laboratory wording observation (2026-09-28)

- Product Owner screenshot showed the NIHR right result card occupying nearly the full height of the left case inputs despite a short scope-guard result. `Esur2/main` Preview commit `a7bace51c1fcd84c603bee5d025dc372273f2f02` changes only `style.css` (+8/-2; blob `ca7e0f406be5d7397d8390877eba3d90733d41e7`): `#hsr-tab-nihr > .card--output` has `min-height:0; align-self:start`, and the neutral `::before` placeholder likewise uses content height and 20px padding. Existing grid, cards, NIHR state, decision logic, Medical text and `changesLibrary` are unchanged. `git diff --check` passed; remote compare confirmed `style.css` as the only changed file.
- Pages run `36406853519` completed `success` for that exact commit. Desktop Cloud Browser after reload confirmed the deployed CSS rule, an approximately 62px neutral placeholder, and an approximately 115px selected-result card for Severe + GBCA + culprit known with no horizontal overflow. The short source-scope warning text remains unchanged. The fixed cloud-browser viewport cannot establish narrow/mobile graphical acceptance; Product Owner phone QA is pending.
- Separate read-only source observation: the existing EN/DE `laboratory_interference` Practice Changes card includes an editorial bilingual comparison in its 2018 column. Official ESUR Version 10.0 English C.6, printed p. 30 (PDF p. 31), says urine collection should not be done within 24 hours of CM administration; official German Version 10.0 C.6, printed p. 41 (PDF p. 21), uses `Sammelurin sollte für 24 Stunden unterbleiben`. The EN UI currently quotes the German word `Sammelurin` to flag that difference; the Product Owner questions its usefulness to an English reader. This is a real wording/scope difference in the official 2018 versions, not an EN/DE tooltip issue. No Medical card text was changed in this patch. Any rewrite of the audited `changesLibrary` card should be a separate source/Medical review with explicit EN/DE lock and the project's `BLIND_REQUIRED` audit handling (24-hour instruction and EN/DE meaning difference), not folded into a CSS Preview correction.
- PR #21/#22 remain open Draft with unchanged heads `b388923110abe828fea6de469e71a5dd7a255880` / `969af23b108e49d5794c1d65f95b862b9dfebf04`. `Esur22/main` application baseline remains `1ebbe97b555673dd59c5c708532d39040291c303`. No Human Medical Affairs, Regulatory, merge, release or Go Live approval follows from this Preview.

### Four technical Preview fixes — deployed desktop QA verified (2026-09-28)

- Authorized scope: four technical/UI defects only in `KnoxiCoke/Esur2/main`. Commit `69550bd8cd69acc6b9b5c6b42f9268a81b79854c` builds directly on `a7bace51c1fcd84c603bee5d025dc372273f2f02`. Remote compare shows exactly one changed file, `script.js` (+64/-24). Its deployed Git blob `1c6301ac7d71e51466a46daa29d5a9664dea8fdb` matches both the reviewed candidate and the served Pages script.
- F09: the output now has explicit default/invalid/result state. The deployed browser kept the invalid warning in the correct language after valid→invalid→Calculate→EN→DE, after invalid empty inputs from the start through subview render and DE→EN, and after negative inputs through DE→EN. A valid 1/4 test pair still produced the same 3.20 ng/mL threshold and re-rendered in DE. Reset cleared both inputs and returned to the default instruction. Existing `(1.2 * baseline) + 2` formula and all Medical text remained unchanged.
- F09 accessibility: existing `tryptase_baseline` / `tryptase_acute` translations now set the accessible labels. The browser accessibility tree showed EN `Baseline tryptase in ng/mL` / `Acute tryptase in ng/mL` and DE `Baseline-Tryptase in ng/mL` / `Akute Tryptase in ng/mL`.
- Practice Changes: topic-button DOM is retained during topic selection; active styling and `aria-current` update in place while the selected detail re-renders. On the deployed page, a mouse click on the visible CA-AKI letters selected the topic and kept the tooltip anchored (EN/DE); Enter and Space selected it and retained keyboard focus on the topic button; Escape closed the tooltip without losing focus; repeat Enter reopened it. Normal ESUR tooltip interaction in the HSR view, local Compare/Action and topic search also worked. On the wrapped EN title, clicking the geometric center of the abbreviation element can land on surrounding title space; that selects the topic but is not a click on the visible abbreviation letters.
- Disclaimer: at 1363 CSS px, the complete text remains visible in EN/DE and the element has no `role=button`, `tabindex` or `aria-expanded`; desktop click does not toggle an invisible state. A `max-width: 768px` media-query listener preserves the existing mobile role, focusability, Enter/Space and More/Less CSS behavior. Narrow/mobile browser runtime QA was unavailable in this fixed-width cloud browser; Product Owner phone QA remains pending.
- Before commit: `node --check script.js`, `node --check abbreviations.js`, and `git diff --check` passed. Existing `i18n` and `changesLibrary` blocks were byte-identical to the parent; formula was byte-identical. No Medical wording/logic, doses, units, thresholds, classifications, source mappings, Switch content/layout, PAD/EVAR, F05 or salbutamol content changed. `abbreviations.js`, `index.html`, and `style.css` were unchanged.
- GitHub Pages run `36412400623` completed `success` for exact commit `69550bd8cd69acc6b9b5c6b42f9268a81b79854c`. `Esur22/main` application code was untouched. PR #21 remains open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR #22 remains open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`.
- This is Preview/technical QA only, not Source-QA approval, Internal Medical Lock, Human Medical Affairs sign-off, Regulatory assessment, controlled merge/release approval or Go Live.

### F02 safety-heading normalization — deployed desktop QA verified (2026-09-28)

- Product Owner authorized only the visible F02 safety-heading label in the Preview. `Esur2/main` commit `148635bfd551fcd5f9babac4bdb712bfdcc35d10` builds directly on `69550bd8cd69acc6b9b5c6b42f9268a81b79854c`. Remote compare shows only `script.js` and `index.html`, three line-value replacements: EN `safety_net: "Safety net"` → `"Safety note"`; DE `safety_net: "Safety net"` → `"Sicherheitshinweis"`; active HTML F02 fallback `Safety net` → `Safety note`. The internal key `safety_net` is unchanged. `prototype.html` is untouched.
- Exact reverse reconstruction of the three replacements restored both parent files byte-for-byte. Thus `flow_safety` EN/DE, every other Medical/content string, `changesLibrary`, formulas, decision logic, source mappings, Switch and NIHR values were unchanged. `node --check script.js` and `git diff --check` passed. Remote blobs `script.js` `b1fb8cdd9c12fb5bac5b0b9d65ff6d5dc0ad2c63` and `index.html` `192d13b374cc57f447f6c2682962806cadbe823d` matched the reviewed candidate and served Pages files.
- GitHub Pages run `36414902448` completed `success` for exact Preview commit. Deployed browser EN showed F02 `Safety note` and unchanged `flow_safety` text; DE showed F02 `Sicherheitshinweis` and unchanged `flow_safety` text. No active-app visible DE `Safety net` remained. Switch continued to show EN `Safety note` and DE `Sicherheitshinweis`.
- **Pre-existing NIHR visibility clarification:** the current live NIHR UI has no rendered `nihr_safety_note_title` heading in either language, before or after this patch. Its unused i18n values remain EN `Safety note` and DE `Sicherheitshinweis`, unchanged. The request's expectation that NIHR would continue to *show* this heading cannot be confirmed; adding a visible NIHR heading was expressly outside this F02-only scope and was not done.
- PR #21 remained open Draft at `b388923110abe828fea6de469e71a5dd7a255880`; PR #22 remained open Draft at `969af23b108e49d5794c1d65f95b862b9dfebf04`. `Esur22/main` application code was untouched. This is Preview/presentation QA only, not Human Medical Affairs, Regulatory, merge/release or Go Live approval.
