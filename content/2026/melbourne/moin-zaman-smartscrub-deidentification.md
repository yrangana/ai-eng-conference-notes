---
title: "Why Most AI De-Identification Fails in Production, And How We Built One Lawyers Actually Trust"
speakers: "Moin Zaman (Co-founder, Smartnote)"
day: 2
date: 2026-06-04
time: "15:40"
duration: 18
room: "AI Engineering"
summary: "The LLM should not be your privacy boundary; reversible de-identification only earns lawyers' trust when mappings, overrides and audit history are built into the application."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/moin-zaman.php"
slides: "/2026/melbourne/slides/moin-zaman-smartscrub-deidentification/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Moin Zaman", "linkedin": ""}]
---
## Summary
Smartnote's naive detect-and-replace pipeline failed on nicknames, identifying context and over-redaction that left the model nothing to work with. SmartScrub treats placeholders as stable, neutral, mapping-backed contracts, stores provenance and revisions so text can be safely reversed after edits, and makes lawyer review a core part of the system. Users' corrections become reusable rules.

## Key takeaways

1. **Thesis: "the downstream model, the LLM, should not be treated as a privacy boundary."** The boundary should be the application architecture, which covers everything around the model that you control:
   - Ingestion, mapping, storage, logs and permissions.
   - De-identifying text "seems easy" (find names, dates, addresses, numbers).
   - The hard part "was building a system that a lawyer would trust even after it made a small mistake".
   - To a lawyer, one misnamed entity doesn't look like a bug. It looks like "we can't trust the product."

2. **Origin: a legal assistant hit a trust wall.**
   - Smartnote is an AI legal assistant and notetaker for small-to-medium family-law firms.
   - It records or ingests meeting transcripts and helps with next steps such as follow-up letters, file notes, affidavits and research, "almost like a junior lawyer or like a paralegal."
   - Before lawyers asked what AI could do, they asked "what's the exposure here?" SmartScrub grew out of that.
   - His co-founder Max is a practising family lawyer.

3. **The lawyers' "anxiety hierarchy".**
   - (1) Training risk: will client material improve a model or surface somewhere else?
   - (2) Residency and tenancy: where the data lives, who can access it, what crosses the border.
   - (3) Public-platform fear: the headline risk of confidential files ending up in the wrong system, log, support ticket or breach.
   - Family-law material includes children's names, schools, medical details, finances and allegations.
   - Identifying context goes beyond PII: an obscure suburb, a school name or a file name.
   - "Lawyers don't think like IT admins. They think more like risk managers but with billable hours."

4. **Contractual trust versus structural trust, and often both are needed.**
   - Enterprise AI plans give contractual trust (no training, isolation, retention limits), but that "is still trust in a vendor."
   - Reversible de-identification gives structural trust: raw text never crosses the boundary, so "if the LLM only sees `[PERSON_1]`, there is less raw identity to leak."
   - The cost is more friction and harder engineering.
   - The talk deliberately sits at the application boundary, not across the whole privacy stack (private inference, TEEs, differential privacy, MPC/federated learning, homomorphic encryption). The reason: "a small law firm isn't gonna jump and adopt an advanced encryption technique in a week."

5. **The naive pipeline demos well and fails in practice.** It detects PII, replaces it, sends it to the LLM, then string-replaces back.
   - Lawyers' responses on real transcripts: "That nickname identifies the client," "This organisation identifies the matter," "Will it remember my correction next time?", "Can I prove what was sent to the LLM?"
   - They evaluated on synthetic data plus lawyer-nominated meeting transcripts.
   - The evals measured missed entities, false positives, mapping stability, and whether re-identification still worked after lawyers edited the text.
   - Conclusion: "this wasn't a neat NLP problem, but it was more like a systems problem."

6. **Failure modes.**
   - **Over-redaction.** "Over-redaction protects privacy, then quietly destroys usefulness." If everything becomes PERSON or ORGANIZATION, the downstream model has nothing to work with. The aim is "preserving the minimum useful structure for the downstream task."
   - **Aliases.** "Technically, we removed the name. Practically, we failed to remove the person." The same person appeared as "Gary Palmer", "G. Palmer" and the nickname "Gazza". Lawyer feedback became matter-level context that tells the system these aliases are the same person.
   - **Context.** A forklift incident at a warehouse move identified the person even with names removed: "There are fifty people in this company and everyone knows who that is."

7. **The pivot came from four questions harder than "did we mask it?"**
   - What was detected (entity, span, confidence, source rule)?
   - What replaced it (stable placeholder, mapping, scope)?
   - Who decided (model, pattern, custom rule or human override)?
   - Can it be safely reversed across edits, exports and downstream AI outputs?

8. **"Placeholders are not just strings. They are contracts."**
   - Use stable, typed, neutral, mapping-backed tokens like `PERSON_1`.
   - Avoid `CLIENT_FATHER` (which leaks a relationship) and `MAJOR_BANK_1` (which leaks scale or industry).
   - Neutral tokens are easier to inspect and audit.
   - The trade-off is less semantic context, so the surrounding system has to provide stability and re-identification guarantees.

9. **Reversibility changes the data model.**
   - The system stores entities, spans, mappings and placeholder IDs, document revisions and scrub versions, manual overrides, and provenance and audit history, not just raw and scrubbed text.
   - It has to cope with lawyers editing sentences that contain placeholders, pasting in text, summaries that drop placeholders, and multiple names for one person.
   - "These weren't edge cases… the mapping was not just metadata. It was actually the product's memory."

10. **Manual review is part of the architecture, not a fallback.**
    - Users add missed entities, mark spans safe, add custom family-law terms and decide what counts as sensitive.
    - Overrides become reusable rules, with explicit precedence questions: does a manual "safe" beat future detection, does a custom pattern beat the model, how do overlaps resolve?
    - "If the system forgets the user's judgement, it feels like it is arguing with them."
    - The architecture runs in this order: raw text, detection engine (patterns, models, rules), lawyer review UI, de-identified payload, then re-identification via a mapping store. The de-identified payload is the only thing that crosses the boundary, and it is exposed as an API to Smartnote.
    - The demo showed raw and tokenised text side by side, with a missed entity ("Emirates Airlines") tagged manually, plus an audit view, version history and a glossary.

11. **What they stopped doing, and his checklist.**
    - They stopped assuming more redaction is better, hiding uncertainty from users, treating re-identification as string replacement, trusting one-shot transforms without an audit trail, and treating this as a pure NLP feature.
    - Checklist: design for reversibility from day one; make mappings first-class; assume users will edit everything; don't rely on the LLM to enforce privacy; expect mistakes.
    - On mistakes: "the question is not whether the user can see the mistake, it's whether they can fix it."

## Mentioned in the talk
- SmartScrub (reversible de-identification engine, UI and API)
- Smartnote (legal AI assistant and notetaker)
- Techniques referenced: regexes and NER for PII detection; private inference, trusted execution environments, differential privacy, multi-party computation, federated learning, homomorphic encryption
- Slides: moinzaman.com/smartscrub/
