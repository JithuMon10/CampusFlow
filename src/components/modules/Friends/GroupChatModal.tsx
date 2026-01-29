'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './ChatModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { GitHubModal } from '@/components/modules/TaskStream/GitHubModal';

interface GroupChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    groupName: string;
}

export function GroupChatModal({ isOpen, onClose, groupName }: GroupChatModalProps) {
    const [messages, setMessages] = useState([
        { sender: 'Sanjay K', text: 'Guys, when are we meeting for the project?', type: 'text' },
        { sender: 'Megha L', text: 'I am free after 4 PM.', type: 'text' },
    ]);
    const [newMessage, setNewMessage] = useState('');
    const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'connected'>('idle');
    const [callTimer, setCallTimer] = useState(0);
    const [showGitHub, setShowGitHub] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Handle Call Logic
    const startCall = () => {
        setCallStatus('calling');
        setTimeout(() => {
            setCallStatus('connected');
            // Start timer
            const interval = setInterval(() => {
                setCallTimer(prev => prev + 1);
            }, 1000);
            
            // Auto hangup after 10s for demo
            setTimeout(() => {
                clearInterval(interval);
                setCallStatus('idle');
                setCallTimer(0);
                alert('Call ended.');
            }, 15000);
        }, 3000); // 3 seconds to pick up
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        
        setMessages(prev => [...prev, { sender: 'You', text: newMessage, type: 'text' }]);
        setNewMessage('');

        // Random reply
        if (Math.random() > 0.5) {
            setTimeout(() => {
                setMessages(prev => [...prev, { 
                    sender: 'Rahul P', 
                    text: 'Agreed!', 
                    type: 'text' 
                }]);
            }, 1500);
        }
    };

    // Project Leader Logic
    const createProject = () => {
        setMessages(prev => [...prev, { 
            sender: 'You', 
            text: 'I created a new project "CampusFlow-v2". I am assigning tasks now.', 
            type: 'system' 
        }]);
        setShowGitHub(true);
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} title={groupName}>
                <div className={styles.container}>
                    {/* Header Actions */}
                    <div className={styles.header}>
                        <div className={styles.status}>
                            {callStatus === 'idle' ? (
                                <>
                                    <span className={styles.dot}></span> {Math.floor(Math.random() * 3) + 2} Active
                                </>
                            ) : (
                                <span className={styles.callBadge}>
                                    {callStatus === 'calling' ? 'Calling...' : `🟢 ${formatTime(callTimer)}`}
                                </span>
                            )}
                        </div>
                        <div className={styles.actions}>
                            {callStatus === 'idle' && (
                                <Button size="sm" variant="secondary" onClick={startCall}>📞 Group Call</Button>
                            )}
                            <Button size="sm" variant="primary" onClick={createProject}>🚀 New Project</Button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className={styles.messages}>
                        {messages.map((msg, idx) => (
                            <div 
                                key={idx} 
                                className={`
                                    ${styles.message} 
                                    ${msg.type === 'system' ? styles.system : msg.sender === 'You' ? styles.me : styles.them}
                                `}
                            >
                                {msg.type !== 'system' && msg.sender !== 'You' && <span className={styles.senderName}>{msg.sender}</span>}
                                {msg.text}
                            </div>
                        ))}
                        <div ref={bottomRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className={styles.inputArea}>
                        <Input 
                            value={newMessage} 
                            onChange={(e) => setNewMessage(e.target.value)} 
                            placeholder="Type a message..." 
                            fullWidth
                        />
                        <Button type="submit" variant="primary">Send</Button>
                    </form>
                </div>
            </Modal>

            <GitHubModal 
                isOpen={showGitHub} 
                onClose={() => setShowGitHub(false)} 
            />
        </>
    );
}
