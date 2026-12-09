import type { ReactNode } from 'react';
import { Body1, Subtitle1 } from '@fluentui/react-components';
import styles from './StarterMessages.module.css';

interface IStarterMessageProps {
  agentName?: string;
  agentDescription?: string;
  agentLogo?: string;
  /**
   * Starter prompts from agent metadata.
   * If not provided, falls back to default prompts.
   * 
   * Configure in Microsoft Foundry portal under agent Configuration > Starter prompts.
   * Prompts are stored as newline-separated text in the "starterPrompts" metadata key.
   */
  starterPrompts?: string[];
  onPromptClick?: (prompt: string) => void;
}

// Default starter prompts when none are configured in Microsoft Foundry
const defaultStarterPrompts = [
  "I built a castle beside a dark forest. What happens next?",
  "Meet my brave knight and mysterious wizard.",
  "I added a dragon to the village—continue the story.",
];

export const StarterMessages = ({
  agentName,
  agentDescription,
  agentLogo,
  starterPrompts,
  onPromptClick,
}: IStarterMessageProps): ReactNode => {
  // Use agent-provided prompts or fall back to defaults
  const prompts = starterPrompts && starterPrompts.length > 0 
    ? starterPrompts 
    : defaultStarterPrompts;

  return (
    <div className={styles.zeroprompt}>
      <div className={styles.hero}>
        <div className={styles.worldArt} aria-hidden="true">
          <div className={styles.moon} />
          <div className={styles.castle}>
            <span className={`${styles.tower} ${styles.towerLeft}`} />
            <span className={`${styles.tower} ${styles.towerCenter}`} />
            <span className={`${styles.tower} ${styles.towerRight}`} />
            <span className={styles.wall} />
            <span className={styles.gate} />
            <span className={styles.windowLeft} />
            <span className={styles.windowRight} />
          </div>
          <span className={`${styles.brick} ${styles.brickRed}`} />
          <span className={`${styles.brick} ${styles.brickGold}`} />
          <span className={`${styles.brick} ${styles.brickBlue}`} />
          <span className={styles.spark}>✦</span>
        </div>
        <div className={styles.content}>
          <p className="dungeon-eyebrow">THE DUNGEON AWAITS</p>
          <h1 className={styles.welcome}>{agentName || 'LEGO Dungeon Master'}</h1>
          <Subtitle1 className={styles.tagline}>Build a world. Begin an adventure.</Subtitle1>
          <Body1 className={styles.caption}>
            {agentDescription || 'Describe the scene you built, and discover how your story unfolds.'}
          </Body1>
          {agentLogo && <img className={styles.agentLogo} src={agentLogo} alt="" />}
        </div>
        <div className={styles.heroBadge}>
          <span className={styles.badgeIcon} aria-hidden="true">✦</span>
          <span>YOUR BRICKS.<br />YOUR LEGEND.</span>
        </div>
      </div>

      {onPromptClick && (
        <ul className={styles.promptList}>
          {prompts.map((prompt, index) => (
            <li key={`prompt-${index}`}>
              <button
                className={styles.promptCard}
                onClick={() => onPromptClick(prompt)}
                type="button"
                title={prompt}
              >
                <span className={styles.promptIcon} aria-hidden="true">{index === 0 ? '⚔' : index === 1 ? '♟' : '✦'}</span>
                <span className={styles.promptText}>{prompt}</span>
                <span className={styles.promptArrow} aria-hidden="true">↗</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
