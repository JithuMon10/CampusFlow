'use client';

import { useState } from 'react';
import styles from './AddFriendModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface AddFriendModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddFriendModal({ isOpen, onClose }: AddFriendModalProps) {
    const [search, setSearch] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [searching, setSearching] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSearching(true);
        
        // Mock search simulation
        setTimeout(() => {
            setResults([
                { name: 'Karthik R', dept: 'S2 EC', avatar: 'K' },
                { name: 'Diya M', dept: 'S6 CS', avatar: 'D' },
                { name: 'Arjun N', dept: 'S4 ME', avatar: 'A' },
            ].filter(u => u.name.toLowerCase().includes(search.toLowerCase())));
            setSearching(false);
        }, 500);
    };

    const sendRequest = (name: string) => {
        alert(`Friend request sent to ${name}!`);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Find Friends">
            <div className={styles.container}>
                <form onSubmit={handleSearch} className={styles.searchForm}>
                    <Input 
                        placeholder="Search by name or department..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        fullWidth
                    />
                    <Button type="submit" loading={searching} disabled={!search}>Search</Button>
                </form>

                <div className={styles.results}>
                    {results.length > 0 ? (
                        results.map((user, idx) => (
                            <div key={idx} className={styles.userRow}>
                                <div className={styles.userInfo}>
                                    <div className={styles.avatar}>{user.avatar}</div>
                                    <div className={styles.details}>
                                        <span className={styles.name}>{user.name}</span>
                                        <span className={styles.dept}>{user.dept}</span>
                                    </div>
                                </div>
                                <Button size="sm" variant="secondary" onClick={() => sendRequest(user.name)}>Add +</Button>
                            </div>
                        ))
                    ) : (
                        <p className={styles.empty}>
                            {search ? 'No users found' : 'Search to find friends'}
                        </p>
                    )}
                </div>
            </div>
        </Modal>
    );
}
