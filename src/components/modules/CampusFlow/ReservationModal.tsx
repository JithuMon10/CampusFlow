'use client';

import { useState } from 'react';
import styles from './ReservationModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import type { Resource } from '@/types';

interface ReservationModalProps {
    isOpen: boolean;
    onClose: () => void;
    resource: Resource;
}

export function ReservationModal({ isOpen, onClose, resource }: ReservationModalProps) {
    const [step, setStep] = useState(1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/campusflow/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ resourceId: resource.id, startTime, endTime }),
            });

            const data = await response.json();

            if (data.success) {
                setStep(2); // Show success view
            } else {
                alert('Failed to create reservation');
            }
        } catch (error) {
            alert('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={step === 1 ? `Reserve: ${resource.name}` : "Reservation Confirmed"}>
            {step === 1 ? (
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.resourceInfo}>
                        <p className={styles.category}>{resource.category}</p>
                    </div>

                    <Input
                        type="datetime-local"
                        label="Start Time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        required
                        fullWidth
                    />

                    <Input
                        type="datetime-local"
                        label="End Time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        required
                        fullWidth
                    />

                    <div className={styles.info}>
                        <p>⏱️ Reserve-on-Route: The system will calculate your arrival time</p>
                        <p>📱 You'll receive a QR code to scan on arrival</p>
                    </div>

                    <div className={styles.actions}>
                        <Button type="button" variant="secondary" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" loading={loading} disabled={loading || !startTime || !endTime}>
                            Confirm Reservation
                        </Button>
                    </div>
                </form>
            ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                    <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Successfully Reserved!</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        You have reserved <strong>{resource.name}</strong>.<br/>
                        A confirmation email has been sent.
                    </p>
                    <Button fullWidth variant="primary" style={{ marginTop: '1.5rem' }} onClick={onClose}>Done</Button>
                </div>
            )}
        </Modal>
    );
}
