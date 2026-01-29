'use client';

import { useState } from 'react';
import styles from './GitHubModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface GitHubModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function GitHubModal({ isOpen, onClose }: GitHubModalProps) {
    const [repoUrl, setRepoUrl] = useState('');
    const [connected, setConnected] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleConnect = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setConnected(true);
        setLoading(false);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Connect GitHub Repository">
            {!connected ? (
                <form onSubmit={handleConnect} className={styles.form}>
                    <div className={styles.iconWrapper}>
                        <span className={styles.githubIcon}>🐙</span>
                    </div>
                    <p className={styles.desc}>Link your project repository to track contributions and tasks automatically.</p>
                    
                    <Input 
                        label="Repository URL" 
                        placeholder="https://github.com/username/project" 
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        fullWidth
                        required
                    />

                    <div className={styles.actions}>
                        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button type="submit" variant="primary" loading={loading}>Connect</Button>
                    </div>
                </form>
            ) : (
                <div className={styles.success}>
                    <div className={styles.checkIcon}>✅</div>
                    <h3>Connected Successfully!</h3>
                    <p>Tasks will now sync with <strong>{repoUrl.split('/').pop()}</strong>.</p>
                    <div className={styles.taskList}>
                        <div className={styles.task}>🔄 Syncing issues...</div>
                        <div className={styles.task}>🔄 Syncing PRs...</div>
                    </div>
                    <Button fullWidth variant="primary" onClick={onClose}>Done</Button>
                </div>
            )}
        </Modal>
    );
}
