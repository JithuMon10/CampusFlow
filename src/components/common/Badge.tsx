import styles from './Badge.module.css';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'available' | 'partial' | 'occupied' | 'default' | 'primary' | 'success' | 'warning' | 'error';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function Badge({
    children,
    variant = 'default',
    size = 'md',
    className = '',
}: BadgeProps) {
    return (
        <span className={`${styles.badge} ${styles[variant]} ${styles[size]} ${className}`}>
            {children}
        </span>
    );
}
