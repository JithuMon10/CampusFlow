import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import styles from './page.module.css';

export default function ShareSpacePage() {
    const features = [
        {
            id: 'skillswap',
            name: 'SkillSwap',
            icon: '🎓',
            description: 'Time-bank tutoring system. Teach what you know, learn what you need.',
            stats: { active: 156, sessions: '2.3K' },
            color: 'var(--primary-500)',
            href: '/sharespace/skillswap',
        },
        {
            id: 'resourcelend',
            name: 'ResourceLend',
            icon: '📚',
            description: 'Share textbooks, equipment, and tools with the campus community.',
            stats: { items: 342, borrowed: '1.8K' },
            color: 'var(--success)',
            href: '/sharespace/lend',
        },
        {
            id: 'ridepool',
            name: 'RidePool',
            icon: '🚗',
            description: 'Split transportation costs. Find rides to airports, malls, and events.',
            stats: { rides: 89, saved: '₹45K' },
            color: 'var(--warning)',
            href: '/sharespace/rides',
        },
        {
            id: 'groupbuy',
            name: 'GroupBuy',
            icon: '💵',
            description: 'Bulk ordering for savings. Food, supplies, and more.',
            stats: { active: 23, savings: '40%' },
            color: 'var(--info)',
            href: '/sharespace/groupbuy',
        },
        {
            id: 'studygroups',
            name: 'StudyGroups',
            icon: '📖',
            description: 'Smart matching for study partners based on skill level and schedule.',
            stats: { groups: 67, members: 312 },
            color: '#8b5cf6',
            href: '/sharespace/studygroups',
        },
    ];

    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1 className={styles.title}>
                        <span className={styles.titleIcon}>🤝</span>
                        ShareSpace
                    </h1>
                    <p className={styles.subtitle}>
                        Connect with peers, share resources, and build community
                    </p>
                </div>
                <div className={styles.statsRow}>
                    <div className={styles.stat}>
                        <span className={styles.statValue}>1,247</span>
                        <span className={styles.statLabel}>Active Users</span>
                    </div>
                    <div className={styles.stat}>
                        <span className={styles.statValue}>5.2K</span>
                        <span className={styles.statLabel}>Connections</span>
                    </div>
                    <div className={styles.stat}>
                        <span className={styles.statValue}>₹2.1L</span>
                        <span className={styles.statLabel}>Saved</span>
                    </div>
                </div>
            </header>

            <section className={styles.featuresSection}>
                <h2 className={styles.sectionTitle}>Explore Features</h2>
                <div className={styles.featuresGrid}>
                    {features.map((feature, index) => (
                        <Link
                            key={feature.id}
                            href={feature.href}
                            className={styles.featureLink}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Card variant="glass" hoverable>
                                <div className={styles.featureCard}>
                                    <div
                                        className={styles.featureIcon}
                                        style={{ background: `${feature.color}20` }}
                                    >
                                        <span>{feature.icon}</span>
                                    </div>
                                    <div className={styles.featureContent}>
                                        <h3
                                            className={styles.featureName}
                                            style={{ color: feature.color }}
                                        >
                                            {feature.name}
                                        </h3>
                                        <p className={styles.featureDescription}>
                                            {feature.description}
                                        </p>
                                        <div className={styles.featureStats}>
                                            {Object.entries(feature.stats).map(([key, value]) => (
                                                <Badge key={key} variant="default">
                                                    {value} {key}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={styles.featureArrow}>→</div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>

            <section className={styles.reputationSection}>
                <Card variant="glass">
                    <div className={styles.reputationCard}>
                        <div className={styles.reputationInfo}>
                            <h3>Your Reputation</h3>
                            <p className={styles.reputationScore}>
                                <span className={styles.scoreValue}>450</span>
                                <Badge variant="success">🥈 Reliable</Badge>
                            </p>
                            <p className={styles.reputationHint}>
                                Earn points by lending items, teaching skills, and being active in the community.
                            </p>
                        </div>
                        <div className={styles.reputationActions}>
                            <Button variant="primary" size="sm">View History</Button>
                            <Button variant="secondary" size="sm">How It Works</Button>
                        </div>
                    </div>
                </Card>
            </section>
        </div>
    );
}
