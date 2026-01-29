'use client';

import styles from './page.module.css';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';

// Fake Data for Homepage
const currentUser = {
    name: 'Jithendra',
    course: 'B.Tech CSE',
    year: '3rd Year',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jithendra',
    reputation: 850,
};

const friends = [
    { id: 1, name: 'Sanjay K', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjay' },
    { id: 2, name: 'Megha L', status: 'offline', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Megha' },
    { id: 3, name: 'Rahul P', status: 'studying', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul' },
    { id: 4, name: 'Anjali S', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali' },
];

const mockGroups = [
  { id: 1, name: 'Exam Study Group', members: 4, active: true },
  { id: 2, name: 'Project Alpha', members: 3, active: false },
  { id: 3, name: 'CodeWar Team', members: 5, active: true },
];

const events = [
    { id: 1, title: 'Tech Fest 2026', date: 'Feb 15 • 10:00 AM', location: 'Main Auditorium', type: 'Technology' },
    { id: 2, title: 'Hackathon: CodeWar', date: 'Feb 18 • 09:00 AM', location: 'CS Block', type: 'Competition' },
    { id: 3, title: 'Music Night', date: 'Feb 20 • 06:00 PM', location: 'Open Air Theatre', type: 'Cultural' },
    { id: 4, title: 'Football Finals', date: 'Feb 22 • 04:00 PM', location: 'Central Ground', type: 'Sports' },
    { id: 5, title: 'Startup Pitch', date: 'Feb 25 • 11:30 AM', location: 'Incubation Center', type: 'Business' },
    { id: 6, title: 'Photography Workshop', date: 'Feb 28 • 02:00 PM', location: 'Seminar Hall', type: 'Art' },
];

const features = [
    {
        id: 'campusflow',
        title: 'Rooms & Labs',
        icon: '🏢',
        desc: 'Check live availability',
        status: 'High Usage',
        link: '/campusflow'
    },
    {
        id: 'sharespace',
        title: 'ShareSpace',
        icon: '🤝',
        desc: 'Borrow & Share items',
        status: 'Active',
        link: '/sharespace'
    },
    {
        id: 'directory',
        title: 'Directory',
        icon: '👥',
        desc: 'Find peers & skills',
        status: 'New',
        link: '/directory'
    },
    {
        id: 'events',
        title: 'Event Hub',
        icon: '📅',
        desc: 'What\'s happening',
        status: '3 Live',
        link: '#'
    },
    {
        id: 'taskstream',
        title: 'TaskStream',
        icon: '✅',
        desc: 'Project management',
        status: 'GitHub Sync',
        link: '#', // We will intercept this
        isGitHub: true
    },
];

import { ChatModal } from '@/components/modules/Friends/ChatModal';
import { GroupModal } from '@/components/modules/Friends/GroupModal';
import { GitHubModal } from '@/components/modules/TaskStream/GitHubModal';
import { AddFriendModal } from '@/components/modules/Friends/AddFriendModal';
import { GroupChatModal } from '@/components/modules/Friends/GroupChatModal';
import { EventRegistrationModal } from '@/components/modules/Events/EventRegistrationModal';
import { useState } from 'react';

export default function Home() {
    const [activeChat, setActiveChat] = useState<string | null>(null);
    const [activeGroup, setActiveGroup] = useState<any | null>(null);
    const [showGroupModal, setShowGroupModal] = useState(false);
    const [showGitHubModal, setShowGitHubModal] = useState(false);
    const [showAddFriendModal, setShowAddFriendModal] = useState(false);
    const [selectedEventName, setSelectedEventName] = useState<string | null>(null);

    const handleFeatureClick = (e: React.MouseEvent, feat: any) => {
        if (feat.isGitHub) {
            e.preventDefault();
            setShowGitHubModal(true);
        }
    };

    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <div className={styles.brand}>
                    <h1 className={styles.title}>CampusFlow</h1>
                    <p className={styles.subtitle}>College of Engineering Kaloopara</p>
                </div>

                <div className={styles.profileCorner}>
                    <div className={styles.profileInfo}>
                        <span className={styles.userName}>{currentUser.name}</span>
                        <span className={styles.userDetail}>{currentUser.course}</span>
                    </div>
                    <img src={currentUser.avatar} alt="Profile" className={styles.profileAvatar} />
                </div>
            </div>

            <div className={styles.dashboard}>
                {/* Left Sidebar: Friends & Stats */}
                <aside className={styles.leftPanel}>
                    <Card variant="glass" className={styles.profileCard}>
                        <div className={styles.reputationBox}>
                            <span className={styles.repLabel}>Reputation Score</span>
                            <span className={styles.repScore}>🏆 {currentUser.reputation}</span>
                        </div>
                        <div className={styles.quickStats}>
                            <div className={styles.stat}>
                                <span className={styles.statVal}>12</span>
                                <span className={styles.statLbl}>Projects</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statVal}>45</span>
                                <span className={styles.statLbl}>Shared</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statVal}>8</span>
                                <span className={styles.statLbl}>Rides</span>
                            </div>
                        </div>
                    </Card>

                    <Card variant="glass" className={styles.friendsCard}>
                        <div className={styles.cardHeader}>
                            <h3>Your Groups</h3>
                        </div>
                        <div className={styles.friendsList}>
                            {mockGroups.map(group => (
                                <div key={group.id} className={styles.friendRow} onClick={() => setActiveGroup(group)}>
                                    <div className={styles.friendInfo}>
                                        <div className={styles.friendImg} style={{ background: 'var(--primary-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👥</div>
                                        <span>{group.name}</span>
                                    </div>
                                    {group.active && <span className={`${styles.statusDot} ${styles.online}`}></span>}
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card variant="default" className={styles.friendsCard}>
                        <div className={styles.cardHeader}>
                            <h3>Friends</h3>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Button size="sm" variant="ghost" onClick={() => setShowGroupModal(true)} title="Create Group">👥 +</Button>
                                <Button size="sm" variant="ghost" onClick={() => setShowAddFriendModal(true)}>Add +</Button>
                            </div>
                        </div>
                        <div className={styles.friendsList}>
                            {friends.map(friend => (
                                <div key={friend.id} className={styles.friendRow} onClick={() => setActiveChat(friend.name)} style={{ cursor: 'pointer' }}>
                                    <div className={styles.friendInfo}>
                                        <img src={friend.avatar} alt={friend.name} className={styles.friendImg} />
                                        <span>{friend.name}</span>
                                    </div>
                                    <span className={`${styles.statusDot} ${styles[friend.status]}`}></span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </aside>

                {/* Center: Featured & Feed */}
                <section className={styles.centerContent}>
                    <div className={styles.welcomeBanner}>
                        <h2>Good Afternoon! ☀️</h2>
                        <p>Here's what's happening on campus today.</p>
                    </div>

                    <h3 className={styles.sectionTitle}>Featured Modules</h3>
                    <div className={styles.moduleGrid}>
                        {features.map(feat => (
                            <Link href={feat.link} key={feat.id} className={styles.noDecor} onClick={(e) => handleFeatureClick(e, feat)}>
                                <Card variant="elevated" hoverable className={styles.moduleCard}>
                                    <div className={styles.moduleIcon}>{feat.icon}</div>
                                    <div>
                                        <h4>{feat.title}</h4>
                                        <p>{feat.desc}</p>
                                    </div>
                                    <Badge size="sm" variant="primary" className={styles.modBadge}>{feat.status}</Badge>
                                </Card>
                            </Link>
                        ))}
                    </div>

                    <h3 className={styles.sectionTitle}>Ongoing Activities</h3>
                    <div className={styles.activityFeed}>
                        <Card variant="glass" className={styles.feedItem}>
                            <div className={styles.feedIcon}>📢</div>
                            <div className={styles.feedContent}>
                                <h4>Library Update</h4>
                                <p>New arrivals in the reference section. Check them out!</p>
                                <span className={styles.time}>10 mins ago</span>
                            </div>
                        </Card>
                        <Card variant="glass" className={styles.feedItem}>
                            <div className={styles.feedIcon}>🚗</div>
                            <div className={styles.feedContent}>
                                <h4>RidePool Alert</h4>
                                <p>3 students are looking for a ride to Thiruvalla this evening.</p>
                                <span className={styles.time}>1 hour ago</span>
                            </div>
                        </Card>
                    </div>
                </section>

                {/* Right Sidebar: Events */}
                <aside className={styles.rightPanel}>
                    <Card variant="default" className={styles.eventsCard}>
                        <div className={styles.cardHeader}>
                            <h3>Upcoming Events</h3>
                            <Link href="#" className={styles.viewAll} onClick={(e) => { e.preventDefault(); alert('Viewing all events...'); }}>View All</Link>
                        </div>
                        <div className={styles.eventList}>
                            {events.map(event => (
                                <div key={event.id} className={styles.eventItem}>
                                    <div className={styles.dateBox}>
                                        <span className={styles.dateDay}>{event.date.split(' ')[1]}</span>
                                        <span className={styles.dateMonth}>{event.date.split(' ')[0]}</span>
                                    </div>
                                    <div className={styles.eventInfo}>
                                        <h4>{event.title}</h4>
                                        <p>{event.location}</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                                            <Badge size="sm" variant="default">{event.type}</Badge>
                                            <Button size="sm" variant="ghost" onClick={() => setSelectedEventName(event.title)}>Register →</Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </aside>
            </div>

            {/* Modals */}
            {activeChat && (
                <ChatModal
                    isOpen={!!activeChat}
                    onClose={() => setActiveChat(null)}
                    friendName={activeChat}
                />
            )}

            <GroupModal
                isOpen={showGroupModal}
                onClose={() => setShowGroupModal(false)}
            />

            <GitHubModal
                isOpen={showGitHubModal}
                onClose={() => setShowGitHubModal(false)}
            />

            <AddFriendModal
                isOpen={showAddFriendModal}
                onClose={() => setShowAddFriendModal(false)}
            />

            {activeGroup && (
                <GroupChatModal
                    isOpen={!!activeGroup}
                    onClose={() => setActiveGroup(null)}
                    groupName={activeGroup.name}
                />
            )}

            {selectedEventName && (
                <EventRegistrationModal 
                    isOpen={!!selectedEventName} 
                    onClose={() => setSelectedEventName(null)}
                    eventName={selectedEventName}
                />
            )}
        </main>
    );
}
