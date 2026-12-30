import { FC } from 'react';
import { Character, Portrait } from './Portrait';
import styles from './characters.module.css';

// Reading order of the drawings in props.webp.
const props = [
  'bag',
  'glasses',
  'phone',
  'remote',
  'alert',
  'heart',
  'book',
  'tea',
  'hat',
  'money',
  'pack',
  'gift',
  'shoe',
  'search',
  'keys',
  'cake',
  'camera',
  'megaphone',
  'notes',
  'food',
  'trophy',
  'clock',
  'pizza',
  'pillow',
  'rain',
];

const Fact: FC<{ label: string; fact: Character['loves'] }> = ({ label, fact }) => {
  const index = props.indexOf(fact.prop);
  const x = [151, 387, 628, 860, 1101][index % 5];
  const y = [166, 410, 662, 903, 1143][Math.floor(index / 5)];
  return (
    <div>
      <dt>{label}</dt>
      <dd>{fact.text}</dd>
      <dd aria-hidden="true" className={styles.doodle}>
        <svg viewBox={`${x - 106} ${y - 106} 212 212`}>
          <image href="/characters/props.webp" width="1254" height="1254" />
        </svg>
      </dd>
    </div>
  );
};

export const Sheet: FC<{ person: Character; number: number }> = ({ person, number }) => (
  <article
    className={styles.sheet}
    data-colour={number % 3}
    aria-label={person.name + ' character sheet'}>
    <div className={styles.cover}>
      <Portrait person={person} priority />
      <div className={styles.identity}>
        <p className={styles.imprint}>
          Balloon Comics &nbsp; / &nbsp; {String(number).padStart(2, '0')}
        </p>
        <h1
          className={
            person.name.split(' ').some((word) => word.length >= 10) ? styles.longName : undefined
          }>
          {person.name}
        </h1>
        <p>{person.hook}</p>
      </div>
    </div>
    <dl className={styles.panels}>
      <Fact label="Loves" fact={person.loves} />
      <Fact label="Can’t stand" fact={person.hates} />
      <Fact label="Always has" fact={person.carries} />
      <div>
        <dt>In the group chat</dt>
        <dd>{person.chat}</dd>
      </div>
      <div>
        <dt>Secret</dt>
        <dd>{person.secret}</dd>
      </div>
      <div>
        <dt>Says</dt>
        <dd className={styles.bubble}>“{person.says}”</dd>
      </div>
    </dl>
  </article>
);
