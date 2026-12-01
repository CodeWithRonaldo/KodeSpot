import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

function NotFoundPage() {
  return (
    <section className={styles.notFound}>
      <span className={styles.eyebrow}>404 — PAGE NOT FOUND</span>
      <h1>Looks like this page took a wrong turn.</h1>
      <Link className={styles.ctaLink} to="/">
        Back to home <span aria-hidden="true">↗</span>
      </Link>
    </section>
  )
}

export default NotFoundPage
