'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

const categories = ['Programming', 'Science', 'Languages', 'Mathematics', 'Design', 'Music', 'Other'];
const levels = ['beginner', 'intermediate', 'advanced'];

export default function PostSkillPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        category: 'Programming',
        type: 'teach' as 'teach' | 'learn',
        level: 'intermediate',
        credits: 2,
        description: '',
        availability: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        alert('Skill posted successfully!');
        router.push('/sharespace/skillswap');
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <Link href="/sharespace/skillswap" className={styles.backLink}>
                    ← Back to SkillSwap
                </Link>
                <h1 className={styles.title}>Post a Skill</h1>
                <p className={styles.subtitle}>Share what you know or find help for what you need</p>
            </header>

            <Card variant="glass">
                <form className={styles.form} onSubmit={handleSubmit}>
                    {/* Type Selection */}
                    <div className={styles.typeSelection}>
                        <label className={styles.label}>What do you want to do?</label>
                        <div className={styles.typeButtons}>
                            <button
                                type="button"
                                className={`${styles.typeBtn} ${formData.type === 'teach' ? styles.active : ''}`}
                                onClick={() => setFormData({ ...formData, type: 'teach' })}
                            >
                                <span className={styles.typeBtnIcon}>👨‍🏫</span>
                                <span className={styles.typeBtnTitle}>Teach</span>
                                <span className={styles.typeBtnDesc}>Share your knowledge</span>
                            </button>
                            <button
                                type="button"
                                className={`${styles.typeBtn} ${formData.type === 'learn' ? styles.active : ''}`}
                                onClick={() => setFormData({ ...formData, type: 'learn' })}
                            >
                                <span className={styles.typeBtnIcon}>📚</span>
                                <span className={styles.typeBtnTitle}>Learn</span>
                                <span className={styles.typeBtnDesc}>Find a tutor</span>
                            </button>
                        </div>
                    </div>

                    {/* Title */}
                    <div className={styles.field}>
                        <Input
                            label="Skill Title"
                            placeholder="e.g., Python Programming, Spanish Conversation"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            fullWidth
                        />
                    </div>

                    {/* Category & Level */}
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
                            <label className={styles.label}>Skill Level</label>
                            <select
                                className={styles.select}
                                value={formData.level}
                                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                            >
                                {levels.map((level) => (
                                    <option key={level} value={level}>
                                        {level.charAt(0).toUpperCase() + level.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Credits */}
                    <div className={styles.field}>
                        <label className={styles.label}>
                            Credits per Hour
                            <span className={styles.hint}>
                                💰 1 hour taught = 1 credit earned
                            </span>
                        </label>
                        <div className={styles.creditSelector}>
                            {[1, 2, 3].map((num) => (
                                <button
                                    key={num}
                                    type="button"
                                    className={`${styles.creditBtn} ${formData.credits === num ? styles.active : ''}`}
                                    onClick={() => setFormData({ ...formData, credits: num })}
                                >
                                    {num} credit{num > 1 ? 's' : ''}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className={styles.field}>
                        <label className={styles.label}>Description</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Describe what you'll teach or what you need help with..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                        />
                    </div>

                    {/* Availability */}
                    <div className={styles.field}>
                        <Input
                            label="Availability"
                            placeholder="e.g., Mon-Wed 5-7 PM, Weekends"
                            value={formData.availability}
                            onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                            fullWidth
                        />
                    </div>

                    {/* Submit */}
                    <div className={styles.actions}>
                        <Button variant="secondary" type="button" onClick={() => router.back()}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" loading={isSubmitting}>
                            {formData.type === 'teach' ? 'Post Teaching Offer' : 'Post Learning Request'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
