import styles from './App.module.css'

const services = [
  {
    number: '01',
    title: 'Product development',
    description:
      'From early prototype to polished product, we turn complex ideas into useful digital experiences.',
  },
  {
    number: '02',
    title: 'Web engineering',
    description:
      'Fast, accessible websites and applications built to feel effortless and work reliably.',
  },
  {
    number: '03',
    title: 'Design systems',
    description:
      'A thoughtful foundation of components and patterns that helps teams move with confidence.',
  },
]

const capabilities = [
  {
    number: '01',
    title: 'Digital products',
    description: 'Clear, considered interfaces for the things people use every day.',
    className: styles.productVisual,
    visual: (
      <div className={styles.productWindow} aria-hidden="true">
        <div className={styles.windowBar}>
          <span />
          <span />
          <span />
          <i />
        </div>
        <div className={styles.productContent}>
          <div className={styles.productSidebar}>
            <b />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className={styles.productMain}>
            <span className={styles.visualEyebrow}>OVERVIEW</span>
            <b />
            <div className={styles.chart}>
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className={styles.chartFooter}>
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Web platforms',
    description: 'Flexible foundations that bring your service, story, and community together.',
    className: styles.platformVisual,
    visual: (
      <div className={styles.platformArt} aria-hidden="true">
        <div className={styles.sunMark} />
        <div className={styles.platformCopy}>
          <span>MADE FOR WHAT'S NEXT</span>
          <b>Ideas into<br />everyday.</b>
          <i />
        </div>
        <div className={styles.platformOrb} />
        <div className={styles.platformRing} />
      </div>
    ),
  },
  {
    number: '03',
    title: 'Design systems',
    description: 'Reusable building blocks for a consistent, confident product experience.',
    className: styles.systemVisual,
    visual: (
      <div className={styles.systemArt} aria-hidden="true">
        <div className={styles.systemCard}>
          <span>BUTTON</span>
          <b>Continue</b>
        </div>
        <div className={styles.systemTokens}>
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.systemLines}>
          <b />
          <span />
          <span />
        </div>
        <div className={styles.systemDot} />
      </div>
    ),
  },
]

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? styles.diagonalArrow : styles.arrow}
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function App() {
  return (
    <main>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="KodeSpot home">
          <span className={styles.logoMark} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>kode<span className={styles.wordmarkLight}>spot</span></span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#services">What we do</a>
          <a href="#approach">Our approach</a>
          <a href="#contact" className={styles.navContact}>
            Get in touch <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <div className={styles.availability}>
            <span />
            A focused team for big ideas
          </div>
          <h1>Good ideas<br />deserve <span>good code.</span></h1>
          <p>
            We’re a team of developers who care about the details—building thoughtful
            digital products that make a difference.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#contact">
              Start a conversation <ArrowIcon />
            </a>
            <a className={styles.textLink} href="#services">
              See what we do <span>↓</span>
            </a>
          </div>
          <div className={styles.heroNote}>
            <span>INDEPENDENT BY NATURE</span>
            <span>COLLABORATIVE BY DESIGN</span>
          </div>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.artGrid} />
          <div className={`${styles.artOrbit} ${styles.artOrbitOuter}`} />
          <div className={`${styles.artOrbit} ${styles.artOrbitInner}`} />
          <div className={styles.artCore}>
            <div className={styles.coreGlyph}>
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className={styles.artLabel}>
            <span>THOUGHTFUL</span>
            <span>BY DESIGN</span>
          </div>
          <div className={styles.artCaption}>
            <span>CREATIVE THINKING</span>
            <span className={styles.captionLine} />
            <span>CAREFUL BUILDING</span>
          </div>
          <div className={styles.artIndex}>KS — 001</div>
        </div>
        <div className={styles.heroFooter}>
          <span>DESIGN MINDS. ENGINEERING HANDS.</span>
          <a href="#services">SCROLL TO EXPLORE <span>↓</span></a>
        </div>
      </section>

      <section className={styles.capabilities} id="services">
        <div className={styles.sectionIntro}>
          <div>
            <span className={styles.kicker}>A FEW THINGS WE DO WELL</span>
            <h2>From first sketch<br />to <span>finished product.</span></h2>
          </div>
          <p>
            Good work happens when design and engineering are part of the same
            conversation. That’s how we like to work.
          </p>
        </div>
        <div className={styles.capabilityGrid}>
          {capabilities.map((item) => (
            <article className={styles.capabilityCard} key={item.number}>
              <div className={`${styles.capabilityVisual} ${item.className}`}>
                {item.visual}
                <span className={styles.cardIndex}>{item.number} / 03</span>
              </div>
              <div className={styles.capabilityInfo}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.services} id="approach">
        <div className={styles.servicesHeading}>
          <span className={styles.kicker}>HOW WE CAN HELP</span>
          <h2>Small team.<br /><span>Full picture.</span></h2>
          <p>
            We bring the right people and the right questions to every project.
            No handoffs into the unknown—just good people, working closely.
          </p>
        </div>
        <div className={styles.serviceList}>
          {services.map((service) => (
            <article className={styles.serviceRow} key={service.number}>
              <span className={styles.serviceNumber}>{service.number}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <ArrowIcon diagonal />
            </article>
          ))}
        </div>
      </section>

      <section className={styles.statement}>
        <span className={styles.kicker}>A NOTE ON HOW WE WORK</span>
        <p>
          The best work isn’t just built to <span>work.</span><br />
          It’s built to <em>matter.</em>
        </p>
        <div className={styles.statementFoot}>
          <span>THOUGHTFUL FROM THE FIRST HELLO</span>
          <span className={styles.statementMark}>K<span>/</span>S</span>
          <span>CAREFUL THROUGH THE LAST DETAIL</span>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className={styles.contactTop}>
          <span className={styles.kicker}>HAVE SOMETHING IN MIND?</span>
          <span className={styles.contactStamp}>GOOD THINGS START HERE <i /></span>
        </div>
        <h2>Let’s make<br />something <span>matter.</span></h2>
        <div className={styles.contactBottom}>
          <p>
            Tell us what you’re thinking. We’ll bring curiosity, clear thinking,
            and a team that cares about getting it right.
          </p>
          <a className={styles.contactButton} href="mailto:levelupdevs1@gmail.com">
            Say hello <ArrowIcon diagonal />
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <a className={styles.wordmark} href="#top" aria-label="KodeSpot, back to top">
          <span className={styles.logoMark} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>kode<span className={styles.wordmarkLight}>spot</span></span>
        </a>
        <span className={styles.footerNote}>Independent minds. Good things made.</span>
        <a className={styles.backToTop} href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  )
}

export default App
