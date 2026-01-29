'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import styles from './page.module.css';

const mockStudyGroups = [
    {
        id: 1,
        subject: 'Data Structures & Algorithms',
        course: 'CS201',
        level: 'intermediate',
        style: 'Problem Solving',
        members: [
            { name: 'Sarah J.', avatar: 'SJ' },
            { name: 'Mike C.', avatar: 'MC' },
            { name: 'Lisa G.', avatar: 'LG' },
        ],
        maxMembers: 6,
        meetingTime: 'Tue & Thu 5-7 PM',
        room: 'Library Room 3',
        createdBy: 'Sarah Johnson',
    },
    {
        id: 2,
        subject: 'Organic Chemistry',
        course: 'CHEM301',
        level: 'advanced',
        style: 'Discussion',
        members: [
            { name: 'John S.', avatar: 'JS' },
            { name: 'Emma W.', avatar: 'EW' },
        ],
        maxMembers: 4,
        meetingTime: 'Mon & Wed 4-6 PM',
        room: 'Science Block B2',
        createdBy: 'John Smith',
    },
    {
        id: 3,
        subject: 'Machine Learning',
        course: 'CS401',
        level: 'intermediate',
        style: 'Project Based',
        members: [
            { name: 'Alex D.', avatar: 'AD' },
            { name: 'Nina P.', avatar: 'NP' },
            { name: 'Raj K.', avatar: 'RK' },
            { name: 'Sara M.', avatar: 'SM' },
        ],
        maxMembers: 5,
        meetingTime: 'Sat 10 AM - 1 PM',
        room: 'Computer Lab A',
        createdBy: 'Alex Davis',
    },
    {
        id: 4,
        subject: 'Calculus II',
        course: 'MATH201',
        level: 'beginner',
        style: 'Visual Learning',
        members: [
            { name: 'Tom H.', avatar: 'TH' },
        ],
        maxMembers: 5,
        meetingTime: 'Flexible',
        room: 'TBD',
        createdBy: 'Tom Harris',
    },
];

export default function StudyGroupsPage() {
    const [groups] = useState(mockStudyGroups);

    const getLevelColor = (level: string) => {
        switch (level) {
            case 'beginner': return 'success';
            case 'intermediate': return 'warning';
            case 'advanced': return 'occupied';
            default: return 'default';
        }
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>📖 StudyGroups</h1>
                        <p className={styles.subtitle}>Find your perfect study partners</p>
                    </div>
                    <Link href="/sharespace/studygroups/create">
                        <Button variant="primary">+ Create Group</Button>
                    </Link>
                </div>
                <div className={styles.matchingCta}>
                    <span className={styles.matchIcon}>🎯</span>
                    <div className={styles.matchContent}>
                        <h3>Smart Matching Available</h3>
                        <p>Let us find compatible study partners based on your course, skill level, and schedule.</p>
                    </div>
                    <Button variant="secondary" size="sm">Find My Match</Button>
                </div>
            </header>

            <div className={styles.grid}>
                {groups.map((group) => (
                    <Card key={group.id} variant="glass" hoverable>
                        <div className={styles.groupCard}>
                            <div className={styles.groupHeader}>
                                <Badge variant="default">{group.course}</Badge>
                                <Badge variant={getLevelColor(group.level) as any}>
                                    {group.level.charAt(0).toUpperCase() + group.level.slice(1)}
                                </Badge>
                                <Badge variant="default">{group.style}</Badge>
                            </div>

                            <h3 className={styles.groupTitle}>{group.subject}</h3>

                            <div className={styles.membersSection}>
                                <div className={styles.avatarStack}>
                                    {group.members.map((member, i) => (
                                        <div
                                            key={i}
                                            className={styles.memberAvatar}
                                            style={{ marginLeft: i > 0 ? '-8px' : 0 }}
                                            title={member.name}
                                        >
                                            {member.avatar}
                                        </div>
                                    ))}
                                    {group.members.length < group.maxMembers && (
                                        <div className={styles.emptySlot} style={{ marginLeft: '-8px' }}>
                                            +{group.maxMembers - group.members.length}
                                        </div>
                                    )}
                                </div>
                                <span className={styles.memberCount}>
                                    {group.members.length}/{group.maxMembers} members
                                </span>
                            </div>

                            <div className={styles.groupDetails}>
                                <div className={styles.detailRow}>
                                    <span className={styles.detailIcon}>📅</span>
                                    <span>{group.meetingTime}</span>
                                </div>
                                <div className={styles.detailRow}>
                                    <span className={styles.detailIcon}>📍</span>
                                    <span>{group.room}</span>
                                </div>
                            </div>

                            <div className={styles.groupActions}>
                                <Button
                                    variant="primary"
                                    fullWidth
                                    disabled={group.members.length >= group.maxMembers}
                                >
                                    {group.members.length >= group.maxMembers ? 'Group Full' : 'Request to Join'}
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
