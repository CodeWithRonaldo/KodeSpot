import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

const principles = [
  {
    number: '01',
    title: 'Clarity first',
    description:
      'We ask the right questions early, agree on what matters, and keep the work understandable.',
  },
  {
    number: '02',
    title: 'Care in the craft',
    description:
      'We pay attention to the details that make a product useful, accessible, and dependable.',
  },
  {
    number: '03',
    title: 'Better together',
    description:
      'We work closely with our partners, sharing progress and making decisions together.',
  },
]

function AboutPage() {
  return (
    <article className={styles.page}>
      <header className={styles.pageHero}>
        <span className={styles.eyebrow}>ABOUT KODESPOT</span>
        <h1>
          Thoughtful people.
          <br />
          <span>Good things, made together.</span>
        </h1>
        <p>
          We’re a focused team of developers who bring care, curiosity, and
          practical thinking to the work we do with our partners.
        </p>
      </header>

      <section className={styles.story}>
        <div>
          <span className={styles.eyebrow}>WHO WE ARE</span>
          <h2>We make the complicated feel clear.</h2>
        </div>
        <div className={styles.storyCopy}>
          <p>
            Good digital work starts with understanding people: what they need,
            what gets in their way, and what could work better.
          </p>
          <p>
            We bring design-minded thinking and hands-on engineering to each
            project, building useful experiences with the people who know them
            best—our clients and their communities.
          </p>
        </div>
      </section>

      <section className={styles.principles}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>WHAT GUIDES OUR WORK</span>
          <h2>A considered way of working.</h2>
        </div>
        <div className={styles.principleList}>
          {principles.map((principle) => (
            <article className={styles.principle} key={principle.number}>
              <span>{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.pageCta}>
        <div>
          <span className={styles.eyebrow}>LET’S BUILD SOMETHING USEFUL</span>
          <h2>Have an idea in mind?</h2>
        </div>
        <Link className={styles.ctaLink} to="/contact">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </article>
  )
}

export default AboutPage
