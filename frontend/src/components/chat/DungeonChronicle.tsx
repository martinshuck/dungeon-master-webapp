import { Markdown } from '../core/Markdown';
import type { IAnnotation } from '../../types/chat';
import styles from './DungeonChronicle.module.css';

interface ChronicleSection {
  heading: string;
  body: string;
}

const emptySectionCopy: Record<string, string> = {
  'Characters Introduced': 'No characters have joined the adventure yet.',
  'Locations Introduced': 'No new locations have been discovered yet.',
  'Quests Generated': 'No quests are waiting on the map yet.',
};

function parseChronicle(content: string): { title: string; sections: ChronicleSection[] } | null {
  if (!/Builder[’']s Chronicle/i.test(content) || !/World Interpretation/i.test(content)) {
    return null;
  }

  const headings = [...content.matchAll(/^#{2,3}\s+(.+)\s*$/gm)];
  const titleHeading = headings.find(({ 1: heading }) => /Builder[’']s Chronicle/i.test(heading));
  if (!titleHeading || titleHeading.index === undefined) return null;

  const titleIndex = headings.indexOf(titleHeading);
  const title = titleHeading[1].replace(/[’']/g, '’').trim();
  const sectionHeadings = headings.slice(titleIndex + 1);
  const sections = sectionHeadings.map((heading, index) => {
    const start = (heading.index ?? 0) + heading[0].length;
    const end = sectionHeadings[index + 1]?.index ?? content.length;
    return {
      heading: heading[1].replace(/^[A-G]\.\s*/, '').trim(),
      body: content.slice(start, end).trim(),
    };
  });

  return { title, sections };
}

interface DungeonChronicleProps {
  content: string;
  annotations?: IAnnotation[];
  onCitationClick?: (index: number, annotation?: IAnnotation) => void;
  onDownloadFile?: (fileId: string, fileName: string, containerId?: string) => void;
  onQuestOptionClick?: (quest: string) => void;
}

function linkQuestOptions(content: string): string {
  return content.replace(/^([\t ]*)((?:\d+\.|[-+*])[\t ]+)(.+?)[\t ]*$/gm, (line, indent: string, marker: string, entry: string) => {
    const labeledTitle = entry.match(/^(?:\*\*Title:\*\*|Title:)[\t ]*(.+)$/i);
    const boldTitle = entry.match(/^\*\*(.+?)\*\*$/);
    const title = (labeledTitle?.[1] ?? boldTitle?.[1])?.trim();
    if (!title) return line;

    const label = labeledTitle ? `**Title:** ${title}` : `**${title}**`;
    return `${indent}${marker}[${label}](#quest-option-${encodeURIComponent(title)})`;
  });
}

function linkQuestSection(content: string): string {
  const heading = /^([\t ]*#{1,6}[\t ]+E\.[\t ]+Quests Generated[\t ]*)$/im.exec(content);
  if (!heading || heading.index === undefined) return content;

  const bodyStart = heading.index + heading[0].length;
  const nextHeading = /^[\t ]*#{1,6}[\t ]+.+$/gm;
  nextHeading.lastIndex = bodyStart;
  const bodyEnd = nextHeading.exec(content)?.index ?? content.length;
  return `${content.slice(0, bodyStart)}${linkQuestOptions(content.slice(bodyStart, bodyEnd))}${content.slice(bodyEnd)}`;
}

export function DungeonChronicle({ content, annotations, onCitationClick, onDownloadFile, onQuestOptionClick }: DungeonChronicleProps) {
  const chronicle = parseChronicle(content);
  if (!chronicle) {
    return (
      <Markdown
        content={linkQuestSection(content)}
        annotations={annotations}
        onCitationClick={onCitationClick}
        onDownloadFile={onDownloadFile}
        onQuestOptionClick={onQuestOptionClick}
      />
    );
  }

  const storySections = chronicle.sections.filter(section =>
    ['World Interpretation', 'Lore Expansion'].includes(section.heading),
  );
  const indexSections = chronicle.sections.filter(section =>
    ['Characters Introduced', 'Locations Introduced', 'Quests Generated'].includes(section.heading),
  );
  const closingSections = chronicle.sections.filter(section =>
    ['Events or Consequences', 'Optional NPC Dialogue'].includes(section.heading),
  );

  return (
    <article className={styles.chronicle} aria-label="Builder’s Chronicle">
      <header className={styles.header}>
        <div className={styles.headerArt} aria-hidden="true">
          <span className={styles.brick} />
          <span className={styles.brick} />
          <span className={styles.brick} />
          <span className={styles.tower}>♜</span>
        </div>
        <div className={styles.headerCopy}>
          <span className={styles.eyebrow}>YOUR WORLD • YOUR ADVENTURE</span>
          <h2>{chronicle.title}</h2>
          <p>A living world, built one brick at a time.</p>
        </div>
        <span className={styles.stamp}>FIELD<br />NOTES</span>
      </header>

      {storySections.length > 0 && (
        <div className={styles.storyGrid}>
          {storySections.map((section, index) => (
            <section className={`${styles.storyCard} ${index === 0 ? styles.primaryStory : ''}`} key={section.heading}>
              <h3><span className={styles.sectionStud} aria-hidden="true" />{section.heading}</h3>
              <div className={styles.prose}><Markdown content={section.body} annotations={annotations} onCitationClick={onCitationClick} onDownloadFile={onDownloadFile} /></div>
            </section>
          ))}
        </div>
      )}

      {indexSections.length > 0 && (
        <div className={styles.indexGrid}>
          {indexSections.map((section, index) => {
            const isEmpty = !section.body || /^None\.?$/i.test(section.body);
            return (
              <section className={`${styles.indexCard} ${styles[`indexTone${index}`]}`} key={section.heading}>
                <div className={styles.indexTitle}>
                  <span className={styles.indexNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{section.heading}</h3>
                </div>
                {isEmpty ? (
                  <p className={styles.emptyNote}>{emptySectionCopy[section.heading] ?? 'Nothing recorded just yet.'}</p>
                ) : (
                  <div className={styles.prose}>
                    <Markdown
                      content={section.heading === 'Quests Generated' ? linkQuestOptions(section.body) : section.body}
                      annotations={annotations}
                      onCitationClick={onCitationClick}
                      onDownloadFile={onDownloadFile}
                      onQuestOptionClick={section.heading === 'Quests Generated' ? onQuestOptionClick : undefined}
                    />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {closingSections.map(section => (
        <section className={`${styles.closingCard} ${section.heading === 'Optional NPC Dialogue' ? styles.dialogue : ''}`} key={section.heading}>
          <h3><span aria-hidden="true">{section.heading === 'Optional NPC Dialogue' ? '“' : '✦'}</span>{section.heading}</h3>
          <div className={styles.prose}><Markdown content={section.body} annotations={annotations} onCitationClick={onCitationClick} onDownloadFile={onDownloadFile} /></div>
        </section>
      ))}
    </article>
  );
}
