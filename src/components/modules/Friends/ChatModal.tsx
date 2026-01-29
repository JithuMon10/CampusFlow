'use client';

import { useState } from 'react';
import styles from './ChatModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    friendName: string;
}

export function ChatModal({ isOpen, onClose, friendName }: ChatModalProps) {
    const [messages, setMessages] = useState([
        { sender: 'them', text: 'Hey! Are you free for the group study?' },
    ]);
    const [newMessage, setNewMessage] = useState('');
    const [isCalling, setIsCalling] = useState(false);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages([...messages, { sender: 'me', text: newMessage }]);
        setNewMessage('');
        
        // Mock reply
        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'them', text: 'Sounds good!' }]);
        }, 1000);
    };

    const startCall = () => {
        setIsCalling(true);
        setTimeout(() => {
            alert(`Calling ${friendName}... (Demo Only)`);
            setIsCalling(false);
        }, 1000);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Chat with ${friendName}`}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div className={styles.status}>
                        <span className={styles.dot}></span> Online
                    </div>
                    <div className={styles.actions}>
                        <Button size="sm" variant="secondary" onClick={startCall} loading={isCalling}>
                            📞 Call
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => alert('Video Call Demo')}>
                            📹 Video
                        </Button>
                    </div>
                </div>

                <div className={styles.messages}>
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`${styles.message} ${msg.sender === 'me' ? styles.me : styles.them}`}>
                            {msg.text}
                        </div>
                    ))}
                </div>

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
    );
}
