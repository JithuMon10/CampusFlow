'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

const levels = ['beginner', 'intermediate', 'advanced'];
const studyStyles = ['Discussion', 'Problem Solving', 'Project Based', 'Visual Learning', 'Mixed'];

export default function CreateStudyGroupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        subject: '',
        course: '',
        level: 'intermediate',
        style: 'Discussion',
        maxMembers: 5,
        meetingTime: '',
        room: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Study group created successfully!');
        router.push('/sharespace/studygroups');
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <Link href="/sharespace/studygroups" className={styles.backLink}>
                    ← Back to StudyGroups
                </Link>
                <h1 className={styles.title}>Create Study Group</h1>
                <p className={styles.subtitle}>Form a group for collaborative learning</p>
            </header>

            <Card variant="glass">
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <Input
                            label="Subject"
                            placeholder="e.g., Data Structures & Algorithms"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            fullWidth
                        />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <Input
                                label="Course Code"
                                placeholder="e.g., CS201"
                                value={formData.course}
                                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                                fullWidth
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Max Members</label>
                            <input
                                type="number"
                                className={styles.input}
                                min="2"
                                max="10"
                                value={formData.maxMembers}
                                onChange={(e) => setFormData({ ...formData, maxMembers: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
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
                        <div className={styles.field}>
                            <label className={styles.label}>Study Style</label>
                            <select
                                className={styles.select}
                                value={formData.style}
                                onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                            >
                                {studyStyles.map((style) => (
                                    <option key={style} value={style}>{style}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <Input
                                label="Meeting Time"
                                placeholder="e.g., Tue & Thu 5-7 PM"
                                value={formData.meetingTime}
                                onChange={(e) => setFormData({ ...formData, meetingTime: e.target.value })}
                                fullWidth
                            />
                        </div>
                        <div className={styles.field}>
                            <Input
                                label="Meeting Room"
                                placeholder="e.g., Library Room 3"
                                value={formData.room}
                                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                                fullWidth
                            />
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <Button variant="secondary" type="button" onClick={() => router.back()}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" loading={isSubmitting}>
                            Create Group
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
