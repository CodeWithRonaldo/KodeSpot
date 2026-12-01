import styles from './Pages.module.css'

function ContactPage() {
  return (
    <article className={styles.page}>
      <header className={styles.pageHero}>
        <span className={styles.eyebrow}>CONTACT</span>
        <h1>
          Have something
          <br />
          <span>good in mind?</span>
        </h1>
        <p>
          Tell us a little about what you’re working on. We’d love to hear what
          you have in mind and explore how we can help.
        </p>
      </header>

      <section className={styles.contactPanel}>
        <div className={styles.contactCopy}>
          <span className={styles.eyebrow}>START A CONVERSATION</span>
          <h2>Let’s talk about your idea.</h2>
          <p>
            Share a few details about your project, what you’re hoping to
            achieve, and where you are in the process. We’ll take it from there.
          </p>
        </div>
        <a className={styles.emailButton} href="mailto:levelupdevs1@gmail.com">
          Email the team <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className={styles.contactNote}>
        <span className={styles.eyebrow}>A GOOD PLACE TO START</span>
        <p>
          Not sure what you need yet? That’s okay. A little context about your
          goals is enough to get the conversation going.
        </p>
      </section>
    </article>
  )
}

export default ContactPage
