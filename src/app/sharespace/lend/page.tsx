'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import styles from './page.module.css';

const mockItems = [
    {
        id: 1,
        name: 'Linear Algebra Textbook',
        category: 'Textbooks',
        condition: 'good',
        status: 'available',
        ownerName: 'Sarah Johnson',
        ownerRep: 580,
        description: 'Introduction to Linear Algebra by Gilbert Strang. 5th Edition.',
    },
    {
        id: 2,
        name: 'Arduino Uno Kit',
        category: 'Electronics',
        condition: 'new',
        status: 'available',
        ownerName: 'Mike Chen',
        ownerRep: 420,
        description: 'Complete starter kit with sensors, LEDs, and breadboard.',
    },
    {
        id: 3,
        name: 'Badminton Racket',
        category: 'Sports',
        condition: 'good',
        status: 'lent',
        ownerName: 'Lisa Garcia',
        ownerRep: 650,
        description: 'Yonex racket, lightweight and durable.',
    },
    {
        id: 4,
        name: 'Scientific Calculator',
        category: 'Electronics',
        condition: 'fair',
        status: 'available',
        ownerName: 'John Smith',
        ownerRep: 310,
        description: 'Casio fx-991ES, perfect for engineering exams.',
    },
    {
        id: 5,
        name: 'Yoga Mat',
        category: 'Sports',
        condition: 'good',
        status: 'available',
        ownerName: 'Emma Wilson',
        ownerRep: 490,
        description: 'Extra thick cushioning, non-slip surface.',
    },
    {
        id: 6,
        name: 'HDMI Cable (2m)',
        category: 'Electronics',
        condition: 'new',
        status: 'available',
        ownerName: 'Alex Davis',
        ownerRep: 380,
        description: 'High-speed HDMI 2.0 cable for presentations.',
    },
];

const categories = ['All', 'Textbooks', 'Electronics', 'Sports', 'Daily Life', 'Other'];

export default function ResourceLendPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        fetch('/api/sharespace/items')
            .then(res => res.json())
            .then(data => {
                if (data.success) setItems(data.data);
            })
            .finally(() => setLoading(false));
    }, []);

    const filteredItems = items.filter((item: any) => {
        const matchesSearch = item.namename ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) :
            item.title ? item.title.toLowerCase().includes(searchQuery.toLowerCase()) : false;
        // Handling mismatch in mock data key names (name vs title) - API uses 'title' based on earlier step
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const getConditionColor = (condition: string) => {
        switch (condition) {
            case 'new': return 'success';
            case 'good': return 'available';
            case 'fair': return 'warning';
            case 'poor': return 'occupied';
            default: return 'default';
        }
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>📚 ResourceLend</h1>
                        <p className={styles.subtitle}>Share textbooks, equipment, and tools</p>
                    </div>
                    <Link href="/sharespace/lend/post">
                        <Button variant="primary">+ List Item</Button>
                    </Link>
                </div>
            </header>

            <div className={styles.filters}>
                <div className={styles.searchWrapper}>
                    <Input
                        placeholder="Search items..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        fullWidth
                    />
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
            </div>

            <div className={styles.grid}>
                {filteredItems.map((item) => (
                    <Card key={item.id} variant="glass" hoverable>
                        <div className={styles.itemCard}>
                            <div className={styles.itemImage}>
                                <span className={styles.itemEmoji}>
                                    {item.category === 'Textbooks' && '📖'}
                                    {item.category === 'Electronics' && '🔌'}
                                    {item.category === 'Sports' && '🏸'}
                                    {item.category === 'Daily Life' && '🏠'}
                                    {item.category === 'Other' && '📦'}
                                </span>
                            </div>
                            <div className={styles.itemContent}>
                                <div className={styles.itemHeader}>
                                    <Badge variant={item.status === 'available' ? 'success' : 'warning'}>
                                        {item.status === 'available' ? '✓ Available' : '📤 Lent Out'}
                                    </Badge>
                                    <Badge variant={getConditionColor(item.condition) as any}>
                                        {item.condition.charAt(0).toUpperCase() + item.condition.slice(1)}
                                    </Badge>
                                </div>
                                <h3 className={styles.itemName}>{item.title || item.name}</h3>
                                <p className={styles.itemDesc}>{item.description}</p>
                                <div className={styles.ownerInfo}>
                                    <div className={styles.ownerAvatar}>
                                        {(item.owner || item.ownerName || 'U').split(' ').map((n: string) => n[0]).join('')}
                                    </div>
                                    <div>
                                        <span className={styles.ownerName}>{item.owner || item.ownerName || 'Unknown User'}</span>
                                        <span className={styles.ownerRep}>🏆 {item.reputation || item.ownerRep || 0}</span>
                                    </div>
                                </div>
                                <div className={styles.itemActions}>
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        fullWidth
                                        disabled={item.status !== 'available'}
                                    >
                                        Request to Borrow
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
