'use client';

import { useState } from 'react';
import styles from './EventRegistrationModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface EventRegistrationModalProps {
    isOpen: boolean;
    onClose: () => void;
    eventName: string;
}

export function EventRegistrationModal({ isOpen, onClose, eventName }: EventRegistrationModalProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: 'Jithendra',
        email: 'jithendra@campus.edu',
        tickets: 1,
    });
    const [selectedFriend, setSelectedFriend] = useState('');
    const [loading, setLoading] = useState(false);

    const friends = ['Sanjay K', 'Megha L', 'Rahul P', 'Anjali S'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1500);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={step === 1 ? `Register: ${eventName}` : 'Registration Confirmed'}>
            <div className={styles.container}>
                {step === 1 ? (
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.eventSummary}>
                            <div className={styles.banner} />
                            <h3>{eventName}</h3>
                            <p>📅 Feb 15 • 10:00 AM | 📍 Main Auditorium</p>
                        </div>

                        <Input 
                            label="Full Name" 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})} 
                            fullWidth 
                            required
                        />
                        <Input 
                            label="College Email" 
                            value={formData.email} 
                            onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            fullWidth 
                            required
                        />
                        <div className={styles.row}>
                            <label className={styles.label}>Tickets</label>
                            <div className={styles.ticketControl}>
                                <button type="button" onClick={() => setFormData(p => ({...p, tickets: Math.max(1, p.tickets - 1)}))}>-</button>
                                <span>{formData.tickets}</span>
                                <button type="button" onClick={() => setFormData(p => ({...p, tickets: Math.min(2, p.tickets + 1)}))}>+</button>
                            </div>
                        </div>

                        {formData.tickets > 1 && (
                            <div className={styles.friendSelect}>
                                <label className={styles.label}>Assign Ticket #2 to:</label>
                                <select 
                                    className={styles.select}
                                    value={selectedFriend}
                                    onChange={(e) => setSelectedFriend(e.target.value)}
                                    required
                                >
                                    <option value="">Select a friend...</option>
                                    {friends.map(f => (
                                        <option key={f} value={f}>{f}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className={styles.actions}>
                            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                            <Button type="submit" variant="primary" loading={loading} disabled={formData.tickets > 1 && !selectedFriend}>
                                Register Now
                            </Button>
                        </div>
                    </form>
                ) : (
                    <div className={styles.success}>
                        <div className={styles.qrPlaceholder}>
                            <div className={styles.qrCode} />
                            <span>Scan at entry</span>
                        </div>
                        <h3>You're In! 🎉</h3>
                        <p>
                            Tickets for <strong>You</strong> {selectedFriend && <> and <strong>{selectedFriend}</strong></>} confirmed!
                            <br/>Check your email for details.
                        </p>
                        <Button fullWidth variant="primary" onClick={onClose}>Done</Button>
                    </div>
                )}
            </div>
        </Modal>
    );
}
