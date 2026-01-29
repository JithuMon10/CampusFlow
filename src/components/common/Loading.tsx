import styles from './Loading.module.css';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
}

export function Loading({ size = 'md', text }: LoadingProps) {
    return (
        <div className={styles.container}>
            <div className={`${styles.spinner} ${styles[size]}`} />
            {text && <p className={styles.text}>{text}</p>}
        </div>
    );
}
