# Third-party assets (self-hosted)

Everything in this folder is bundled locally so the site works offline and
never contacts an outside server. All of it is free and open source.

| Asset | Version | License | Source |
|---|---|---|---|
| Chart.js (`chart/`) | 4.4.1 | MIT (see `chart/LICENSE.md`) | https://www.chartjs.org |
| Bootstrap Icons (`bootstrap-icons/`) | 1.11.3 | MIT (see `bootstrap-icons/LICENSE`) | https://icons.getbootstrap.com |
| Cairo font (`fonts/`) | Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Cairo |
| Inter font (`fonts/`) | Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Inter |
| JetBrains Mono font (`fonts/`) | Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/JetBrains+Mono |
| Orbitron font (`fonts/`) | Google Fonts | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Orbitron |

Only the `latin`, `latin-ext` and `arabic` font subsets are included.

The pages do not load the full Bootstrap Icons set. They load `assets/icon-font/`, a copy with only
the icons the site uses, made from `bootstrap-icons/` by `tools/subset-icons.py` (same MIT license).
