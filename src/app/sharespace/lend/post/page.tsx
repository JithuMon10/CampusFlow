'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

const categories = ['Textbooks', 'Electronics', 'Sports', 'Daily Life', 'Other'];
const conditions = ['new', 'good', 'fair', 'poor'];

export default function PostItemPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        category: 'Textbooks',
        condition: 'good',
        description: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Item listed successfully!');
        router.push('/sharespace/lend');
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <Link href="/sharespace/lend" className={styles.backLink}>
                    ← Back to ResourceLend
                </Link>
                <h1 className={styles.title}>List an Item</h1>
                <p className={styles.subtitle}>Share your items with the campus community</p>
            </header>

            <Card variant="glass">
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <Input
                            label="Item Name"
                            placeholder="e.g., Linear Algebra Textbook"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            fullWidth
                        />
                    </div>

                    <div className={styles.row}>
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
                            <label className={styles.label}>Condition</label>
                            <select
                                className={styles.select}
                                value={formData.condition}
                                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                            >
                                {conditions.map((cond) => (
                                    <option key={cond} value={cond}>
                                        {cond.charAt(0).toUpperCase() + cond.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Description</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Describe your item..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                        />
                    </div>

                    <div className={styles.actions}>
                        <Button variant="secondary" type="button" onClick={() => router.back()}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" loading={isSubmitting}>
                            List Item
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
