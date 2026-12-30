import Image from 'next/image';
import { FC } from 'react';
import type cast from './cast.json';
import styles from './characters.module.css';

export type Character = typeof cast[number];

// Frame the original square artwork without redrawing or cropping the source file.
export const Portrait: FC<{ person: Character; priority?: boolean }> = ({ person, priority }) => {
  const [x, y, zoom] = person.frame;
  return (
    <div className={styles.portrait}>
      <div style={{ width: zoom + '%', transform: `translate(-${x}%, -${y}%)` }}>
        <Image
          src={`/characters/${person.slug}.avif`}
          alt={person.alt}
          width={1000}
          height={1000}
          layout="responsive"
          unoptimized
          priority={priority}
        />
      </div>
    </div>
  );
};
