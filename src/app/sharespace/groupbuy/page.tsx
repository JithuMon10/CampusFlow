'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import styles from './page.module.css';

const mockGroupBuys = [
    {
        id: 1,
        title: 'Dominos Pizza Order',
        category: 'Food',
        organizer: 'Sarah Johnson',
        participants: 4,
        minParticipants: 5,
        maxParticipants: 8,
        deliveryFee: 60,
        endsAt: '2026-01-29T20:00',
        description: 'Ordering from Dominos for tonight. Split the delivery fee!',
    },
    {
        id: 2,
        title: 'Costco Bulk Shopping',
        category: 'Shopping',
        organizer: 'Mike Chen',
        participants: 6,
        minParticipants: 5,
        maxParticipants: 10,
        deliveryFee: 200,
        endsAt: '2026-01-31T12:00',
        description: 'Weekend Costco run. Share membership and transport costs.',
    },
    {
        id: 3,
        title: 'Stationery Bulk Order',
        category: 'Supplies',
        organizer: 'Lisa Garcia',
        participants: 8,
        minParticipants: 10,
        maxParticipants: 15,
        deliveryFee: 100,
        endsAt: '2026-02-01T18:00',
        description: 'Bulk order for notebooks, pens, and markers. 30% off!',
    },
    {
        id: 4,
        title: 'Swiggy Late Night',
        category: 'Food',
        organizer: 'John Smith',
        participants: 2,
        minParticipants: 4,
        maxParticipants: 6,
        deliveryFee: 50,
        endsAt: '2026-01-29T23:00',
        description: 'Late night snacks craving? Join in to split delivery.',
    },
];

export default function GroupBuyPage() {
    const [groupBuys] = useState(mockGroupBuys);

    const getTimeRemaining = (endDate: string) => {
        const end = new Date(endDate);
        const now = new Date();
        const diff = end.getTime() - now.getTime();

        if (diff <= 0) return 'Ended';

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (hours > 24) {
            const days = Math.floor(hours / 24);
            return `${days}d ${hours % 24}h left`;
        }
        return `${hours}h ${minutes}m left`;
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>💵 GroupBuy</h1>
                        <p className={styles.subtitle}>Bulk ordering for maximum savings</p>
                    </div>
                    <Link href="/sharespace/groupbuy/post">
                        <Button variant="primary">+ Start Group Buy</Button>
                    </Link>
                </div>
            </header>

            <div className={styles.grid}>
                {groupBuys.map((gb) => {
                    const progress = (gb.participants / gb.minParticipants) * 100;
                    const savingsPerPerson = Math.round(gb.deliveryFee / gb.participants);
                    const isActive = gb.participants >= gb.minParticipants;

                    return (
                        <Card key={gb.id} variant="glass" hoverable>
                            <div className={styles.gbCard}>
                                <div className={styles.gbHeader}>
                                    <Badge variant="default">{gb.category}</Badge>
                                    <span className={styles.timer}>⏱️ {getTimeRemaining(gb.endsAt)}</span>
                                </div>

                                <h3 className={styles.gbTitle}>{gb.title}</h3>
                                <p className={styles.gbDesc}>{gb.description}</p>

                                <div className={styles.progressSection}>
                                    <div className={styles.progressInfo}>
                                        <span>{gb.participants} / {gb.minParticipants} participants</span>
                                        <span className={isActive ? styles.goalMet : ''}>
                                            {isActive ? '✓ Goal Met!' : `Need ${gb.minParticipants - gb.participants} more`}
                                        </span>
                                    </div>
                                    <div className={styles.progressBar}>
                                        <div
                                            className={styles.progressFill}
                                            style={{
                                                width: `${Math.min(progress, 100)}%`,
                                                background: isActive ? 'var(--success)' : 'var(--info)'
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className={styles.savingsSection}>
                                    <div className={styles.savingsItem}>
                                        <span className={styles.savingsLabel}>Your share</span>
                                        <span className={styles.savingsValue}>₹{savingsPerPerson}</span>
                                    </div>
                                    <div className={styles.savingsItem}>
                                        <span className={styles.savingsLabel}>You save</span>
                                        <span className={styles.savingsValue} style={{ color: 'var(--success)' }}>
                                            ₹{gb.deliveryFee - savingsPerPerson}
                                        </span>
                                    </div>
                                </div>

                                <div className={styles.organizer}>
                                    <span className={styles.orgLabel}>Organized by</span>
                                    <span className={styles.orgName}>{gb.organizer}</span>
                                </div>

                                <Button variant="primary" fullWidth>
                                    Join Group Buy
                                </Button>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
