# Jumpy — Lanterns Below

**Decodify** is a Phaser 3 + TypeScript platformer about reading the rhythm of a living signal network.

This build expands the starter into a four-stage journey, adds a telegraphing dash enemy, and keeps the complete run playable without network services or secrets.

## Play

\`\`\`bash
npm install
npm run dev
\`\`\`

Use Node.js 22.12+ LTS for the supported Vite toolchain.

Open the local Vite URL, press **Enter** through the title and level select, then choose a stage.

On Level Select, press **U** to unlock every stage for judging.

## Levels

| Stage | Name | What to look for |
| --- | --- | --- |
| 1-1 | First Steps | Starter movement and stomp introduction. |
| 1-2 | The Toolkit | Starter springs, dialogue, and moving-platform introduction. |
| 1-3 | Lantern Run | New dusk route with layered lantern platforms. |
| 1-4 | The Quiet Signal | New cave route with spike rhythm and vertical lifts. |

## Original mechanic: Signal Sentry

`enemy.sentry` is a stompable enemy with a readable four-beat loop: patrol, warning flash, committed dash, recovery.

- Successful stomp: **250 points**
- Implementation: `src/entities/enemies/Sentry.ts`

## Controls

| Action | Keys |
| --- | --- |
| Move | **A / D** or **← / →** |
| Jump | **Space**, **Z**, **W**, or **↑** |
| Duck | **S** or **↓** |
| Start / confirm | **Enter** |
| Restart stage | **R** |
| Pause | **Esc** or **P** |
| Unlock every stage | **U** (Level Select only) |

## Validation

\`\`\`bash
npm run validate
npm run check
\`\`\`
