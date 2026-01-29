'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import styles from './page.module.css';

const mockRides = [
    {
        id: 1,
        from: 'Campus North Gate',
        to: 'Airport',
        departureTime: '2026-01-30T14:00',
        driverName: 'Sarah Johnson',
        driverRep: 580,
        availableSeats: 3,
        totalCost: 800,
        passengers: 1,
        status: 'open',
    },
    {
        id: 2,
        from: 'Campus Main Gate',
        to: 'Central Mall',
        departureTime: '2026-01-29T18:30',
        driverName: 'Mike Chen',
        driverRep: 420,
        availableSeats: 2,
        totalCost: 300,
        passengers: 2,
        status: 'open',
    },
    {
        id: 3,
        from: 'Boys Hostel',
        to: 'Tech Park',
        departureTime: '2026-01-30T09:00',
        driverName: 'Lisa Garcia',
        driverRep: 650,
        availableSeats: 0,
        totalCost: 400,
        passengers: 4,
        status: 'full',
    },
    {
        id: 4,
        from: 'Campus South Gate',
        to: 'City Railway Station',
        departureTime: '2026-01-31T06:00',
        driverName: 'John Smith',
        driverRep: 310,
        availableSeats: 4,
        totalCost: 500,
        passengers: 0,
        status: 'open',
    },
];

export default function RidePoolPage() {
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/sharespace/rides')
            .then(res => res.json())
            .then(data => {
                if (data.success) setRides(data.data);
            })
            .finally(() => setLoading(false));
    }, []);

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const formatTime = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>🚗 RidePool</h1>
                        <p className={styles.subtitle}>Split transportation costs with campus peers</p>
                    </div>
                    <Link href="/sharespace/rides/post">
                        <Button variant="primary">+ Post a Ride</Button>
                    </Link>
                </div>
                <div className={styles.statsRow}>
                    <div className={styles.stat}>
                        <span className={styles.statIcon}>🚗</span>
                        <span className={styles.statValue}>{rides.filter(r => r.status === 'open').length}</span>
                        <span className={styles.statLabel}>Active Rides</span>
                    </div>
                    <div className={styles.stat}>
                        <span className={styles.statIcon}>💰</span>
                        <span className={styles.statValue}>₹45K</span>
                        <span className={styles.statLabel}>Saved This Month</span>
                    </div>
                    <div className={styles.stat}>
                        <span className={styles.statIcon}>🌱</span>
                        <span className={styles.statValue}>2.3T</span>
                        <span className={styles.statLabel}>CO₂ Reduced</span>
                    </div>
                </div>
            </header>

            <div className={styles.grid}>
                {rides.map((ride: any) => {
                    const costPerPerson = Math.round(ride.cost / (ride.seats + 1));
                    return (
                        <Card key={ride.id} variant="glass" hoverable>
                            <div className={styles.rideCard}>
                                <div className={styles.rideRoute}>
                                    <div className={styles.routePoint}>
                                        <span className={styles.routeDot} style={{ background: 'var(--success)' }} />
                                        <span className={styles.routeText}>{ride.from}</span>
                                    </div>
                                    <div className={styles.routeLine} />
                                    <div className={styles.routePoint}>
                                        <span className={styles.routeDot} style={{ background: 'var(--error)' }} />
                                        <span className={styles.routeText}>{ride.to}</span>
                                    </div>
                                </div>

                                <div className={styles.rideDetails}>
                                    <div className={styles.detailItem}>
                                        <span>🕐</span>
                                        <span>{ride.time}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span>💺</span>
                                        <span>{ride.seats} seats available</span>
                                    </div>
                                </div>

                                <div className={styles.costSection}>
                                    <div className={styles.costBreakdown}>
                                        <span className={styles.costLabel}>Cost per person</span>
                                        <span className={styles.costValue}>₹{costPerPerson}</span>
                                    </div>
                                    <div className={styles.savingsTag}>
                                        Save vs solo
                                    </div>
                                </div>

                                <div className={styles.driverInfo}>
                                    <div className={styles.driverAvatar}>
                                        {ride.driver.split(' ').map((n: string) => n[0]).join('')}
                                    </div>
                                    <div className={styles.driverDetails}>
                                        <span className={styles.driverName}>{ride.driver}</span>
                                        <div className={styles.driverMeta}>
                                            {ride.verified && <Badge variant="success">✓ Verified</Badge>}
                                            {ride.vehicle && <span className={styles.driverRep}>{ride.vehicle}</span>}
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.rideActions}>
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        disabled={ride.status === 'full'}
                                    >
                                        {ride.status === 'full' ? 'Ride Full' : 'Join Ride'}
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
