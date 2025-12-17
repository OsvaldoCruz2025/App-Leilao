import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <h3 className={styles.footerLogo}>Leilões Online</h3>

        <p className={styles.footerText}>
          Plataforma de leilões de casas, carros e itens.
        </p>

        <div className={styles.footerLinks}>
          <a href="#">Termos de Uso</a>
          <a href="#">Privacidade</a>
          <a href="#">Contato</a>
        </div>

        <p className={styles.footerCopy}>
          © {new Date().getFullYear()} Leilões Online — Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
