'use client';

import { useState } from 'react';
import styles from './BookingModal.module.css';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

export function BookingModal({ isOpen, onClose, title }: BookingModalProps) {
    const [step, setStep] = useState(1);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [loading, setLoading] = useState(false);

    const handleConfirm = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1200);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={step === 1 ? `Book: ${title}` : 'Booking Confirmed'}>
            <div className={styles.container}>
                {step === 1 ? (
                    <div className={styles.form}>
                        <p className={styles.desc}>Select a time slot to connect.</p>
                        <Input type="date" label="Date" value={date} onChange={(e) => setDate(e.target.value)} fullWidth />
                        <Input type="time" label="Time" value={time} onChange={(e) => setTime(e.target.value)} fullWidth />
                        <div className={styles.actions}>
                            <Button variant="secondary" onClick={onClose}>Cancel</Button>
                            <Button variant="primary" disabled={!date || !time} onClick={handleConfirm} loading={loading}>
                                Confirm Booking
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className={styles.success}>
                        <div className={styles.checkIcon}>🎉</div>
                        <h3>Success!</h3>
                        <p>Your session for <strong>{title}</strong> is confirmed for {date} at {time}.</p>
                        <Button fullWidth variant="primary" onClick={onClose}>Done</Button>
                    </div>
                )}
            </div>
        </Modal>
    );
}
