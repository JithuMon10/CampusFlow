import Link from 'next/link';
import styles from './layout.module.css';

export default function ShareSpaceLayout({ children }: { children: React.ReactNode }) {
    const features = [
        { name: 'SkillSwap', href: '/sharespace/skillswap', icon: '🎓', color: 'var(--primary-500)' },
        { name: 'ResourceLend', href: '/sharespace/lend', icon: '📚', color: 'var(--success)' },
        { name: 'RidePool', href: '/sharespace/rides', icon: '🚗', color: 'var(--warning)' },
        { name: 'GroupBuy', href: '/sharespace/groupbuy', icon: '💵', color: 'var(--info)' },
        { name: 'StudyGroups', href: '/sharespace/studygroups', icon: '📖', color: '#8b5cf6' },
    ];

    return (
        <div className={styles.layout}>
            <nav className={styles.nav}>
                <div className={styles.navContent}>
                    <Link href="/sharespace" className={styles.logo}>
                        <span className={styles.logoIcon}>🤝</span>
                        <span className={styles.logoText}>ShareSpace</span>
                    </Link>
                    <div className={styles.navLinks}>
                        {features.map((feature) => (
                            <Link
                                key={feature.name}
                                href={feature.href}
                                className={styles.navLink}
                                style={{ '--accent-color': feature.color } as React.CSSProperties}
                            >
                                <span className={styles.navIcon}>{feature.icon}</span>
                                <span className={styles.navName}>{feature.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>
            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
}
