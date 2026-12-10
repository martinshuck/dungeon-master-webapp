import { describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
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

1. **The Map Beneath the Wreck**
2. **The Visions of the Dragon’s Eye**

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
    expect(markup).toContain('href="#quest-option-The%20Map%20Beneath%20the%20Wreck"');
    expect(markup).toContain('href="#quest-option-The%20Visions%20of%20the%20Dragon%E2%80%99s%20Eye"');
    expect(markup).toContain('“Show me what you built.”');
  });

  it('makes a bold quest title in a bullet-list response clickable', async () => {
    const onQuestOptionClick = vi.fn();
    const container = document.createElement('div');
    const root = createRoot(container);
    const bulletQuestChronicle = generatedChronicle.replace(
      /1\. \*\*The Map Beneath the Wreck\*\*\n2\. \*\*The Visions of the Dragon’s Eye\*\*/,
      '- **The Bell Beneath the School**\n\n- **Objective:** Find what is ringing below the school.\n- **Steps or challenges:** Search the halls; follow the ghostly signal.\n- **Risks:** The haunting could spread through the school.',
    );

    await act(async () => {
      root.render(createElement(DungeonChronicle, {
        content: bulletQuestChronicle,
        onQuestOptionClick,
      }));
    });
    await act(async () => {
      container.querySelector('a[href^="#quest-option-"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    });

    expect(onQuestOptionClick).toHaveBeenCalledWith('The Bell Beneath the School');
    await act(async () => root.unmount());
  });

  it('links numbered title-and-detail quest options in a themed chronicle', async () => {
    const onQuestOptionClick = vi.fn();
    const container = document.createElement('div');
    const root = createRoot(container);
    const titledQuestChronicle = `### The Builder’s Chronicle

### A. World Interpretation

The ghost train is near.

### E. Quests Generated

1. Title: The Last Stop
   Objective: Discover where the ghost train is headed.
   Steps or challenges: Find the hidden carriage.
2. Title: The Symbol in the Static
   Objective: Discover why the symbol appears.`;

    await act(async () => {
      root.render(createElement(DungeonChronicle, {
        content: titledQuestChronicle,
        onQuestOptionClick,
      }));
    });
    await act(async () => {
      container.querySelector('a[href^="#quest-option-"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    });

    expect(onQuestOptionClick).toHaveBeenCalledWith('The Last Stop');
    await act(async () => root.unmount());
  });

  it('links plain markdown titled quests', async () => {
    const onQuestOptionClick = vi.fn();
    const container = document.createElement('div');
    const root = createRoot(container);

    await act(async () => {
      root.render(createElement(DungeonChronicle, {
        content: `### The Builder’s Chronicle

### A. World Interpretation

The broadcast continues.

### E. Quests Generated

1. **Title:** Find the Source
Objective: Trace the ghostly broadcast to its origin.`,
        onQuestOptionClick,
      }));
    });
    await act(async () => {
      container.querySelector('a[href^="#quest-option-"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    });

    expect(onQuestOptionClick).toHaveBeenCalledWith('Find the Source');
    await act(async () => root.unmount());
  });

  it('keeps the empty quest message when no options were generated', () => {
    const noQuestsChronicle = generatedChronicle.replace(
      /1\. \*\*The Map Beneath the Wreck\*\*\n2\. \*\*The Visions of the Dragon’s Eye\*\*/,
      'None.',
    );
    const markup = renderToStaticMarkup(createElement(DungeonChronicle, { content: noQuestsChronicle }));

    expect(markup).toContain('No quests are waiting on the map yet.');
    expect(markup).not.toContain('#quest-option-');
  });

  it('keeps non-chronicle responses on the existing markdown renderer', () => {
    const markup = renderToStaticMarkup(createElement(DungeonChronicle, { content: '## Welcome\n\nA plain response.' }));

    expect(markup).not.toContain('aria-label="Builder’s Chronicle"');
    expect(markup).toContain('A plain response.');
  });
});
