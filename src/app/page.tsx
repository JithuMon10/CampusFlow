import styles from './page.module.css'
import Link from 'next/link'

export default function Home() {
    return (
        <main className={styles.main}>
            <div className={styles.hero}>
                <div className={styles.logo}>
                    <h1 className={styles.title}>🏫 CampusHub</h1>
                    <p className={styles.tagline}>Your Campus, Simplified</p>
                </div>

                <p className={styles.description}>
                    One platform to find resources, connect with peers, collaborate on projects,
                    and automate repetitive tasks.
                </p>

                <div className={styles.modules}>
                    <Link href="/campusflow" className={`${styles.moduleCard} ${styles.campusflow}`}>
                        <div className={styles.moduleIcon}>🏢</div>
                        <h2>CampusFlow</h2>
                        <p>Real-time resource availability</p>
                        <span className={styles.status}>🚧 In Development</span>
                    </Link>

                    <Link href="/sharespace" className={`${styles.moduleCard} ${styles.sharespace}`}>
                        <div className={styles.moduleIcon}>🤝</div>
                        <h2>ShareSpace</h2>
                        <p>Peer-to-peer coordination</p>
                        <span className={styles.statusActive}>✅ Ready</span>
                    </Link>

                    <Link href="/taskstream" className={`${styles.moduleCard} ${styles.taskstream}`}>
                        <div className={styles.moduleIcon}>✅</div>
                        <h2>TaskStream</h2>
                        <p>Project collaboration</p>
                        <span className={styles.status}>📋 Planned</span>
                    </Link>

                    <Link href="/autoflow" className={`${styles.moduleCard} ${styles.autoflow}`}>
                        <div className={styles.moduleIcon}>⚡</div>
                        <h2>AutoFlow</h2>
                        <p>Workflow automation</p>
                        <span className={styles.status}>📋 Planned</span>
                    </Link>

                    <Link href="/directory" className={`${styles.moduleCard} ${styles.directory}`}>
                        <div className={styles.moduleIcon}>👥</div>
                        <h2>Directory</h2>
                        <p>Find students & skills</p>
                        <span className={styles.statusActive}>✅ New</span>
                    </Link>
                </div>

                <div className={styles.impact}>
                    <div className={styles.stat}>
                        <div className={styles.statValue}>10-15</div>
                        <div className={styles.statLabel}>Hours saved per week</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statValue}>40%</div>
                        <div className={styles.statLabel}>Resource utilization</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statValue}>4</div>
                        <div className={styles.statLabel}>Powerful modules</div>
                    </div>
                </div>
            </div>
        </main>
    )
}
