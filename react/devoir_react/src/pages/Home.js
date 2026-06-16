import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Bienvenue sur les TPs de JavaScript</h1>
                <p className={styles.subtitle}>Sélectionnez un TP pour commencer</p>
            </div>

            <ul className={styles.linksList}>
                <li className={styles.linkItem}>
                    <Link to="/p1tp1" className={styles.link}>
                        <span className={styles.linkCode}>P1TP1</span>
                        <span className={styles.linkDescription}>Générateur de proverbes</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p1tp2" className={styles.link}>
                        <span className={styles.linkCode}>P1TP2</span>
                        <span className={styles.linkDescription}>Calculatrice simple</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p1tp3" className={styles.link}>
                        <span className={styles.linkCode}>P1TP3</span>
                        <span className={styles.linkDescription}>Minuteur simple</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p1tp4" className={styles.link}>
                        <span className={styles.linkCode}>P1TP4</span>
                        <span className={styles.linkDescription}>Générateur de mots aléatoires</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p1tp5" className={styles.link}>
                        <span className={styles.linkCode}>P1TP5</span>
                        <span className={styles.linkDescription}>Gestion de tâches</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p1tp6" className={styles.link}>
                        <span className={styles.linkCode}>P1TP6</span>
                        <span className={styles.linkDescription}>Éditeur HTML, CSS, JS</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p2tp1" className={styles.link}>
                        <span className={styles.linkCode}>P2TP1</span>
                        <span className={styles.linkDescription}>Génération d'Images Aléatoires</span>
                    </Link>
                </li>

                <li className={styles.linkItem}>
                    <Link to="/p2tp2" className={styles.link}>
                        <span className={styles.linkCode}>P2TP2</span>
                        <span className={styles.linkDescription}>Affichage de la Météo</span>
                    </Link>
                </li>
                <li className={styles.linkItem}>
                    <Link to="/d1" className={styles.link}>
                        <span className={styles.linkCode}>Devoir 1</span>
                        <span className={styles.linkDescription}>Courbe de Von Koch</span>
                    </Link>
                </li>
                <li className={styles.linkItem}>
                    <Link to="/d2" className={styles.link}>
                        <span className={styles.linkCode}>Devoir 2</span>
                        <span className={styles.linkDescription}>TESTEUR D'EXPRESSIONS REGULIERES</span>
                    </Link>
                </li>
            </ul>
            <footer className={styles.footer}>
                &copy; 2025 | Réalisé par : Abdelmounim MOUADILI | MST-RSI
            </footer>
        </div>
    );
}