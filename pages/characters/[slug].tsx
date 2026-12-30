import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { ReactElement, useState } from 'react';
import Layout from '../../src/components/Shared/Layout';
import cast from '../../src/components/Characters/cast.json';
import { Sheet } from '../../src/components/Characters/Sheet';
import styles from '../../src/components/Characters/characters.module.css';

export const getStaticPaths: GetStaticPaths = () => ({
  paths: cast.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: { index: cast.findIndex(({ slug }) => slug === params?.slug) },
});

export default function CharacterPage({ index }: { index: number }): ReactElement {
  const [paused, setPaused] = useState(false);
  const person = cast[index];
  const previous = cast[(index + cast.length - 1) % cast.length];
  const next = cast[(index + 1) % cast.length];
  const number = String(index + 1).padStart(2, '0');
  const title = person.name + ' | Balloon Comics';
  const art = `/characters/${person.slug}.avif`;

  return (
    <Layout className={styles.page}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={person.hook} />
        <meta key="og:title" property="og:title" content={title} />
        <meta key="og:description" property="og:description" content={person.hook} />
        <meta
          key="og:url"
          property="og:url"
          content={`https://ballooncomics.com/characters/${person.slug}`}
        />
        <meta key="og:image" property="og:image" content={`https://ballooncomics.com${art}`} />
        <meta key="og:image:type" property="og:image:type" content="image/avif" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={person.hook} />
        <meta name="twitter:image:src" content={`https://ballooncomics.com${art}`} />
      </Head>
      <div className={styles.reader} key={person.slug}>
        <nav aria-label="Characters" className={styles.pagination}>
          <Link href="/characters">
            <a>← All characters</a>
          </Link>
          <Link href={`/characters/${previous.slug}`}>
            <a aria-label={`Previous character, ${previous.name}`}>← Prev</a>
          </Link>
          <span>
            {number} / {cast.length}
          </span>
          <Link href={`/characters/${next.slug}`}>
            <a aria-label={`Next character, ${next.name}`}>Next →</a>
          </Link>
        </nav>
        <div className={styles.spread}>
          <div className={paused ? styles.paused : undefined}>
            <Sheet person={person} number={index + 1} />
            <div className={styles.actions}>
              <button onClick={() => window.print()}>Print / Save PDF</button>
              <button className={styles.motion} onClick={() => setPaused(!paused)}>
                {paused ? 'Play motion' : 'Pause motion'}
              </button>
            </div>
          </div>
          <section className={styles.story}>
            <p className={styles.kicker}>{person.name} · Series idea</p>
            <h2>{person.series}</h2>
            <p>{person.premise}</p>
            <ol>
              {person.scene.map((beat) => (
                <li key={beat}>{beat}</li>
              ))}
            </ol>
            <div className={styles.originals}>
              <a href={art}>
                <Image
                  src={art}
                  alt={`Full drawing of ${person.name}`}
                  width={96}
                  height={96}
                  unoptimized
                />
              </a>
              {person.slug === 'fierce-girl' && (
                <a href="/characters/fierce-girl-alt.avif">
                  <Image
                    src="/characters/fierce-girl-alt.avif"
                    alt="Fierce Girl in her second pose"
                    width={96}
                    height={96}
                    unoptimized
                  />
                </a>
              )}
              <p>
                Original artwork by Adeola Adeyemo
                <br />
                Balloon Comics · {person.issue} issue
              </p>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
