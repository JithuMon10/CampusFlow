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
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/campusflow/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    resourceId: resource.id,
                    startTime,
                    endTime,
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert('Reservation created successfully!');
                onClose();
                setStartTime('');
                setEndTime('');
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
        <Modal isOpen={isOpen} onClose={onClose} title="Reserve Resource">
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.resourceInfo}>
                    <h3>{resource.name}</h3>
                    <p>{resource.category}</p>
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
                    <Button type="submit" loading={loading} disabled={loading}>
                        Reserve
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
