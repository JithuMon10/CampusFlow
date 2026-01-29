'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/common/Input';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Loading } from '@/components/common/Loading';
import styles from './page.module.css';

interface Student {
    id: number;
    name: string;
    class: string;
    technicalSkills: string[];
    familiarWith: string[];
    hobbies: string[];
    place: string;
    email: string;
    avatar: string;
}

export default function DirectoryPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedClass, setSelectedClass] = useState('all');

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchStudents();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, selectedClass]);

    async function fetchStudents() {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (search) params.append('q', search);
            if (selectedClass !== 'all') params.append('class', selectedClass);

            const res = await fetch(`/api/directory?${params}`);
            const data = await res.json();

            if (data.success) {
                setStudents(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch students', error);
        } finally {
            setLoading(false);
        }
    }

    const classes = ["S2CC", "S2CS1", "S2CS2", "S2EC", "S2EEE", "S4CC", "S4CS1", "S4CS2", "S4EC", "S4EEE", "S6CC", "S6CS1", "S6CS2", "S6EC", "S6EEE", "S8CC", "S8CS1", "S8CS2", "S8EC", "S8EEE"];

    return (
        <main className={styles.main}>
            <div className="container">
                <header className={styles.header}>
                    <h1 className={styles.title}>👥 Student Directory</h1>
                    <p className={styles.subtitle}>Connect with peers, find study partners, and discover skills.</p>
                </header>

                <div className={styles.searchBar}>
                    <Input
                        placeholder="Search by name, place, or hobby..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className={styles.searchInput}
                        fullWidth
                    />

                    <select
                        className={styles.select}
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                    >
                        <option value="all">All Classes</option>
                        {classes.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className={styles.loading}>
                        <Loading size="lg" text="Finding students..." />
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {students.map(student => (
                            <Card key={student.id} variant="glass" className={styles.studentCard} hoverable>
                                <div className={styles.cardHeader}>
                                    <img src={student.avatar} alt={student.name} className={styles.avatar} />
                                    <div>
                                        <h3 className={styles.name}>{student.name}</h3>
                                        <Badge variant="primary" size="sm" className={styles.classBadge}>
                                            {student.class}
                                        </Badge>
                                    </div>
                                </div>

                                <div className={styles.section}>
                                    <p className={styles.label}>📍 Place</p>
                                    <p className={styles.value}>{student.place}</p>
                                </div>

                                <div className={styles.section}>
                                    <p className={styles.label}>🛠️ Skills</p>
                                    <div className={styles.tags}>
                                        {student.technicalSkills.map(skill => (
                                            <span key={skill} className={styles.tag}>{skill}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.section}>
                                    <p className={styles.label}>📚 Familiar With</p>
                                    <div className={styles.tags}>
                                        {student.familiarWith.map(tool => (
                                            <span key={tool} className={`${styles.tag} ${styles.toolTag}`}>{tool}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.section}>
                                    <p className={styles.label}>🎨 Hobbies</p>
                                    <p className={styles.value}>{student.hobbies.join(', ')}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
