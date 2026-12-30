# Contributing to MAGNUS

MAGNUS is an early-stage project. Changes should be small, explainable, and reviewable.

## Development flow

1. Create a focused branch from the appropriate development branch.
2. Make the smallest change that solves the stated problem.
3. Open a pull request; do not push experimental work directly to `main`.
4. Describe the user impact, files changed, risks, and tests performed.
5. Wait for automated checks and human review before merging.
6. Deployments to the public MAGNUS website are made from `main` only.

## Safety and privacy

- Never commit passwords, API keys, tokens, private keys, or real learner records.
- Do not put learner names, answers, or progress exports in issues, pull requests, screenshots, or test fixtures.
- Keep browser-stored progress local unless a separately reviewed design explicitly authorizes a data transfer.
- Treat imported files and all user-provided text as untrusted input.
- Request only the permissions a workflow needs. Do not expose secrets to pull-request code from forks.

## Testing

Pull requests run the repository validation workflow. Teach Me changes must pass the smoke tests in `teach-me/tests`. Add or update tests when changing persistence, import/export, scoring, accessibility, or learning content.

## Educational claims

A practice score is not proof of mastery. Do not label a learner as having mastered a concept without a reviewed rubric and appropriate evidence, including explanation, transfer, and retention where relevant.
