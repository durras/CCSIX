# Project memory

## Product intent & audience

- Multi-page site (Vite + React) for **CCSI X** ("Compliance and Capacity for Science and Innovation X"), an independent French non-profit focused on technology security, sanctions compliance, and international peace.
- Four pages: `/` (Homepage), `/about` (Who We Are), `/partners`, `/interventions` (Programs).
- Audience: states, public authorities, universities/research institutions, international organisations.
- Core content pillars: Research & Innovation Security; Sanctions, Export Controls & Governance; Cyber Resilience & Technical Capacity.

## Brand personality & voice

- Formal, institutional, authoritative — think think NGO / IGO register (e.g., UN-adjacent tone).
- Vocabulary centers on: dual-use, sanctions evasion, export controls, cyber resilience, capacity building, neutral dialogue, international standards.
- Copy is precise and clause-dense; sentence fragments avoided; established copy is treated as canonical and must be preserved word-for-word when edited.
- All page copy lives in a shared i18n translation dictionary (English + French versions); edits should go through that file, not hardcoded JSX.

## Visual design & UX direction

- Trust-weighted, non-generic design; production-quality layout with distinct hero → label/heading/subtext sections per page.
- Uses Tailwind CSS classes, React hooks, and lucide-react icons exclusively (no extra UI/icon packages).
- Modules imported via `@/` path alias mapping to `src/`.
- Existing structure is stable: components, headers, footers, image placeholders, routing, fonts, buttons, and links must not be altered or reordered.
- Method section on Programs uses numbered steps (`01 Assess` → `04 Sustain`); this 4-step structure should be preserved.
- CCSI.GLOBAL appears only within the Founding Partner section on `/partners`.

## Decisions, constraints & rationale

- Copy updates are text-string-only changes in the translation dictionary; no layout, class, or component changes.
- French translation was intentionally left unchanged when English copy was updated; French versions of new copy pending user direction.
- Build verification after copy edits is expected practice (watch for dropped trailing commas in the dictionary file).
- Exact-text fidelity is a hard requirement: preserve punctuation (including Oxford commas) precisely as specified.

## Open questions & assumptions

- French translations for the updated English copy are not yet provided — confirm whether/how to translate them.
- Assumed the shared translation dictionary is the single source of truth for all page copy; hardcoded copy elsewhere would need surfacing.
- Branding assets, final imagery, and any CMS/backend integration are not yet discussed.