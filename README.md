# afif's portfolio

My personal site. One page: what I build, a few side projects, and where to find me.

Built on the atelier template (MIT, see [LICENSE](./LICENSE)).

```bash
pnpm install
pnpm dev
```

## Where things live

- `src/content/site.ts`: name, links and the hero lines.
- `src/content/projects.ts`: projects and merged pull requests.
- `src/content/work.ts`: the "At work" section.
- `src/lib/sounds.ts`: the sound effects (Web Audio, no audio files).
- `src/lib/github.ts`: the live numbers in the GitHub card.
- `src/components/fx/`: the hover effects on the hero words.

Hosted on GitHub Pages (`afifish.dev`). Pushes to `master` (and a daily GitHub Actions schedule to refresh the GitHub activity grid) build `out/` and deploy automatically via `.github/workflows/deploy.yml`.
