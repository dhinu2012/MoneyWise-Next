# M7.2 components and assets

| Item | Use and decision | License or provenance |
|---|---|---|
| GoalEmblem and Celebration SVG | Original lightweight illustrations for goal symbols, progress, completion and level feedback. | MoneyWise source. No external artwork. |
| Choice, Sheet, MoneyKeys | MoneyWise implementation using native select, dialog and input behaviour with themed controls. Retains native date entry. | MoneyWise source. No copied registry code. |
| shadcn/ui | Used public documentation for sheet, selection and focus patterns. Official MCP was registered as a development tool. The tools were not activated in the implementation session. | MIT reference library. No package, service or registry code shipped. |
| Magic UI | Consulted circular progress examples. MoneyWise renders its own progress SVG with existing tokens. | MIT reference library. No code copied. |
| Recharts | Considered for forecast and growth. Existing SVG plots cover the required precise output and accessible readout. | MIT reference library. Absent from the dependency lock. |
| Lucide React 1.91.0 | Reused transaction, navigation, planning and wallet icons. | ISC. See THIRD_PARTY_NOTICES. |
| Motion 15.0.2 | Reused for route, sheet, progress and shorter interaction transitions. | MIT. |
| GSAP 3.15.1 and @gsap/react 2.1.2 | Reused for original goal and level timelines. Components clean up scoped effects. | GSAP Standard License and MIT respectively. |
| unDraw and Storyset | Considered as illustration sources. MoneyWise uses original goal designs. | Neither is distributed. |
| OpenAI Codex and ChatGPT | Code, testing, documentation, design research and audit assistance. | Describe actual assistance in competition materials. |

See [sources and component decisions](M72_DESIGN_RESEARCH.md) and the [project register](TOOL_AND_LICENSE_REGISTER.md). The installed dependency versions and lockfile remain identical to M7.1.
