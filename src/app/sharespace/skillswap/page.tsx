'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { BookingModal } from '@/components/modules/ShareSpace/BookingModal';
import styles from './page.module.css';

// Mock data - will be replaced with API calls
// Mock data removed - fetching from API

const categories = ['All', 'Programming', 'Science', 'Languages', 'Mathematics', 'Design', 'Music'];
const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export default function SkillSwapPage() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLevel, setSelectedLevel] = useState('All Levels');
    const [selectedType, setSelectedType] = useState<'all' | 'teach' | 'learn'>('all');

    const [selectedSkill, setSelectedSkill] = useState<any>(null); // Added new state for selected skill

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const res = await fetch(`/api/sharespace/skills?type=${selectedType}&category=${selectedCategory}`);
                const data = await res.json();
                if (data.success) {
                    setSkills(data.data);
                }
            } catch (error) {
                console.error('Failed to fetch skills', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSkills();
    }, [selectedType, selectedCategory]);

    const filteredSkills = skills.filter((skill: any) => {
        const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            skill.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLevel = selectedLevel === 'All Levels' ||
            skill.level === selectedLevel.toLowerCase();
        return matchesSearch && matchesLevel;
    });

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><span className={styles.spinner} /></div>;

    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>🎓 SkillSwap</h1>
                        <p className={styles.subtitle}>Teach what you know, learn what you need</p>
                    </div>
                    <div className={styles.headerActions}>
                        <div className={styles.creditBalance}>
                            <span className={styles.creditIcon}>💰</span>
                            <span className={styles.creditAmount}>12</span>
                            <span className={styles.creditLabel}>Credits</span>
                        </div>
                        <Link href="/sharespace/skillswap/post">
                            <Button variant="primary">+ Post Skill</Button>
                        </Link>
                    </div>
                </div>
            </header>

            <div className={styles.filters}>
                <div className={styles.searchWrapper}>
                    <Input
                        placeholder="Search skills..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        fullWidth
                    />
                </div>

                <div className={styles.filterRow}>
                    <div className={styles.typeToggle}>
                        <button
                            className={`${styles.toggleBtn} ${selectedType === 'all' ? styles.active : ''}`}
                            onClick={() => setSelectedType('all')}
                        >
                            All
                        </button>
                        <button
                            className={`${styles.toggleBtn} ${selectedType === 'teach' ? styles.active : ''}`}
                            onClick={() => setSelectedType('teach')}
                        >
                            👨‍🏫 Teaching
                        </button>
                        <button
                            className={`${styles.toggleBtn} ${selectedType === 'learn' ? styles.active : ''}`}
                            onClick={() => setSelectedType('learn')}
                        >
                            📚 Learning
                        </button>
                    </div>

                    <div className={styles.categoryScroll}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`${styles.filterBtn} ${selectedCategory === cat ? styles.active : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <select
                        className={styles.levelSelect}
                        value={selectedLevel}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                    >
                        {levels.map((level) => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className={styles.resultsInfo}>
                <span>{filteredSkills.length} skills found</span>
            </div>

            <div className={styles.grid}>
                {filteredSkills.map((skill: any) => (
                    <Card key={skill.id} variant="glass" hoverable>
                        <div className={styles.skillCard}>
                            <div className={styles.skillHeader}>
                                <Badge variant={skill.type === 'teach' ? 'success' : 'warning'}>
                                    {skill.type === 'teach' ? '👨‍🏫 Teaching' : '📚 Looking to Learn'}
                                </Badge>
                                <Badge variant="default">{skill.category}</Badge>
                            </div>

                            <h3 className={styles.skillTitle}>{skill.title}</h3>
                            <p className={styles.skillDescription}>{skill.description}</p>

                            <div className={styles.skillMeta}>
                                <div className={styles.metaItem}>
                                    <span className={styles.metaIcon}>📊</span>
                                    <span className={styles.metaText}>
                                        {skill.level.charAt(0).toUpperCase() + skill.level.slice(1)}
                                    </span>
                                </div>
                                {skill.rating > 0 && (
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaIcon}>⭐</span>
                                        <span className={styles.metaText}>{skill.rating}</span>
                                    </div>
                                )}
                                <div className={styles.metaItem}>
                                    <span className={styles.metaIcon}>💰</span>
                                    <span className={styles.metaText}>{skill.credits} credits/hr</span>
                                </div>
                            </div>

                            <div className={styles.availability}>
                                <span className={styles.availLabel}>📅 Available:</span>
                                <span className={styles.availTimes}>
                                    {skill.availability.join(' • ')}
                                </span>
                            </div>

                            <div className={styles.userInfo}>
                                <div className={styles.userAvatar}>
                                    {skill.userName.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className={styles.userDetails}>
                                    <span className={styles.userName}>{skill.userName}</span>
                                    <span className={styles.userRep}>
                                        🏆 {skill.userReputation} rep
                                    </span>
                                </div>
                            </div>

                            <div className={styles.skillActions}>
                                <Button variant="primary" size="sm" fullWidth onClick={() => setSelectedSkill(skill)}>
                                    {skill.type === 'teach' ? 'Book Session' : 'Offer to Help'}
                                </Button>
                                <Link href={`/sharespace/skillswap/${skill.id}`}>
                                    <Button variant="secondary" size="sm" fullWidth>
                                        View Details
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {filteredSkills.length === 0 && (
                <div className={styles.emptyState}>
                    <span className={styles.emptyIcon}>🔍</span>
                    <h3>No skills found</h3>
                    <p>Try adjusting your filters or search query</p>
                </div>
            )}

            {selectedSkill && (
                <BookingModal
                    isOpen={!!selectedSkill}
                    onClose={() => setSelectedSkill(null)}
                    title={selectedSkill.title}
                />
            )}
        </div>
    );
}
