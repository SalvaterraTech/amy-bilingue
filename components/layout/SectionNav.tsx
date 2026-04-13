import Link from 'next/link';
import type { Section } from '@/data/types';
import styles from './SectionNav.module.css';

interface Props {
  sections: Section[];
}

export default function SectionNav({ sections }: Props) {
  return (
    <nav className={styles.nav}>
      {sections.map(section => (
        <Link
          key={section.id}
          href={`#${section.id}`}
          className={`${styles.link} bg-${section.color}`}
        >
          {section.icon} {section.navTag}
        </Link>
      ))}
    </nav>
  );
}
