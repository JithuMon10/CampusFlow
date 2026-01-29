'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

export default function PostRidePage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        from: '',
        to: '',
        date: '',
        time: '',
        seats: 3,
        cost: 300,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Ride posted successfully!');
        router.push('/sharespace/rides');
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <Link href="/sharespace/rides" className={styles.backLink}>
                    ← Back to RidePool
                </Link>
                <h1 className={styles.title}>Post a Ride</h1>
                <p className={styles.subtitle}>Offer seats and split costs with fellow students</p>
            </header>

            <Card variant="glass">
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <Input
                            label="Pickup Location"
                            placeholder="e.g., Campus North Gate"
                            value={formData.from}
                            onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                            fullWidth
                        />
                    </div>

                    <div className={styles.field}>
                        <Input
                            label="Destination"
                            placeholder="e.g., Airport"
                            value={formData.to}
                            onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                            fullWidth
                        />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Date</label>
                            <input
                                type="date"
                                className={styles.input}
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Time</label>
                            <input
                                type="time"
                                className={styles.input}
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Available Seats</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="1"
                                max="6"
                                value={formData.seats}
                                onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Total Cost (₹)</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="50"
                                step="50"
                                value={formData.cost}
                                onChange={(e) => setFormData({ ...formData, cost: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className={styles.costPreview}>
                        <span>Cost per passenger: </span>
                        <span className={styles.costValue}>₹{Math.round(formData.cost / (formData.seats + 1))}</span>
                    </div>

                    <div className={styles.actions}>
                        <Button variant="secondary" type="button" onClick={() => router.back()}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" loading={isSubmitting}>
                            Post Ride
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
