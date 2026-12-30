import Head from 'next/head';
import Link from 'next/link';
import { ReactElement } from 'react';
import Layout from '../../src/components/Shared/Layout';
import cast from '../../src/components/Characters/cast.json';
import { Portrait } from '../../src/components/Characters/Portrait';
import styles from '../../src/components/Characters/characters.module.css';

export default function Characters(): ReactElement {
  return (
    <Layout>
      <Head>
        <title>Meet the Characters | Balloon Comics</title>
        <meta
          name="description"
          content="Meet the cast of Balloon Comics, from Quiet Guy to Floating Head. Pick a character to read their sheet and first short."
        />
        <meta key="og:title" property="og:title" content="Meet the Characters | Balloon Comics" />
        <meta key="og:url" property="og:url" content="https://ballooncomics.com/characters" />
      </Head>
      <section className={styles.directory}>
        <h1>Meet the Characters</h1>
        <p>One group chat. {cast.length} people. Who’s muted it?</p>
        <ul className={styles.cast}>
          {cast.map((person, i) => (
            <li key={person.slug}>
              <Link href={`/characters/${person.slug}`}>
                <a>
                  <Portrait person={person} priority={i < 5} />
                  <h2>{person.name}</h2>
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
