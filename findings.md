# Findings
## Research
- Initial architecture defines a 3-layer approach (Architecture SOPs, Navigation/Routing, Tools/Scripts).
- Supabase will be the primary source of truth.

## Discoveries
- 4 distinct tables needed for different platforms due to slight metric variations (like 'odpowiedzi').
- Target brand identity (Feeders) is High Energy, Modern, "Digital Brutalism". Colors: `#FFFFFF` (bg), `#00FFB0` (primary), `#3300FF` (accent). Typo: Avenir LT W01.
- Final output requires a Web Dashboard UI in addition to the generated PDF PR Report.

## Constraints
- AI must back every conclusion with exact DB quotes.
- Strict fallback: Halt analysis if no substantive data exists for a link.
- Emulate a specific "street style" rhyming persona for Email generation.
