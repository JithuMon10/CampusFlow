'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

const categories = ['Food', 'Shopping', 'Supplies', 'Other'];

export default function PostGroupBuyPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        category: 'Food',
        description: '',
        minParticipants: 4,
        maxParticipants: 8,
        deliveryFee: 100,
        endsIn: 24,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Group buy started successfully!');
        router.push('/sharespace/groupbuy');
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <Link href="/sharespace/groupbuy" className={styles.backLink}>
                    ← Back to GroupBuy
                </Link>
                <h1 className={styles.title}>Start a Group Buy</h1>
                <p className={styles.subtitle}>Organize bulk purchases and save together</p>
            </header>

            <Card variant="glass">
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <Input
                            label="Title"
                            placeholder="e.g., Dominos Pizza Order"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            fullWidth
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Category</label>
                        <select
                            className={styles.select}
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Description</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Describe what you're ordering and any details..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={3}
                        />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Min Participants</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="2"
                                max="20"
                                value={formData.minParticipants}
                                onChange={(e) => setFormData({ ...formData, minParticipants: parseInt(e.target.value) })}
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Max Participants</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="2"
                                max="30"
                                value={formData.maxParticipants}
                                onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Total Delivery/Fee (₹)</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="0"
                                step="10"
                                value={formData.deliveryFee}
                                onChange={(e) => setFormData({ ...formData, deliveryFee: parseInt(e.target.value) })}
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Ends in (hours)</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="1"
                                max="72"
                                value={formData.endsIn}
                                onChange={(e) => setFormData({ ...formData, endsIn: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className={styles.savingsPreview}>
                        <div className={styles.savingsItem}>
                            <span>Individual cost:</span>
                            <span>₹{formData.deliveryFee}</span>
                        </div>
                        <div className={styles.savingsItem}>
                            <span>With group ({formData.minParticipants} people):</span>
                            <span className={styles.savingsValue}>₹{Math.round(formData.deliveryFee / formData.minParticipants)}</span>
                        </div>
                        <div className={styles.savingsHighlight}>
                            Each person saves ₹{formData.deliveryFee - Math.round(formData.deliveryFee / formData.minParticipants)}!
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <Button variant="secondary" type="button" onClick={() => router.back()}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" loading={isSubmitting}>
                            Start Group Buy
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
