'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

// Mock data - will be replaced with API calls
const mockSkills = [
    {
        id: 1,
        title: 'Python Programming',
        category: 'Programming',
        type: 'teach',
        level: 'advanced',
        credits: 2,
        rating: 4.8,
        userName: 'Sarah Johnson',
        userReputation: 580,
        description: 'Data structures, algorithms, and machine learning basics.',
        availability: ['Mon 4-6 PM', 'Wed 3-5 PM'],
    },
    {
        id: 2,
        title: 'Organic Chemistry',
        category: 'Science',
        type: 'teach',
        level: 'intermediate',
        credits: 2,
        rating: 4.5,
        userName: 'Mike Chen',
        userReputation: 420,
        description: 'Help with reactions, mechanisms, and lab techniques.',
        availability: ['Tue 5-7 PM', 'Thu 4-6 PM'],
    },
    {
        id: 3,
        title: 'Spanish Conversation',
        category: 'Languages',
        type: 'teach',
        level: 'beginner',
        credits: 1,
        rating: 4.9,
        userName: 'Lisa Garcia',
        userReputation: 650,
        description: 'Native speaker offering conversational practice sessions.',
        availability: ['Mon-Fri 6-8 PM'],
    },
    {
        id: 4,
        title: 'Calculus II',
        category: 'Mathematics',
        type: 'learn',
        level: 'intermediate',
        credits: 2,
        rating: 0,
        userName: 'John Smith',
        userReputation: 310,
        description: 'Need help with integration techniques and series.',
        availability: ['Flexible'],
    },
    {
        id: 5,
        title: 'UI/UX Design',
        category: 'Design',
        type: 'teach',
        level: 'intermediate',
        credits: 2,
        rating: 4.7,
        userName: 'Emma Wilson',
        userReputation: 490,
        description: 'Figma, prototyping, and design principles.',
        availability: ['Sat 10 AM-12 PM', 'Sun 2-4 PM'],
    },
    {
        id: 6,
        title: 'Guitar Basics',
        category: 'Music',
        type: 'teach',
        level: 'beginner',
        credits: 1,
        rating: 4.6,
        userName: 'Alex Davis',
        userReputation: 380,
        description: 'Learn chords, strumming patterns, and basic songs.',
        availability: ['Wed 7-9 PM', 'Sat 3-5 PM'],
    },
];

const categories = ['All', 'Programming', 'Science', 'Languages', 'Mathematics', 'Design', 'Music'];
const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export default function SkillSwapPage() {
    const [skills] = useState(mockSkills);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLevel, setSelectedLevel] = useState('All Levels');
    const [selectedType, setSelectedType] = useState<'all' | 'teach' | 'learn'>('all');

    const filteredSkills = skills.filter((skill) => {
        const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            skill.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
        const matchesLevel = selectedLevel === 'All Levels' ||
            skill.level === selectedLevel.toLowerCase();
        const matchesType = selectedType === 'all' || skill.type === selectedType;
        return matchesSearch && matchesCategory && matchesLevel && matchesType;
    });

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
                {filteredSkills.map((skill) => (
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
                                <Button variant="primary" size="sm" fullWidth>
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
        </div>
    );
}
