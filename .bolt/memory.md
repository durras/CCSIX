# Project memory

## Product intent & audience

- Multi-page site (Vite + React) for **CCSI X** ("Compliance and Capacity for Science and Innovation X"), an independent French non-profit focused on technology security, sanctions compliance, and international peace.
- Four pages: `/` (Homepage), `/about` (Who We Are), `/partners`, `/interventions` (Programs).
- Audience: states, public authorities, universities/research institutions, international organisations.
- Content pillars: Research & Innovation Security; Strategic Governance & Regulatory Compliance; Cyber Resilience & Technical Capacity (note: pillar 2 renamed from earlier "Sanctions/Export Controls" phrasing).
- Programs page offers six services: Risk Assessments; Cyber Resilience & Technical Support; Regulatory Compliance, Export Controls & AI; Emerging Technology Governance; Capacity Building & Training; Dialogue for Peace.
- Four core values: Security, Peace, Integrity, Cooperation; five stated objectives on `/about`.

## Brand personality & voice

- Formal, institutional, authoritative — NGO/IGO register (UN-adjacent tone).
- Vocabulary centers on: dual-use, sanctions, export controls, cyber resilience, capacity building, neutral dialogue, international standards, strategic stability.
- Copy is precise and clause-dense; established copy is treated as canonical and must be preserved word-for-word, including punctuation (em dashes, Oxford commas).
- All page copy lives in a shared i18n translation dictionary (English + French); edits go through that file, never hardcoded JSX.

## Visual design & UX direction

- Trust-weighted, non-generic design; production-quality layout with hero → label/heading/subtext sections per page.
- Tailwind CSS, React hooks, lucide-react icons only; `@/` path alias for imports.
- Existing structure is stable: components, headers, footers, image placeholders, routing, fonts, buttons, links must not be altered or reordered.
- Programs method section uses numbered steps (`01 Assess` → `04 Sustain`); 4-step structure preserved with copy reflecting assess → design → deliver/transfer → continuity.
- CCSI.GLOBAL appears only within the Founding Partner section on `/partners`.

## Decisions, constraints & rationale

- Copy updates are text-string-only changes in the translation dictionary; no layout, class, or component changes.
- Full English copy refresh (all four pages) completed per the user's provided text and verified via build; watch for dropped trailing commas in the dictionary file.
- Exact-text fidelity is a hard requirement for all supplied page copy.
- French translation intentionally left unchanged after the latest English update; pending user direction.

## Open questions & assumptions

- French translations for the updated English copy are not yet provided — confirm whether/how to translate.
- Assumed the shared translation dictionary is the single source of truth for all page copy; hardcoded copy elsewhere would need surfacing.
- Branding assets, final imagery, and any CMS/backend integration are not yet discussed.