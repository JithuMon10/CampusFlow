'use client';

import styles from './campusflow.module.css'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'

export default function CampusFlowPage() {
    // Sample data - will be replaced with real API data
    const resources = [
        {
            id: 1,
            name: 'Main Library - Floor 3',
            category: 'Study Spaces',
            status: 'available',
            available: 35,
            total: 50,
        },
        {
            id: 2,
            name: 'Computer Lab A',
            category: 'Equipment',
            status: 'partial',
            available: 8,
            total: 30,
        },
        {
            id: 3,
            name: 'Auditorium',
            category: 'Facilities',
            status: 'occupied',
            available: 0,
            total: 200,
        },
        {
            id: 4,
            name: 'Maker Space',
            category: 'Facilities',
            status: 'available',
            available: 12,
            total: 15,
        },
    ];

    return (
        <main className={styles.main}>
            <div className="container">
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>🏢 CampusFlow</h1>
                        <p className={styles.subtitle}>Real-time campus resource availability</p>
                    </div>
                    <Button onClick={() => alert('Reserve feature coming soon!')}>
                        Reserve Resource
                    </Button>
                </header>

                <div className={styles.filters}>
                    <button className={`${styles.filterBtn} ${styles.active}`}>All</button>
                    <button className={styles.filterBtn}>Study Spaces</button>
                    <button className={styles.filterBtn}>Equipment</button>
                    <button className={styles.filterBtn}>Facilities</button>
                </div>

                <div className={styles.grid}>
                    {resources.map((resource) => (
                        <Card key={resource.id} variant="glass" hoverable>
                            <div className={styles.resourceCard}>
                                <div className={styles.resourceHeader}>
                                    <h3>{resource.name}</h3>
                                    <Badge
                                        variant={resource.status as 'available' | 'partial' | 'occupied'}
                                    >
                                        {resource.status === 'available' && '🟢 Available'}
                                        {resource.status === 'partial' && '🟡 Partial'}
                                        {resource.status === 'occupied' && '🔴 Occupied'}
                                    </Badge>
                                </div>

                                <p className={styles.category}>{resource.category}</p>

                                <div className={styles.availability}>
                                    <div className={styles.availabilityBar}>
                                        <div
                                            className={styles.availabilityFill}
                                            style={{
                                                width: `${(resource.available / resource.total) * 100}%`,
                                                background:
                                                    resource.status === 'available' ? 'var(--status-available)' :
                                                        resource.status === 'partial' ? 'var(--status-partial)' :
                                                            'var(--status-occupied)'
                                            }}
                                        />
                                    </div>
                                    <p className={styles.availabilityText}>
                                        {resource.available} / {resource.total} available
                                    </p>
                                </div>

                                <div className={styles.actions}>
                                    <Button size="sm" fullWidth variant="primary">
                                        Reserve
                                    </Button>
                                    <Button size="sm" fullWidth variant="secondary" onClick={() => alert('Opening resource details...')}>
                                        Details
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </main>
    );
}
