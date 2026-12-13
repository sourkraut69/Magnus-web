# Teach Me — Prototype 0.1

MAGNUS learner-facing application shell, isolated on branch `teach-me-prototype-v0.1`.

## Included in this first build
- Goal selection and optional local nickname
- Five-question, untimed fractions diagnostic
- Three starter lessons: equivalent fractions, comparing fractions, and adding like-denominator fractions
- Five practice questions per lesson (15 total in this iteration)
- Written explanations and learner reflection notes
- Local browser persistence
- JSON progress export and restore
- Service-worker cache for repeat/offline visits after the first successful load

## Important scope notes
- This is a working prototype, not a validated educational product.
- The diagnostic is a starting-point signal, not a grade or a fully adaptive engine.
- Practice threshold is a provisional signal, not proof of mastery. Transfer questions, delayed retention checks, and a reviewed explain-it rubric remain to be built.
- Data remains in the browser on the device. Do not enter sensitive learner information.
- Offline behavior must be tested on target devices; the service worker caches the app after a successful online visit.

## Run
Serve this folder over HTTPS (GitHub Pages works) or localhost. Open `index.html`. For offline use, load once online, allow the service worker to install, then revisit and test in airplane mode.

## Next engineering steps
1. Add misconception-specific pathways and richer diagnostic routing.
2. Expand to the planned 30-question bank and test content accuracy/accessibility.
3. Implement explicit mastery rubric, unseen transfer items, and delayed retention.
4. Add persistent learner profile and recovery verification tests.
5. Build Teacher's Assistant / Owl Junior / Professor Owl review as a separate, carefully tested module.
6. Test install, offline use, persistence, export/restore on an inexpensive Android device.
