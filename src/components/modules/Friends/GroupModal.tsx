'use client';

import { useState } from 'react';
import styles from './GroupModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface GroupModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function GroupModal({ isOpen, onClose }: GroupModalProps) {
    const [groupName, setGroupName] = useState('');
    const [selectedFriends, setSelectedFriends] = useState<string[]>([]);

    const friends = ['Sanjay K', 'Megha L', 'Rahul P', 'Anjali S'];

    const toggleFriend = (friend: string) => {
        if (selectedFriends.includes(friend)) {
            setSelectedFriends(selectedFriends.filter(f => f !== friend));
        } else {
            setSelectedFriends([...selectedFriends, friend]);
        }
    };

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Group "${groupName}" created with ${selectedFriends.length} members!`);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Group">
            <form onSubmit={handleCreate} className={styles.form}>
                <Input 
                    label="Group Name" 
                    value={groupName} 
                    onChange={(e) => setGroupName(e.target.value)} 
                    placeholder="e.g., Exam Study Group" 
                    required 
                    fullWidth
                />

                <div className={styles.friendsSelect}>
                    <label>Select Friends</label>
                    <div className={styles.list}>
                        {friends.map(friend => (
                            <div 
                                key={friend} 
                                className={`${styles.friendItem} ${selectedFriends.includes(friend) ? styles.selected : ''}`}
                                onClick={() => toggleFriend(friend)}
                            >
                                <div className={styles.avatar}>{friend[0]}</div>
                                <span>{friend}</span>
                                {selectedFriends.includes(friend) && <span className={styles.check}>✓</span>}
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="primary" disabled={!groupName || selectedFriends.length === 0}>Create Group</Button>
                </div>
            </form>
        </Modal>
    );
}
