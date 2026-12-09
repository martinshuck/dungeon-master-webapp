import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DungeonChronicle } from './DungeonChronicle';

const generatedChronicle = `### The Builder’s Chronicle

### A. World Interpretation

A new tower rises above the village.

### B. Lore Expansion

The old bridge hides a secret.

### C. Characters Introduced

None.

### D. Locations Introduced

None.

### E. Quests Generated

None.

### F. Events or Consequences

Your build changes the world.

### G. Optional NPC Dialogue

“Show me what you built.”`;

describe('DungeonChronicle', () => {
  it('presents the generated chronicle as themed story and world index cards', () => {
    const markup = renderToStaticMarkup(createElement(DungeonChronicle, { content: generatedChronicle }));

    expect(markup).toContain('aria-label="Builder’s Chronicle"');
    expect(markup).toContain('A new tower rises above the village.');
    expect(markup).toContain('No characters have joined the adventure yet.');
    expect(markup).toContain('No new locations have been discovered yet.');
    expect(markup).toContain('No quests are waiting on the map yet.');
    expect(markup).toContain('“Show me what you built.”');
  });

  it('keeps non-chronicle responses on the existing markdown renderer', () => {
    const markup = renderToStaticMarkup(createElement(DungeonChronicle, { content: '## Welcome\n\nA plain response.' }));

    expect(markup).not.toContain('aria-label="Builder’s Chronicle"');
    expect(markup).toContain('A plain response.');
  });
});
