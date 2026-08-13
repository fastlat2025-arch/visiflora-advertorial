import { useEffect } from 'react';
import { CtaButton } from './cta-button.js';
import { HabitsList } from './habits-list.js';
import { LegalFooter } from './legal-footer.js';
import { trackPixel } from './tracking.js';
import styles from './advertorial-page.module.css';
import heroWoman from './assets/hero-woman.png';
import gutEyeAxis from './assets/gut-eye-axis.png';

/**
 * The VisiFlora advertorial: an editorial-style page for paid social traffic
 * that introduces the gut–eye connection and routes readers to the offer
 * through tracked affiliate CTAs.
 *
 * @returns The full advertorial page.
 */
export function AdvertorialPage() {
  useEffect(() => {
    trackPixel('ViewContent', { content_name: 'VisiFlora Advertorial' });
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.disclosureBar}>Advertorial — Paid Advertisement</div>

      <header className={styles.masthead}>
        <span className={styles.mastheadBrand}>Wellness Desk</span>
        <span className={styles.mastheadTag}>Health &amp; Longevity Reporting</span>
      </header>

      <article className={styles.article}>
        <div className={styles.wrap}>
          <span className={styles.kicker}>Eye Wellness After 50</span>
          <h1 className={styles.headline}>
            Why Eye Wellness After 50 May Start in a Place Most People Never Think About
          </h1>
          <p className={styles.byline}>Wellness Desk • 5 min read • For readers in the United States</p>

          <figure className={styles.figure}>
            <img
              className={styles.figureImg}
              src={heroWoman}
              alt="A woman in her sixties smiling outdoors in a garden in soft morning light"
            />
            <figcaption className={styles.caption}>
              For many adults over 50, eye comfort has quietly become a daily conversation.
            </figcaption>
          </figure>

          <p className={`${styles.p} ${styles.lead}`}>
            If you&apos;ve noticed your eyes feel more tired at the end of the day, you&apos;re not
            alone. &ldquo;Eye comfort&rdquo; has become one of the most talked-about topics in
            wellness for people over 50. And recently, one idea keeps coming up in that
            conversation: the possibility that eye wellness is closely connected to another part of
            the body — the gut.
          </p>

          <h2 className={styles.h2}>The &ldquo;Gut–Eye Connection,&rdquo; Explained</h2>

          <figure className={styles.figure}>
            <img
              className={styles.figureImg}
              src={gutEyeAxis}
              alt="Illustration of the gut connected to the eye by a glowing pathway, representing the gut–eye axis"
              loading="lazy"
            />
            <figcaption className={styles.caption}>
              Researchers describe a two-way relationship between digestive health and whole-body
              wellness.
            </figcaption>
          </figure>

          <p className={styles.p}>
            Emerging research explores what scientists call the <span className={styles.term}>gut–eye axis</span>:
            a two-way relationship between digestive health and whole-body wellness, including the
            delicate structures of the eyes. A big focus of this research is a toxin called{' '}
            <span className={styles.term}>LPS (lipopolysaccharides)</span>, which can build up when
            the gut barrier isn&apos;t at its best — and which researchers are studying for its
            relationship with oxidative stress and overall wellness.
          </p>

          <div className={styles.pullBox}>
            The practical takeaway is simple: caring for your gut may be one of the smartest ways to
            care for your whole body, eyes included.*
          </div>

          <h2 className={styles.h2}>3 Simple Habits People Over 50 Are Revisiting</h2>
          <HabitsList />

          <h2 className={styles.h2}>The Daily Ritual Everyone Is Talking About</h2>
          <p className={styles.p}>
            Instead of &ldquo;just another lutein + zinc pill,&rdquo; a new{' '}
            <span className={styles.term}>22-in-1 formula</span> was built around the gut–eye
            connection itself — combining premium eye-support nutrients with gut-targeting
            ingredients, designed to support eye comfort, clarity and resilience from within.* It&apos;s
            called <span className={styles.term}>VisiFlora</span>, and the team prepared a short
            presentation explaining how the ritual works and who it is for.
          </p>

          <div className={styles.ctaCard}>
            <h3 className={styles.ctaTitle}>See how the gut–eye ritual works</h3>
            <p className={styles.ctaText}>
              A short presentation walks through the 22-in-1 formula, the research behind the gut–eye
              axis, and who VisiFlora was designed for.
            </p>
            <CtaButton placement="mid-article">▶ Watch the Presentation</CtaButton>
            <span className={styles.guarantee}>Backed by a 60-day money-back guarantee</span>
          </div>

          <div className={styles.closing}>
            <p className={styles.p}>
              Whether you&apos;re 50 or 80, the conversation around the gut–eye axis is only getting
              started — and it&apos;s worth watching.*
            </p>
            <div className={styles.inlineCta}>
              <CtaButton placement="footer">▶ Watch the Presentation</CtaButton>
            </div>
          </div>
        </div>
      </article>

      <LegalFooter />
    </div>
  );
}
