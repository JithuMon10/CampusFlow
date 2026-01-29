import styles from './Card.module.css';

interface CardProps {
    children: React.ReactNode;
    variant?: 'default' | 'glass' | 'elevated';
    hoverable?: boolean;
    className?: string;
    onClick?: () => void;
}

export function Card({
    children,
    variant = 'default',
    hoverable = false,
    className = '',
    onClick,
}: CardProps) {
    return (
        <div
            className={`${styles.card} ${styles[variant]} ${hoverable ? styles.hoverable : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
}
