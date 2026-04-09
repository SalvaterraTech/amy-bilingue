import { ReactNode } from 'react';
import type { Color } from '@/data/types';
import styles from './SectionTitle.module.css';

interface Props {
  icon: ReactNode;
  title: string;
  color: Color;
  id?: string;
}

export default function SectionTitle({ icon, title, color, id }: Props) {
  return (
    <h2 className={`c-${color} ${styles.title}`} id={id}>
      <span className={`bg-${color} ${styles.icon}`}>{icon}</span> {title}
    </h2>
  );
}
